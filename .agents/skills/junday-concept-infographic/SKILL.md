---
name: junday-concept-infographic
description: 为 junday.net 或任意中文知识/商业文档生成「一图讲清概念」简体中文手绘商业信息图（gpt-image-2.6-sunburst），自动压缩为轻量 WebP 并上传至 Cloudflare R2 存储桶 junday-cdn（https://cdn.junday.net/concepts/），输出可直接嵌入 Markdown/HTML 的图文卡片代码。当需要给文章配概念图解、把复杂商业/AI/战略/内容方法论用一张图讲清楚时使用本 Skill。
---

# Junday「一图讲清概念」商业信息图生产 Skill

> **核心原则**：配图绝不是抽象装饰画，而是**「用一张图把一个核心概念直接讲清楚」**——读者扫一眼 3 秒钟，就能看懂定义、结构、正反对比或落地公式。

---

## 一、固定视觉规范（Junday Journal 统一基因）

每张概念图解必须统一采用以下中文 Prompt 骨架，确保全站宛如同一本精装商业出版物：

```text
制作一张极具高级感、一秒看懂的简体中文商业知识信息图（横版 3:2），采用暖米纸底色(#F9F7F2)、深炭墨黑(#1C1D20)手绘商业白板与编辑部杂志信息图风格，核心重点用赤陶红(#B84A39)和暖杏金(#D9A03E)高亮，干净留白、结构清晰、逻辑直观、所有简体汉字必须笔画工整清晰零错别字、不要英文乱码或多余水印。

顶部主标题：「{概念名称，控制在 12 字以内}」
副标题：「{一句话点透本质或公式，控制在 24 字以内}」

{主体视觉结构 —— 从下列 6 种高理解度范式中选最贴合概念的一种：
  1. 左右正反对比（❌ 常见错误 vs ✅ 正确模型）
  2. 金字塔 / 同心圆 / 阶梯递进（3-5 层结构）
  3. 瀑布图 / 冰山图 / 凳子或木桶物理隐喻（强化直觉记忆）
  4. 流程闭环 / 飞轮 / 时间轴（0s→60s 或 W1→W4）
  5. 四象限 / 六宫格矩阵（清晰分类决策）
  6. 仪表盘 / 红线标尺（如 67%/51%/34% 或 30 万资金水位）}

底部用一行简洁赤陶红总结条：「{1 句让人过目不忘的老板金句}」
```

### 写好概念图 Prompt 的 5 条铁律（含「说人话白板图标题」原则）
1. **一图只讲透 1 个概念**：绝不把 5 个不相关主题硬塞进一张图。
2. **说人话白板图标题原则**：主标题和副标题必须用老板/普通人一眼秒懂的大白话，严禁堆砌晦涩英文缩写或顾问黑话；若必须保留专业词，用「专业词说人话：大白话直译」结构（例如「差别阈限说人话：看不出区别就只能打价格战」「购前 6 秒生死线：刷到瞬间怎么留住人」）。
3. **字数克制**：全图总汉字控制在 **45–90 字** 之间，短词短句优先，字越多越容易笔画发糊。
4. **必须有视觉隐喻或空间对比**：用木凳、冰山、木桶、天平、瀑布、红线、左右对比把抽象逻辑具象化。
5. **必须视觉验字**：生成后必须用读图工具逐张检查中文是否清晰零错别字；凡发现错别字、糊字或构图崩坏，立刻单张重生成并覆盖上传 R2。

---

## 二、调用配置与 Cloudflare R2 托管规范

### 1. 生图模型配置（严格走环境变量，严禁硬编码密钥进 Git！）
- 默认模型：`gpt-image-2.6-sunburst`（实测简体中文工整度与暖米纸质感最佳；备选：`gpt-image-2.6-exact`）
- 标准尺寸：`1536x1024`（横版 3:2，支持 `1024x1024` / `1024x1536`）
- 端点：OpenAI 兼容 `POST ${JUNDAY_IMG_BASE_URL}/images/generations`
- **避坑**：当接口返回图片 `url` 而非 `b64_json` 时，下载原图请求 **必须携带 `User-Agent: Mozilla/5.0`**，否则反代可能返回 `403 Forbidden`。
- **安全铁律**：API Key 只通过环境变量或 `/tmp/*.env`（`chmod 600`，用完即删）注入，**绝对禁止提交到 Git 仓库、前端代码或文档中**。

### 2. 图片压缩与 Cloudflare R2 上传
- 统一用 Pillow 转为 RGB WebP：`quality=86, method=6`（单张约 `120KB–280KB`）。
- 统一上传至 Cloudflare R2 存储桶 **`junday-cdn`**，对象路径规则：
  - 概念图解：`concepts/<domain>-<slug>.webp`（前缀：`ai-` / `st-` / `ps-` / `sel-` / `cs-` / `br-`）
  - 公开访问域名：**`https://cdn.junday.net/concepts/<slug>.webp`**
- 上传命令（使用本机已登录的 `wrangler`）：
  ```bash
  wrangler r2 object put "junday-cdn/concepts/<slug>.webp" \
    --file "<local.webp>" \
    --content-type "image/webp" \
    --cache-control "public, max-age=31536000, immutable" \
    --remote
  ```
- 上传后必须执行 `curl -sI https://cdn.junday.net/concepts/<slug>.webp` 确认返回 `HTTP/2 200` 且 `content-type: image/webp`。

---

## 三、开箱即用一键脚本

本 Skill 附带脚本 `scripts/gen_and_upload.py`（支持单张模式与 JSON 批量并发模式）：

```bash
# 单张生成 + 压缩 WebP + 上传 Cloudflare R2 + 校验 HTTP 200
export JUNDAY_IMG_BASE_URL="https://newapi.baolaai.com/v1"
export JUNDAY_IMG_API_KEY="<你的中转站 Key>"
export JUNDAY_IMG_MODEL="gpt-image-2.6-sunburst"

python3 skills/junday-concept-infographic/scripts/gen_and_upload.py \
  --slug "cs-e08-usp" \
  --title "USP 1+3+N 凳子结构" \
  --prompt-file /tmp/prompt.txt \
  --out-dir /tmp/concept-out
```

---

## 四、在 junday.net 中的「一概念一配图」嵌入密度与完稿闭环规范

### 1. 一概念一配图嵌入密度
- 每篇长文原则上嵌入 **2–4 张**概念图解——文内每讲到一个核心新概念，就紧跟一张手绘商业信息图，把大白话解释变成 3 秒可懂的视觉锚点。
- **先复用、后补生**：优先检索全站已有 R2 概念图库（`https://cdn.junday.net/concepts/*.webp`）做跨支柱精准复用；遇到尚无配图的新核心概念，再调用本 Skill 补生、验字并上传 R2。

### 2. 标准嵌入容器（严格 0 空行）
为确保 VitePress 兼容 CommonMark HTML-Block（**块内绝对不能有空行！**）与日/夜刊柔和融合，统一使用带「看大图 ↗」链接的 `.jd-concept-figure` 容器：

```html
<figure class="jd-concept-figure">
  <a class="jd-concept-media" href="https://cdn.junday.net/concepts/<slug>.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：<概念标题>">
    <img src="https://cdn.junday.net/concepts/<slug>.webp" alt="<概念标题>：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
  </a>
  <figcaption>
    <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · <概念标题></strong> — <一句话解读></span>
    <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/<slug>.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
  </figcaption>
</figure>
```

### 3. 完稿必跑双向链接网与构建验收
每次新增配图或更新文档后，必须按顺序执行完稿闭环：
1. 正文首次提及站内已有概念时，补充大白话正向 Markdown 链接；
2. **必跑 `npm run docs:backlinks`**，自动刷新全站 `.jd-backlinks` 双向概念链接网并确认幂等；
3. 运行 `npm run docs:build` 验收 **0 死链、0 裸露 `**`**；
4. 视觉核查：HTML 块内 0 空行、图片 `complete && naturalWidth > 0`、桌面 `1440px` 与移动 `390px` 均 0 横向溢出、暗黑夜刊下柔和不刺眼。
