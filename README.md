# 初到大马 · First Stop Malaysia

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

汇率为可手动调整的示例值；同声翻译是模拟演示，尚未接入麦克风、实时识别或翻译服务。

## 旅行工具更新

新增旅行阶段入口、文化差异对照、美食与景点城市筛选和地图搜索、按场景分类的中英马来语短句复制，并改进手机阅读与键盘访问。
