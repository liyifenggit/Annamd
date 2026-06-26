# Anna App 官方说明书 & 推广官网 (VitePress)

这个目录包含了 Anna App 的官方网站和详细使用手册。项目基于最新版 [VitePress](https://vitepress.dev/) 驱动，具有现代化的渐变设计、响应式布局以及极其方便的 Markdown 编写体验。

---

## 📁 目录结构

* `package.json`: 定义项目的依赖和构建脚本。
* `.github/workflows/deploy.yml`: 自动化 CI/CD 工作流脚本。向 GitHub 的 `main` 或 `master` 分支 push 代码时，将自动通过 GitHub Actions 部署上线。
* `docs/`: 存放所有网页文件和指南的目录。
  * `index.md`: 网站首页配置文件（配置了产品亮点 Hero 区域、6 大核心卖点网格等）。
  * `public/`: 存放公共静态资源（如网站 Icon `logo.png`）。
  * `guide/`: 存放具体说明文档。
    * `getting-started.md`: 快速上手导入指南。
    * `features.md`: 详细核心功能解析（私有云、端侧 AI、群晖远程下载闭环、TG 视频流、Face ID 隐私盾牌等）。
    * `privacy.md`: 隐私保护、本地安全挂载和加密卡片分享说明。
    * `faq.md`: 播放引擎容灾降级、TG 收藏夹同步等常见问题解答。
  * `.vitepress/config.mts`: 网站的导航栏、侧边栏目录和 Telegram 社交链接配置文件。

---

## 🚀 本地开发与预览

在 `AnnaWebsite` 目录下，您可以使用以下命令：

1. **安装依赖** (已在本地执行完成)：
   ```bash
   npm install
   ```

2. **启动本地开发服务器** (支持热更新，修改内容后浏览器自动刷新)：
   ```bash
   npm run docs:dev
   ```
   启动后，在浏览器中打开命令行提示的地址（如 `http://localhost:5173`）即可预览网站。

3. **构建静态生产包**：
   ```bash
   npm run docs:build
   ```

4. **本地预览构建后的生产包**：
   ```bash
   npm run docs:preview
   ```

---

## 🌐 部署上线 (GitHub Pages)

项目已经为您配置好了 GitHub Actions。当您将此目录提交并推送到 GitHub 仓库时：
1. 请在您的 GitHub 仓库的 `Settings` -> `Pages` 页面下：
   * 将 `Build and deployment` -> `Source` 设置为 `GitHub Actions`。
2. 每次往 `main` 或 `master` 分支推送代码，部署工作流将自动触发，大约 1 分钟后您的精美说明书网站就将正式发布到您的 GitHub Pages 域名上。
