# 初到大马 · First Stop Malaysia

[在线体验](https://first-stop-malaysia-riri.guruixi498.chatgpt.site/) · [Ruixi 的作品集](https://github.com/guruixi498-source)

## 创作背景 / Origin

参加线下旅游 AI 讨论会时，通过 **vibe coding 在十分钟内完成初版产品原型**，把“首次来马来西亚的游客需要什么”转化为可体验的旅行指南。后续继续扩充行程规划、翻译和汇率等功能；十分钟指初版原型，不代表当前全部功能的累计开发时间。

Created as an initial product prototype in **under ten minutes through vibe coding during an in-person travel AI discussion meetup**. It was subsequently expanded with itinerary planning, translation and currency tools; the ten-minute timeframe refers to the first prototype.

## 产品案例速览 / Product snapshot

**目标用户：** 首次前往马来西亚的中国游客。

**问题假设：** 行前准备、当地沟通、汇率与行程安排分散在不同工具中，增加首次旅行的决策成本；这一假设仍需用户研究验证。

**体验路径：** 按旅行阶段查看指南 → 选择城市与景点 → 填写日期生成初步攻略 → 用短句翻译与参考汇率辅助出行 → 保存选择并打印。

**产品取舍：** 用片区与建议时长编排行程，保留编辑内容来源；翻译与汇率依赖外部接口，并提供错误、缓存与手动处理状态。路线不是实时导航，生成结果仍需核实。

**技术落地：** 原生 HTML/CSS/JavaScript、浏览器本地保存、可打印攻略和外部 API 集成。代码入口与发布方式见下文。

**下一步验证（计划）：** 首次访客能否在不求助的情况下完成一份攻略；观察日期输入错误、未安排景点提示理解率及打印完成率。暂无已验证的用户规模或商业结果。

**English:** A first-trip guide for Chinese visitors to Malaysia, connecting preparation, destination selection, itinerary drafting and language/currency tools. Planning uses editorial durations and area grouping, not live transport or inventory data.


面向中国游客的马来西亚初次旅行指南。

在线网站：https://first-stop-malaysia-riri.guruixi498.chatgpt.site/

## 文件说明

- `dist/index.html`：页面入口
- `dist/style.css`：样式与响应式布局
- `dist/app.js`：内容、导航与交互
- `.openai/hosting.json`：现有 Sites 网站标识与静态目录配置

## 本地预览

本项目为原生 HTML、CSS 和 JavaScript，无需安装依赖或构建。可直接打开 `dist/index.html`，也可在项目根目录运行 `python -m http.server 8000 --directory dist` 后访问 http://localhost:8000。

## 后续更新

修改对应文件后提交到本仓库的 `main` 分支。仓库用于源码管理；更新 GitHub 不会自动发布到现有 Sites 网站，网站更新需要另外发布。请保留 `.openai/hosting.json` 的项目标识。

## 当前功能边界

汇率自动获取最新可用参考数据（不是每秒市场行情），可切换手动报价。交流页支持中文输入后联网翻译为英文和马来语。同声语音翻译仍是模拟演示，尚未接入麦克风或实时语音识别。

## 旅行工具更新

新增旅行阶段入口、文化差异对照、美食与景点城市筛选和地图搜索、按场景分类的中英马来语短句复制，并改进手机阅读与键盘访问。

## 自主攻略与内容扩充

吉隆坡、雪兰莪、槟城各有 8 项美食及 8 个景点，附资料来源与地图入口。首页及自主攻略支持填写到达、结束、游玩日期，选择目标地区、节奏与景点，生成按日期与片区安排的初步路线及美食搭配。支持当前浏览器保存日期和景点选择，打印攻略。

路线基于片区与编辑建议时长，不接入实时交通、营业日或预约库存。槟城跨地区行程留出独立交通日，时间不够时明确列出未安排的自选景点。每次最多生成 31 个游玩日。

- `dist/travel-data.js`：目的地、美食、来源及区域分组
- `dist/planner.js`：日期验证、行程安排、自选景点与攻略界面
- `dist/planner.css`：攻略布局与打印样式

## 联网翻译与汇率

- `dist/live-tools.js`、`dist/live-tools.css`：中文自主输入、英/马来语双结果、复制、请求取消与错误提示；最新汇率获取、缓存、主备源及手动报价。
- 翻译仅在点击提交后，由访客浏览器直接请求 MyMemory Get API；单次最多 120 字（480 UTF-8 字节以内）。不把翻译原文写入本地持久存储。免费服务有按来源 IP 的每日额度，可能限流。页面提供第三方发送说明。
- 汇率主源 Frankfurter v2 MYR/CNY，失败时使用 ExchangeRate-API Open Access。显示实际来源、数据日期与获取时间，每 60 分钟检查，手动刷新有短暂冷却。参考汇率通常每日发布；未接入秒级交易行情。
- 汇率缓存最长保留 30 天，失败时明确显示已保存数据，绝不退回演示数字。无有效汇率时显示不可用，支持手动报价。
- 公开接口无需密钥或账号。上线环境需允许连接 `api.mymemory.translated.net`、`api.frankfurter.dev` 和 `open.er-api.com`。
- 服务资料：[MyMemory](https://mymemory.translated.net/doc/spec.php)、[用量限制](https://mymemory.translated.net/doc/usagelimits.php)、[Frankfurter](https://frankfurter.dev/)、[ExchangeRate-API](https://www.exchangerate-api.com/docs/free)。
