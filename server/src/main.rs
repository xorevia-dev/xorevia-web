//! Xorevia 官网宿主：用内嵌版 Lyra 托管 Next.js 静态导出。
//!
//! 为什么不复用独立版：独立版会读 config.toml，而官网只需要"静态根 + 监听地址"。
//! 宿主自己持有 main / tokio runtime / 信号；Lyra 只交出装配好的 App。
//! 面板与 MCP 必须关掉：官网通常绑非回环，`/api/panel/**` 只有回环闸门。

use std::path::PathBuf;

use xorevia::prelude::*;
use xorevia_app_lyra::{AppState, AssemblyConfig, StaticMode, build_with};

/// 默认端口：与文档站 53583 分开，便于同机同时预览。
const DEFAULT_ADDR: &str = "127.0.0.1:53584";

/// `go get xorevia.net/clients/go` 的 vanity 导入页。
///
/// Go 工具链抓取 `<模块路径>?go-get=1`，只认 `<meta name="go-import">`；
/// VCS 根是整个 atlas 仓库（模块位于其 `clients/go` 子目录），浏览器访客
/// 则被重定向到 pkg.go.dev。浏览器打开的是普通 GET（无 `?go-get=1`），
/// 同一响应两种访客都兼顾。
async fn go_import_page() -> Response {
    let mut resp = Response::text(concat!(
        "<!DOCTYPE html><html><head>",
        r#"<meta name="go-import" content="xorevia.net/clients/go git https://github.com/xorevia-dev/xorevia-lyra">"#,
        r#"<meta http-equiv="refresh" content="0; url=https://pkg.go.dev/xorevia.net/clients/go">"#,
        "</head><body>",
        r#"<a href="https://pkg.go.dev/xorevia.net/clients/go">pkg.go.dev/xorevia.net/clients/go</a>"#,
        "</body></html>",
    ));
    resp.headers_mut()
        .insert(KnownHeader::ContentType, "text/html; charset=utf-8");
    resp
}

fn main() {
    let mut addr = DEFAULT_ADDR.to_string();
    let mut dir = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../out");

    let mut args = std::env::args().skip(1);
    while let Some(arg) = args.next() {
        match arg.as_str() {
            "--addr" => addr = args.next().expect("--addr 需要一个值"),
            "--dir" => dir = PathBuf::from(args.next().expect("--dir 需要一个值")),
            "--help" | "-h" => {
                println!("用法: xorevia-web-server [--addr <host:port>] [--dir <静态导出目录>]");
                return;
            }
            other => {
                eprintln!("未知参数 {other}（--help 查看用法）");
                std::process::exit(2);
            }
        }
    }

    if !dir.is_dir() {
        eprintln!(
            "找不到静态导出目录 {}；先在 xorevia-web 执行 `npm run build`",
            dir.display()
        );
        std::process::exit(1);
    }

    let gov = AssemblyConfig {
        panel_enabled: Some(false),
        mcp_enabled: Some(false),
        ..Default::default()
    };

    let runtime = tokio::runtime::Builder::new_multi_thread()
        .enable_all()
        .thread_name("xorevia-web")
        .build()
        .expect("tokio runtime 可构建");

    runtime.block_on(async move {
        let engine = xorevia::static_files::ServeDir::new()
            .dir("/", &dir)
            .exclude_prefix("/api")
            .spa_mode(xorevia::SpaMode::NotFound)
            .precompressed(true)
            .dir_listing(false);

        let app = build_with(AppState::new(), StaticMode::Disabled, "xorevia-web", &gov)
            .serve_engine(engine, "/")
            // Go 虚荣导入：`go get xorevia.net/clients/go` 会抓取
            // https://xorevia.net/clients/go?go-get=1，该路径必须回 go-import
            // 元标签（go get 跟随重定向，所以挂在 www 上同样生效）。
            .get("/clients/go", go_import_page)
            .listen_str(&addr)
            .expect("监听地址可解析");

        println!("Xorevia 官网启动于 http://{addr}");

        let shutdown = app.shutdown();
        tokio::spawn(async move {
            if tokio::signal::ctrl_c().await.is_ok() {
                println!("收到 Ctrl+C，开始优雅排空");
                shutdown.trigger();
            }
        });

        app.run().await.expect("服务运行失败");
    });
}
