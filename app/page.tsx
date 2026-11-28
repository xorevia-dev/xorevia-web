"use client"

/**
 * 官网首页：Hero → 30 秒启动 + 框架示例 → 特性 → 协议栈 → 两种形态 →
 * 安全基线 → 仓库导航 → 页脚。
 *
 * 默认英文，源码中文作为稳定 key；语言包在 lib/i18n 注册。
 * 只用 shadcn 组件拼装，不手写等价的 styled div。
 */
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { LanguageSelect } from "@/components/language-select"
import { ThemeToggle } from "@/components/theme-toggle"
import { useI18n } from "@/components/locale-provider"

const GITHUB = "https://github.com/xorevia-dev"

const FEATURES = [
  {
    title: "手写协议内核",
    body: "HTTP/1.1 解析与序列化全部自研，协议层零第三方 HTTP 依赖；HTTP/2 与 HTTP/3(QUIC) 同样自建。",
  },
  {
    title: "按 nginx 分层对齐",
    body: "62 个能力 feature 对应 nginx 核心 / 标准模块 / --with-* 可选模块，等价、部分、缺失逐条登记。",
  },
  {
    title: "不做假开关",
    body: "每个 feature 都绑定真实宿主实现；做不到就删掉并登记缺口。",
  },
  {
    title: "独立或内嵌",
    body: "Atlas 单二进制直接起服务；Lyra 把 App 交给宿主，自己不持有 runtime 与信号。",
  },
]

const PROTOCOLS = [
  {
    title: "HTTP/1.1 内核",
    badge: "自研解析器",
    body: "增量扫描 + known-header O(1) 索引；反走私（CL+TE 共存、重复 CL、混淆变体）逐类收口，协议错误响应可读后才关闭连接。",
  },
  {
    title: "HTTP/2",
    badge: "HPACK · Huffman",
    body: "分帧、流状态机、动态表一致性全自研；Huffman 非法比特拒绝猜测（错误码而非近似解码），静态表逐项对照 RFC 7541。",
  },
  {
    title: "HTTP/3 (QUIC)",
    badge: "QPACK · Retry",
    body: "varint + QPACK + TLS 1.3 传输层全自研；Retry 按 RFC 9001 App. A.4 golden vector 逐字节复现，token 绑定五元组防伪造。",
  },
]

const DISTRIBUTIONS = [
  {
    title: "Atlas — 独立发行版",
    body: "单个二进制，像 nginx 一样直接启动。可选 TOML / nginx / Caddy / Apache 配置，只翻译真实旋钮，其余启动期报错。运维面板与 AI MCP 内建，仅回环 + 令牌双闸。",
    code: `cargo run
curl http://127.0.0.1:8080/api/health`,
  },
  {
    title: "Lyra — 内嵌发行版",
    body: "一个库 crate。宿主拥有 main、runtime 与信号；embed-frontend 可以把前端产物直接编进二进制，磁盘上不留静态目录。",
    code: `let app = build_with(state, mode, name, &gov)
    .listen("127.0.0.1:8080".parse()?);
app.run().await;`,
  },
]

const SECURITY = [
  {
    title: "unsafe 全仓禁用",
    body: "workspace lints 里 unsafe_code = \"forbid\"，60 个 crate 逐个继承；借用检查器过不去就重新设计，而不是绕过。",
  },
  {
    title: "九轮安全审计",
    body: "信任边界、请求走私、路径穿越、DNS rebinding、SSRF、供应链逐类收口；每条修复都有回归测试钉住。",
  },
  {
    title: "面板回环 + 令牌双闸",
    body: "/api/panel/** 只放行回环直连对端；配置令牌后还要答对 Bearer——令牌是第二道闸，不是替代品。",
  },
  {
    title: "路径与穿越防线",
    body: "逐段拒绝点段与 NUL，canonicalize 后仍在挂载根内；Windows 的 8.3 短名与符号链接在 canonical 层展开复查。",
  },
]

const REPOS = [
  {
    name: "xorevia-core",
    body: "框架唯一源码：60 个组件 crate + 门面 + 预设 + 业务共享层",
    href: `${GITHUB}/xorevia-core`,
  },
  {
    name: "xorevia-atlas",
    body: "独立发行版：bin xorevia + 互操作夹具",
    href: `${GITHUB}/xorevia-atlas`,
  },
  {
    name: "xorevia-lyra",
    body: "内嵌发行版：宿主拥有 runtime，四语言客户端 SDK 住在这里，前端可编进二进制",
    href: `${GITHUB}/xorevia-lyra`,
  },
  {
    name: "xorevia-docs",
    body: "文档站：140 页中英双语，配置逐字段从源码生成",
    href: `${GITHUB}/xorevia-docs`,
  },
]

export default function Page() {
  const { t } = useI18n()

  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center gap-4 px-6">
          <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span
              aria-hidden
              className="inline-flex size-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground"
            >
              X
            </span>
            Xorevia
          </a>
          <nav className="ml-auto flex items-center gap-3 text-sm text-muted-foreground">
            <a href="https://www.xorevia.net" className="hover:text-foreground">
              {t("文档")}
            </a>
            <a href={GITHUB} className="hover:text-foreground">
              {t("GitHub")}
            </a>
            <LanguageSelect />
            <ThemeToggle />
            <a href="https://docs.xorevia.net/getting-started/quickstart" className={buttonVariants({ size: "sm" })}>
              {t("快速开始")}
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        {/* Hero */}
        <section className="flex flex-col items-start gap-6 py-24">
          <Badge variant="secondary">{t("Rust · 手写 HTTP/1.1 内核")}</Badge>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            {t("手写 HTTP/1.1 内核，")}
            <br />
            {t("按 nginx 的模块分层对齐能力。")}
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground text-pretty">
            {t(
              "Xorevia 是一个高性能 Rust Web 框架：协议层零第三方 HTTP 依赖，既能像 nginx 一样直接起进程，也能嵌进你自己的程序。",
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://docs.xorevia.net/getting-started/quickstart" className={buttonVariants()}>
              {t("快速开始")}
            </a>
            <a href="https://www.xorevia.net" className={buttonVariants({ variant: "outline" })}>
              {t("查看文档")}
            </a>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            <Badge variant="outline">{t("60 个组件 crate")}</Badge>
            <Badge variant="outline">{t("零 unsafe")}</Badge>
            <Badge variant="outline">{t("HTTP/3 已内置")}</Badge>
            <Badge variant="outline">{t("两种发行形态")}</Badge>
          </div>
        </section>

        <Separator />

        {/* 三十秒启动 + 框架代码 */}
        <section className="grid gap-6 py-16 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-mono text-sm">{t("终端")}</CardTitle>
              <CardDescription>{t("Atlas 独立发行版")}</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-md bg-muted p-4 font-mono text-[13px] leading-6">
                <code>{`cd xorevia-atlas
cargo run
curl http://127.0.0.1:8080/api/health`}</code>
              </pre>
              <p className="mt-3 text-sm text-muted-foreground">
                {t("把命令贴进终端，/api/health 立刻应答。")}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-mono text-sm">main.rs</CardTitle>
              <CardDescription>{t("Lyra 内嵌发行版")}</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-md bg-muted p-4 font-mono text-[13px] leading-6">
                <code>{`use xorevia::prelude::*;

let app = App::new()
    .get("/api/health", || async { Response::text("ok") });

let server = app.listen("127.0.0.1:8080").await?;
server.run().await;`}</code>
              </pre>
              <p className="mt-3 text-sm text-muted-foreground">
                {t("业务代码只写 use xorevia::prelude::*，装配一次、两种形态共用。")}
              </p>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* 为什么选 Xorevia */}
        <section className="flex flex-col gap-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">{t("为什么选 Xorevia")}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <CardTitle>{t(feature.title)}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-muted-foreground">
                  {t(feature.body)}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 协议栈 */}
        <section className="flex flex-col gap-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">{t("自研协议栈")}</h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t("协议层没有 hyper / axum / http / httparse / tower：每个字节都从 RFC 出发自己实现，golden vector 逐条钉住。")}
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {PROTOCOLS.map((p) => (
              <Card key={p.title}>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">{t(p.badge)}</Badge>
                  <CardTitle className="mt-2">{t(p.title)}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-muted-foreground">
                  {t(p.body)}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 两种发行形态 */}
        <section className="flex flex-col gap-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">{t("两种发行形态")}</h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t("同一份业务装配层（app-shared）驱动两个发行版：装一次，独立部署与嵌入宿主共用。")}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {DISTRIBUTIONS.map((d) => (
              <Card key={d.title}>
                <CardHeader>
                  <CardTitle>{t(d.title)}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <p className="text-sm leading-relaxed text-muted-foreground">{t(d.body)}</p>
                  <pre className="overflow-x-auto rounded-md bg-muted p-3 font-mono text-[12px] leading-5">
                    <code>{d.code}</code>
                  </pre>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 安全基线 */}
        <section className="flex flex-col gap-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">{t("安全基线")}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {SECURITY.map((s) => (
              <Card key={s.title}>
                <CardHeader>
                  <CardTitle>{t(s.title)}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-muted-foreground">
                  {t(s.body)}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 仓库导航 */}
        <section className="flex flex-col gap-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">{t("四个仓库")}</h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t("框架源码只有一份，其余仓库以相对路径引用；克隆时请把四个仓库并列放在同一父目录。")}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {REPOS.map((r) => (
              <a
                key={r.name}
                href={r.href}
                className="group rounded-lg border border-border bg-card text-card-foreground transition-colors hover:border-primary/50"
              >
                <CardHeader>
                  <CardTitle className="font-mono text-base group-hover:text-primary">
                    {r.name}
                  </CardTitle>
                  <CardDescription>{t(r.body)}</CardDescription>
                </CardHeader>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t("Xorevia — 高性能 Rust Web 框架，按 nginx 模块分层对齐能力。")}</p>
          <p>
            {t("本站由 Xorevia 内嵌版托管")} ·{" "}
            <a href="https://www.xorevia.net" className="hover:text-foreground">
              {t("文档")}
            </a>{" "}
            ·{" "}
            <a href={GITHUB} className="hover:text-foreground">
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
