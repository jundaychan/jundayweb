#!/usr/bin/env python3
"""
Junday「一图讲清概念」商业信息图一键生产脚本：
调用 OpenAI 兼容生图 API (gpt-image-2.6-sunburst) -> 防 403 下载/解码 -> Pillow WebP 压缩 ->
通过 wrangler 上传至 Cloudflare R2 (junday-cdn/concepts/<slug>.webp) -> curl 验证 HTTP 200。

安全约定：严禁在代码中硬编码任何 API Key，全部通过环境变量注入：
  - JUNDAY_IMG_BASE_URL (默认 https://newapi.baolaai.com/v1)
  - JUNDAY_IMG_API_KEY  (必填)
  - JUNDAY_IMG_MODEL    (默认 gpt-image-2.6-sunburst)
  - JUNDAY_R2_BUCKET    (默认 junday-cdn)
  - JUNDAY_CDN_DOMAIN   (默认 https://cdn.junday.net)
  - JUNDAY_WRANGLER_BIN (可选，自动探测 PATH 或常用路径)
"""

import argparse
import base64
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

from PIL import Image


def find_wrangler() -> str:
    env_bin = os.environ.get("JUNDAY_WRANGLER_BIN")
    if env_bin and os.path.isfile(env_bin):
        return env_bin
    found = shutil.which("wrangler")
    if found:
        return found
    fallback = "/Users/junday/code/product-selection/node_modules/.bin/wrangler"
    if os.path.isfile(fallback):
        return fallback
    raise RuntimeError("未找到 wrangler 可执行文件，请安装 wrangler 或设置 JUNDAY_WRANGLER_BIN")


def generate_image(base_url: str, api_key: str, model: str, prompt: str, size: str, out_raw: Path, retries: int = 3) -> None:
    endpoint = base_url.rstrip("/") + "/images/generations"
    payload = json.dumps({
        "model": model,
        "prompt": prompt,
        "size": size,
        "n": 1,
    }).encode("utf-8")

    last_err = None
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(
                endpoint,
                data=payload,
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                    "User-Agent": "Mozilla/5.0",
                },
            )
            with urllib.request.urlopen(req, timeout=150) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            item = data["data"][0]
            if item.get("b64_json"):
                out_raw.write_bytes(base64.b64decode(item["b64_json"]))
            elif item.get("url"):
                img_req = urllib.request.Request(item["url"], headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(img_req, timeout=120) as img_resp:
                    out_raw.write_bytes(img_resp.read())
            else:
                raise RuntimeError(f"响应中未包含 b64_json 或 url: {list(item.keys())}")
            return
        except Exception as exc:
            last_err = exc
            if attempt < retries:
                time.sleep(2 * attempt)
    raise RuntimeError(f"生图失败（已重试 {retries} 次）: {last_err}")


def to_webp(src: Path, dst: Path, quality: int = 86) -> int:
    with Image.open(src) as im:
        rgb = im.convert("RGB")
        rgb.save(dst, "WEBP", quality=quality, method=6)
    return dst.stat().st_size


def upload_r2(wrangler_bin: str, bucket: str, key: str, file_path: Path) -> None:
    cmd = [
        wrangler_bin,
        "r2",
        "object",
        "put",
        f"{bucket}/{key}",
        "--file",
        str(file_path),
        "--content-type",
        "image/webp",
        "--cache-control",
        "public, max-age=31536000, immutable",
        "--remote",
    ]
    subprocess.run(cmd, check=True)


def verify_cdn(url: str) -> int:
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.status


def main() -> None:
    parser = argparse.ArgumentParser(description="生成「一图讲清概念」中文商业信息图并上传 Cloudflare R2")
    parser.add_argument("--slug", required=True, help="文件标识，如 cs-e08-usp")
    parser.add_argument("--title", required=True, help="概念标题（用于生成标准 HTML 图注）")
    parser.add_argument("--caption", default="", help="一句话解读（可选）")
    parser.add_argument("--prompt", help="完整提示词文本")
    parser.add_argument("--prompt-file", help="提示词文件路径")
    parser.add_argument("--size", default="1536x1024", help="尺寸，默认 1536x1024")
    parser.add_argument("--prefix", default="concepts", help="R2 路径前缀，默认 concepts")
    parser.add_argument("--out-dir", default="/tmp/junday-concepts", help="本地暂存目录")
    parser.add_argument("--skip-upload", action="store_true", help="仅生图转 WebP，不上传 R2（用于先验图）")
    args = parser.parse_args()

    api_key = os.environ.get("JUNDAY_IMG_API_KEY", "").strip()
    if not api_key:
        sys.exit("错误：请先通过环境变量设置 JUNDAY_IMG_API_KEY")

    prompt = args.prompt
    if args.prompt_file:
        prompt = Path(args.prompt_file).read_text(encoding="utf-8").strip()
    if not prompt:
        sys.exit("错误：请提供 --prompt 或 --prompt-file")

    base_url = os.environ.get("JUNDAY_IMG_BASE_URL", "https://newapi.baolaai.com/v1").strip()
    model = os.environ.get("JUNDAY_IMG_MODEL", "gpt-image-2.6-sunburst").strip()
    bucket = os.environ.get("JUNDAY_R2_BUCKET", "junday-cdn").strip()
    cdn_domain = os.environ.get("JUNDAY_CDN_DOMAIN", "https://cdn.junday.net").rstrip("/")

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    raw_path = out_dir / f"{args.slug}.png"
    webp_path = out_dir / f"{args.slug}.webp"

    print(f"[1/4] 正在调用 {model} 生成 {args.slug} ...")
    generate_image(base_url, api_key, model, prompt, args.size, raw_path)

    print(f"[2/4] 正在压缩 WebP ...")
    size_bytes = to_webp(raw_path, webp_path)
    print(f"      WebP 已保存: {webp_path} ({size_bytes / 1024:.1f} KB)")

    r2_key = f"{args.prefix.strip('/')}/{args.slug}.webp"
    cdn_url = f"{cdn_domain}/{r2_key}"

    if not args.skip_upload:
        wrangler_bin = find_wrangler()
        print(f"[3/4] 正在上传至 Cloudflare R2 ({bucket}/{r2_key}) ...")
        upload_r2(wrangler_bin, bucket, r2_key, webp_path)
        status = verify_cdn(cdn_url)
        print(f"[4/4] 公网校验完成: {cdn_url} -> HTTP {status}")
        if status != 200:
            sys.exit(f"公网校验失败: HTTP {status}")

    cap_suffix = f" — {args.caption}" if args.caption else ""
    snippet = (
        f'<figure class="jd-concept-figure">\n'
        f'  <img src="{cdn_url}" alt="{args.title}：一图看懂核心逻辑" loading="lazy" decoding="async" />\n'
        f'  <figcaption><span class="jd-fig-dot"></span><strong>一图看懂 · {args.title}</strong>{cap_suffix}</figcaption>\n'
        f'</figure>'
    )
    print("\n=== 可直接粘贴的 Markdown / HTML 嵌入代码 ===\n" + snippet)


if __name__ == "__main__":
    main()
