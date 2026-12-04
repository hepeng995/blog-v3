# Repository Guidelines

## 项目结构

本仓库是 Nuxt 4 个人博客。前端代码位于 `app/`（页面、组件、状态管理、工具函数和资源）；文章与预览内容位于 `content/`；共享工具位于 `shared/`；Nuxt 模块位于 `modules/`；Markdown 插件位于 `remark-plugins/`；项目脚本位于 `scripts/`。静态文件放在 `public/`，依赖补丁放在 `patches/`，测试位于 `tests/`。主要配置文件包括 `nuxt.config.ts`、`blog.config.ts` 和 `content.config.ts`。

## OrbStack 开发环境

项目开发环境、依赖和服务统一运行在 OrbStack 中。不要在 macOS 宿主机安装或运行项目运行时，也不要使用 Docker Desktop 或 Colima。轻量服务直接使用 OrbStack 内置 Docker；只有需要长期隔离的系统环境时才新建 Linux VM，并合理设置 CPU 和内存。端口映射使用标准 Docker `-p` 写法，默认不暴露到局域网；需要公网访问时优先使用 zrok 或 Tailscale。查看日志、进入容器、检查资源和启停服务时优先使用 `orb`、`docker` 命令。删除 VM 或 volume 前必须先征求确认。下方开发命令均应在 OrbStack 环境内执行。

## 构建、测试与开发

使用 `package.json` 要求的 Node.js 版本（22.19+、24.11+ 或 26+）和 pnpm 12.8.1。在 OrbStack 中从仓库根目录运行：

- `pnpm install`：安装依赖。
- `pnpm dev`：启动 Nuxt 开发服务器；`pnpm build`：构建生产版本。
- `pnpm generate`：生成静态站点；`pnpm preview`：预览生产构建。
- `pnpm lint`：运行 ESLint；`pnpm test`：运行项目测试。

代码变更后运行相关 lint 和测试。项目未配置覆盖率门槛。

## 代码风格与测试

遵循 `.editorconfig` 和 `eslint.config.mjs`：源码使用 Tab 缩进，Markdown、JSON、YAML 使用 2 个空格，统一 LF 换行，并遵循基于 Antfu 的 ESLint 规则。逻辑使用 TypeScript，界面使用 Vue 单文件组件。测试文件放在 `tests/` 并命名为 `*.test.ts`；针对变更行为补充测试，测试数据尽量靠近对应测试。

## 提交与 Pull Request

近期提交使用简洁的 Conventional Commit 类型前缀，例如 `feat:`、`chore:` 和 `fix:`。每个提交聚焦一项变更，并说明其效果。Pull Request 应说明改动和验证结果；适用时关联 Issue，界面变更附截图，并注明所需配置或迁移步骤。

## 安全与内容

不要提交凭据、令牌或私有环境文件。发布或部署前应个性化站点信息和内容，并遵守仓库许可证及内容署名要求。
