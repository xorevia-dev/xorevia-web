# Xorevia Web

[![Version](https://img.shields.io/badge/version-0.0.1--alpha.1-orange)](https://github.com/xorevia-dev)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[English](README.md) | 简体中文

Xorevia 框架的**官网**：Next.js 静态导出（营销落地页，中英双语），由一个小型独立 Rust 宿主 `xorevia-web-server` 托管——它 path 依赖 [xorevia-lyra](https://github.com/xorevia-dev/xorevia-lyra) 与 [xorevia-core](https://github.com/xorevia-dev/xorevia-core)。

生产域名：<https://www.xorevia.net>（本站）· <https://docs.xorevia.net>（文档站，仓库：[xorevia-docs](https://github.com/xorevia-dev/xorevia-docs)）。

## 克隆要求

Xorevia 各仓库**必须并列**放在同一父目录下（`server/` 按 `../xorevia-lyra/...` 相对路径引用框架）：

```bash
mkdir xorevia && cd xorevia
git clone https://github.com/xorevia-dev/xorevia-core.git
git clone https://github.com/xorevia-dev/xorevia-lyra.git
git clone https://github.com/xorevia-dev/xorevia-web.git    # 本仓库
# 可选：xorevia-atlas（独立版）、xorevia-docs（文档站）
```

## 构建与运行

```bash
npm install && npm run build     # Next.js 静态导出 → out/
cd server
cargo run --release              # 在 http://127.0.0.1:53584 托管 out/
cargo run --release -- --addr 0.0.0.0:53584 --dir ../out   # 自定义绑定 / 目录
```

## go-import 路由

宿主在 `/clients/go` 注册了一个特殊端点，返回 Go SDK 模块 `xorevia.net/clients/go` 的
`go-import` 元标签——官网部署到根域名后，`go get xorevia.net/clients/go` 即可解析
（`go get` 跟随 apex→www 的重定向，无需额外配置）。

## 目录速览

```text
app/              落地页（Hero / 快速开始 / 协议栈 / 发行形态 / 安全基线 / 仓库导航），
                  双语由 lib/i18n 驱动
components/       shadcn/ui 基件 + 语言上下文 + 主题切换
lib/i18n/         语言包（源码文案是中文 key；en 包逐条映射）
server/           独立 Cargo 项目托管 out/（Lyra 内嵌版，面板与 MCP 显式关闭）
out/              静态导出产物（生成物，不入库）
```

## 相关链接

- 框架源码：[xorevia-core](https://github.com/xorevia-dev/xorevia-core)
- 发行版：[xorevia-atlas](https://github.com/xorevia-dev/xorevia-atlas) / [xorevia-lyra](https://github.com/xorevia-dev/xorevia-lyra)
- 文档站：<https://docs.xorevia.net>（[xorevia-docs](https://github.com/xorevia-dev/xorevia-docs)）

## License

MIT
