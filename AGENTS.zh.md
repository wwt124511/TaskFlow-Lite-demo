# TaskFlow Lite 项目说明

## 项目范围

- 这是一个从 0 到 1 创建的 React + TypeScript + Vite 前端练习项目。
- 项目只使用 npm，不使用 pnpm、yarn 或 bun。
- 当前阶段不添加后端、登录、数据库、支付或部署配置。
- 修改应保持小而清晰，优先符合 Vite 模板的默认结构。

## 常用命令

- 安装依赖：`npm install`
- 启动开发服务器：`npm run dev`
- 生产构建：`npm run build`
- 代码检查：`npm run lint`
- 本地预览构建结果：`npm run preview`

## 给 Codex 的执行规则

- 优先复用项目已有的 React、TypeScript、Vite 和 ESLint 写法。
- 源码放在 `src/`，静态公共资源放在 `public/`。
- 没有明确必要和用户确认时，不新增生产依赖。
- 不混用包管理器；本项目以 `package-lock.json` 和 npm 为准。
- 不做与任务无关的大规模重构、框架替换或格式化。

## 验证要求

- 修改代码后运行与变更最相关的最小检查。
- 涉及初始化、依赖、TypeScript、Vite 或构建配置时，运行 `npm run build`。
- 如果构建失败，只修复导致失败的最小真实问题，然后重新运行构建。
- 没有实际运行成功的命令，不要声称测试或构建已通过。

## 安全边界

- 不提交密钥、token、`.env*` 内容、证书或私钥。
- 不删除 lockfile、生成配置或项目文档，除非用户明确要求。
- 避免执行 `git reset --hard`、`git clean`、强制 push、rebase、amend 等高风险 Git 操作，除非用户明确要求。
