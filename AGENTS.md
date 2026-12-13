# AGENTS.md — junday.net 长期协作与工程规范

本文件约定所有 AI Agent 与协作者在 `jundayweb` 仓库中的统一架构、视觉、配图与安全红线。开始任何页面、内容或工程改动前，请先遵守以下规范。

---

## 一、全站五大核心支柱与边缘安全架构

`junday.net` 基于 **VitePress + Cloudflare Pages + Cloudflare Pages Functions** 构建，由首页品牌杂志与五大核心支柱（1 公开 + 4 私享加密）组成：

| 支柱 | 路由与载体 | 访问权限与搜索索引策略 |
| --- | --- | --- |
| **首页** | `/`（`BrandHome.vue`） | 公开访问，展示愿景、五种长期底层能力闭环与五大核心支柱入口 |
| **01 · AI 研究** | `/guide/`、`/roadmap`、`/models/`、`/prompts/`、`/rag/`、`/agent-skills/`、`/mcp/`、`/workflow/`、`/agent-guide/`、`/agent-harness/`、`/tools/`、`/ecommerce/`、`/ai-landing/`（61 篇） | **公开访问**，纳入 VitePress 本地搜索索引 |
| **02 · 战略研究** | `/strategy/*`（23 篇战略与零售治理手册）与 `/min-profit-model`（独立互动页） | **边缘密码保护**（`functions/_middleware.ts` HttpOnly Cookie 鉴权），**严禁进入公开本地搜索索引** |
| **03 · 选品与爆品** | `/selection/*`（15 篇选品守门 × 爆品进攻双段知识库）与 `/product-selection`（独立 23 要素与 V2.0 双轨方程互动页） | **边缘密码保护**（`functions/_middleware.ts`），**严禁进入公开本地搜索索引** |
| **04 · 内容科学** | `/content/*`（51 篇图文与投放直播知识库）与 `/content-science`（独立互动总控页） | **边缘密码保护**（`functions/_middleware.ts`），**严禁进入公开本地搜索索引** |
| **05 · 品牌研究** | `/brand/*`（10 篇品牌资产、心智溢价与四大消费品经典拆解手册） | **边缘密码保护**（`functions/_middleware.ts`），**严禁进入公开本地搜索索引** |

### 安全与防爬虫硬红线
1. **边缘门控零回归**：凡新增或修改受保护支柱路由或 VitePress chunk 命名规则，必须同步核查 `functions/_middleware.ts` 的 `isProtectedPagePath` 与 `isProtectedAssetPath`，确保未解锁请求直接返回 `401`，绝不泄露受保护正文或 chunk。
2. **本地搜索隔离**：`docs/.vitepress/config.ts` 必须持续排除 `strategy/`、`selection/`、`content/` 与 `brand/` 四大私享目录，每次构建后验证公开 `@localSearchIndex*.js` 中不含 `/strategy/`、`/selection/`、`/content/`、`/brand/`。
3. **零密钥与零明文密码**：**严禁**在仓库源码、文档、脚本、测试、前端产物或本文件中硬编码任何 API Key（如 `sk-*`）或门控密码明文；鉴权仅使用环境变量注入或 SHA-256 摘要校验。

---

## 二、全站统一视觉与导航规范（Junday Journal）

1. **视觉基调**：编辑部杂志风——日刊暖米纸底色 `#F9F7F2` / 深炭墨黑 `#1C1D20` / 赤陶红强调 `#B84A39` / 暖杏金 `#D9A03E`；夜刊深曜石黑 `#0E0F11` / 暖象牙字 `#F3EFE6`，通过统一 `junday-theme`（同步 `vitepress-theme-appearance`）在首页、VitePress 文档站与 3 个独立 HTML 专题页之间无缝共享日/夜刊状态。
2. **悬浮玻璃药丸顶栏（Floating Glass Pill Nav）**：全站首页 + 五大核心支柱与 3 个独立专题页共用像素级一致的 6 项居中悬浮磨砂玻璃药丸顶栏（`首页` · `AI 研究` · `战略研究` · `选品与爆品` · `内容科学` · `品牌研究`，桌面端锁定 `min(980px, calc(100vw - 32px))` × `54px`，移动端 `<= 860px` 独立汉堡抽屉隔离不挤压变形）。
3. **方案 B 小海豹 Logo**：全站顶栏、页脚、私享解锁页与 Favicon 统一使用方案 B 小海豹徽章（深炭圆徽 + 暖米海豹 + 赤陶红围巾），支持日/夜刊与暗底自适应。

---

## 三、「一图讲清概念」商业信息图硬规范

凡在本仓库**新增或大幅更新任何教程、方法论、专栏或专题页面**，必须优先遵循以下配图规范：

1. **优先调用项目内 Skill**：使用 [`.agents/skills/junday-concept-infographic/SKILL.md`](.agents/skills/junday-concept-infographic/SKILL.md) 及其配套脚本 [`.agents/skills/junday-concept-infographic/scripts/gen_and_upload.py`](.agents/skills/junday-concept-infographic/scripts/gen_and_upload.py)。
2. **固定视觉基因**：使用「一图讲清概念」简体中文手绘商业信息图风格（横版 3:2、`1536x1024`、暖米纸底色 `#F9F7F2`、深炭墨黑线条、赤陶红与暖杏金高亮、总汉字控制在 45–90 字、生成后必须逐张视觉验字确保零错别字）。
3. **图床托管与体积红线**：
   - 所有概念图解统一压缩为轻量 WebP（`quality=86, method=6`），上传至 Cloudflare R2 存储桶 **`junday-cdn`**（路径 `concepts/<domain>-<slug>.webp`，公网地址 `https://cdn.junday.net/concepts/<slug>.webp`）。
   - **绝对禁止**将 `.webp`/`.png`/`.jpg` 大图提交到 Git 仓库！
4. **标准嵌入容器与 Markdown 安全规矩**：
   - 全站统一使用 `.jd-concept-figure`（独立专题页多图使用 `.jd-concept-grid` 双列响应式画廊），包含 `aspect-ratio: 3 / 2`（CLS=0）、日/夜刊柔和滤镜适配以及右侧「看大图 ↗」原图链接：
     ```html
     <figure class="jd-concept-figure">
       <a class="jd-concept-media" href="https://cdn.junday.net/concepts/<slug>.webp" target="_blank" rel="noopener noreferrer" aria-label="查看高清原图：<概念标题>">
         <img src="https://cdn.junday.net/concepts/<slug>.webp" alt="<概念标题>：一图看懂核心逻辑" width="1536" height="1024" loading="lazy" decoding="async" />
       </a>
       <figcaption>
         <span class="jd-fig-copy"><span class="jd-fig-dot" aria-hidden="true"></span><strong>一图看懂 · <概念标题></strong> — <一句话核心解读></span>
         <a class="jd-fig-zoom" href="https://cdn.junday.net/concepts/<slug>.webp" target="_blank" rel="noopener noreferrer">看大图 ↗</a>
       </figcaption>
     </figure>
     ```
   - **CommonMark 铁律**：`<figure class="jd-concept-figure">...</figure>` 块内**严禁出现任何空行**，防止 VitePress Markdown 解析断块导致标签裸露。

---

## 四、发布前必过验收清单

每次提交推送 `origin/main` 触发 Cloudflare Pages 部署前，必须全部通过：
1. `npm run docs:build`（不跳过死链检查）0 报错、0 死链；
2. 构建产物 `docs/.vitepress/dist` 正文裸露 `**` = 0；
3. 公开搜索索引 `@localSearchIndex*.js` 确认不含 `/content/`、`/strategy/`、`/brand/` 与 `/selection/`；
4. 仓库敏感词审计：API Key 模式 = 0，前端与产物明文门控密码 = 0；
5. 双端验收（桌面 `1440×900` + 移动 `390×844`）：0 裂图（`complete && naturalWidth > 0`）、0 Console/Page Errors、0px 横向溢出。
