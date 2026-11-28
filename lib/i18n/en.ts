import type { LanguagePack } from "./index"

/** 英文语言包：key 为源码中文原文；新增语言复制本文件替换 value 即可。 */
export const english: LanguagePack = {
  // 导航
  "文档": "Docs",
  "GitHub": "GitHub",
  "快速开始": "Quick start",
  "语言": "Language",
  // Hero
  "Rust · 手写 HTTP/1.1 内核": "Rust · hand-written HTTP/1.1 kernel",
  "手写 HTTP/1.1 内核，": "A hand-written HTTP/1.1 kernel,",
  "按 nginx 的模块分层对齐能力。": "aligned with nginx's module tiers.",
  "Xorevia 是一个高性能 Rust Web 框架：协议层零第三方 HTTP 依赖，既能像 nginx 一样直接起进程，也能嵌进你自己的程序。":
    "Xorevia is a high-performance Rust web framework: zero third-party HTTP dependencies in the protocol layer, usable as a standalone nginx-like binary or embedded in your own process.",
  "查看文档": "Read the docs",
  "60 个组件 crate": "60 component crates",
  "零 unsafe": "Zero unsafe",
  "HTTP/3 已内置": "HTTP/3 built in",
  "两种发行形态": "Two distributions",
  // 启动与代码
  "终端": "Terminal",
  "Atlas 独立发行版": "Atlas — standalone",
  "Lyra 内嵌发行版": "Lyra — embedded",
  "把命令贴进终端，/api/health 立刻应答。": "Paste the commands; /api/health answers immediately.",
  "业务代码只写 use xorevia::prelude::*，装配一次、两种形态共用。":
    "Business code only needs `use xorevia::prelude::*` — assemble once, share across both distributions.",
  // 特性
  "为什么选 Xorevia": "Why Xorevia",
  "手写协议内核": "Hand-written protocol core",
  "HTTP/1.1 解析与序列化全部自研，协议层零第三方 HTTP 依赖；HTTP/2 与 HTTP/3(QUIC) 同样自建。":
    "HTTP/1.1 parsing and serialization are built in-house; HTTP/2 and HTTP/3 (QUIC) are self-built too.",
  "按 nginx 分层对齐": "nginx-style layering",
  "62 个能力 feature 对应 nginx 核心 / 标准模块 / --with-* 可选模块，等价、部分、缺失逐条登记。":
    "Capability features mirror nginx core, standard and --with-* modules, with equivalent/partial/missing tracked item by item.",
  "不做假开关": "No fake switches",
  "每个 feature 都绑定真实宿主实现；做不到就删掉并登记缺口。":
    "Every feature binds to a real implementation; otherwise it is removed and the gap recorded.",
  "独立或内嵌": "Standalone or embedded",
  "Atlas 单二进制直接起服务；Lyra 把 App 交给宿主，自己不持有 runtime 与信号。":
    "Atlas is a single binary; Lyra hands the App to the host without owning runtime or signals.",
  // 协议栈
  "自研协议栈": "A self-built protocol stack",
  "协议层没有 hyper / axum / http / httparse / tower：每个字节都从 RFC 出发自己实现，golden vector 逐条钉住。":
    "No hyper / axum / http / httparse / tower in the protocol layer: every byte is implemented from the RFC, pinned by golden vectors.",
  "自研解析器": "own parser",
  "HTTP/1.1 内核": "HTTP/1.1 kernel",
  "增量扫描 + known-header O(1) 索引；反走私（CL+TE 共存、重复 CL、混淆变体）逐类收口，协议错误响应可读后才关闭连接。":
    "Incremental scanning + O(1) known-header index; anti-smuggling (CL+TE, duplicate CL, obfuscated variants) closed class by class, and a protocol-error response is readable before the connection closes.",
  "HPACK · Huffman": "HPACK · Huffman",
  "HTTP/2": "HTTP/2",
  "分帧、流状态机、动态表一致性全自研；Huffman 非法比特拒绝猜测（错误码而非近似解码），静态表逐项对照 RFC 7541。":
    "Framing, stream state machine and dynamic-table coherence built in-house; invalid Huffman bits are rejected, never guessed, and the static table matches RFC 7541 item by item.",
  "QPACK · Retry": "QPACK · Retry",
  "HTTP/3 (QUIC)": "HTTP/3 (QUIC)",
  "varint + QPACK + TLS 1.3 传输层全自研；Retry 按 RFC 9001 App. A.4 golden vector 逐字节复现，token 绑定五元组防伪造。":
    "varint + QPACK + the TLS 1.3 transport built in-house; Retry reproduces the RFC 9001 App. A.4 golden vector byte for byte, with tokens bound to the 5-tuple against forgery.",
  // 发行形态
  "同一份业务装配层（app-shared）驱动两个发行版：装一次，独立部署与嵌入宿主共用。":
    "One business assembly layer (app-shared) drives both distributions: assemble once, share between standalone deployment and embedded hosts.",
  "Atlas — 独立发行版": "Atlas — standalone",
  "单个二进制，像 nginx 一样直接启动。可选 TOML / nginx / Caddy / Apache 配置，只翻译真实旋钮，其余启动期报错。运维面板与 AI MCP 内建，仅回环 + 令牌双闸。":
    "A single binary that starts like nginx. Optional TOML / nginx / Caddy / Apache configuration translates only real knobs and errors out on the rest. Ops panel and AI MCP built in, loopback + token double-gated.",
  "Lyra — 内嵌发行版": "Lyra — embedded",
  "一个库 crate。宿主拥有 main、runtime 与信号；embed-frontend 可以把前端产物直接编进二进制，磁盘上不留静态目录。":
    "A library crate. The host owns main, the runtime and signals; embed-frontend bakes the built frontend into the binary, leaving no static directory on disk.",
  // 安全基线
  "安全基线": "Security baseline",
  "unsafe 全仓禁用": "unsafe forbidden repo-wide",
  "workspace lints 里 unsafe_code = \"forbid\"，60 个 crate 逐个继承；借用检查器过不去就重新设计，而不是绕过。":
    "`unsafe_code = \"forbid\"` in the workspace lints, inherited by all 60 crates; when the borrow checker refuses, we redesign instead of working around it.",
  "九轮安全审计": "Nine security-audit rounds",
  "信任边界、请求走私、路径穿越、DNS rebinding、SSRF、供应链逐类收口；每条修复都有回归测试钉住。":
    "Trust boundaries, request smuggling, path traversal, DNS rebinding, SSRF and supply chain closed class by class; every fix is pinned by a regression test.",
  "面板回环 + 令牌双闸": "Panel loopback + token double gate",
  "/api/panel/** 只放行回环直连对端；配置令牌后还要答对 Bearer——令牌是第二道闸，不是替代品。":
    "/api/panel/** only admits loopback direct peers; with a token configured, a correct Bearer is required on top — the token is a second gate, not a replacement.",
  "路径与穿越防线": "Path & traversal defenses",
  "逐段拒绝点段与 NUL，canonicalize 后仍在挂载根内；Windows 的 8.3 短名与符号链接在 canonical 层展开复查。":
    "Dot segments and NUL are rejected per segment, and canonicalized paths must stay inside the mount root; Windows 8.3 short names and symlinks are re-expanded and re-checked at the canonical layer.",
  // 仓库导航
  "四个仓库": "Four repositories",
  "框架源码只有一份，其余仓库以相对路径引用；克隆时请把四个仓库并列放在同一父目录。":
    "The framework source exists exactly once; the other repos reference it by relative path. Clone all four side by side into one parent directory.",
  "框架唯一源码：60 个组件 crate + 门面 + 预设 + 业务共享层":
    "The single framework source: 60 component crates + facade + presets + business assembly layer",
  "独立发行版：bin xorevia + 互操作夹具":
    "Standalone distribution: bin xorevia + interop harnesses",
  "内嵌发行版：宿主拥有 runtime，四语言客户端 SDK 住在这里，前端可编进二进制":
    "Embeddable distribution: the host owns the runtime and ships the four-language client SDKs; the frontend can be baked into the binary",
  "文档站：140 页中英双语，配置逐字段从源码生成":
    "Documentation site: ~140 bilingual pages, config fields generated from source",
  // 页脚
  "Xorevia — 高性能 Rust Web 框架，按 nginx 模块分层对齐能力。":
    "Xorevia — a high-performance Rust web framework aligned with nginx's module tiers.",
  "本站由 Xorevia 内嵌版托管": "Hosted by the embedded Xorevia distribution",
}
