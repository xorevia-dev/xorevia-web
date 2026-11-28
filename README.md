# Xorevia Web

[![Version](https://img.shields.io/badge/version-0.0.1--alpha.1-orange)](https://github.com/xorevia-dev)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

English | [简体中文](README_ZH.md)

The **official website** of the Xorevia framework: a Next.js static export (marketing landing
page, bilingual EN/中文) hosted by a small standalone Rust server — `xorevia-web-server`, which
path-depends on [xorevia-lyra](https://github.com/xorevia-dev/xorevia-lyra) and
[xorevia-core](https://github.com/xorevia-dev/xorevia-core).

Production domains: <https://www.xorevia.net> (this site) · <https://docs.xorevia.net>
(documentation, repo: [xorevia-docs](https://github.com/xorevia-dev/xorevia-docs)).

## Clone requirement

The Xorevia repositories **must be cloned side by side** into one parent directory (`server/`
resolves the framework as `../xorevia-lyra/...`):

```bash
mkdir xorevia && cd xorevia
git clone https://github.com/xorevia-dev/xorevia-core.git
git clone https://github.com/xorevia-dev/xorevia-lyra.git
git clone https://github.com/xorevia-dev/xorevia-web.git    # this repo
# optional: xorevia-atlas (standalone), xorevia-docs (documentation site)
```

## Build & run

```bash
npm install && npm run build     # Next.js static export → out/
cd server
cargo run --release              # hosts out/ at http://127.0.0.1:53584
cargo run --release -- --addr 0.0.0.0:53584 --dir ../out   # custom bind / directory
```

## The go-import route

The host registers a special endpoint at `/clients/go` returning the `go-import` meta tag for
the Go SDK module `xorevia.net/clients/go` — this is what makes `go get xorevia.net/clients/go`
resolve once the site is deployed on the apex domain. Once deployed to `www.xorevia.net`, `go
get` follows the apex→www redirect and works without extra configuration.

## Layout

```text
app/              the landing page (hero / quick start / protocol stack / distributions /
                  security baseline / repository cards), bilingual via lib/i18n
components/       shadcn/ui primitives + locale provider + theme toggle
lib/i18n/         language packs (source strings are Chinese keys; en pack mirrors them)
server/           standalone Cargo project hosting out/ (Lyra embeddable, panel+MCP off)
out/              static export output (generated, not committed)
```

## Links

- Framework source: [xorevia-core](https://github.com/xorevia-dev/xorevia-core)
- Distributions: [xorevia-atlas](https://github.com/xorevia-dev/xorevia-atlas) / [xorevia-lyra](https://github.com/xorevia-dev/xorevia-lyra)
- Documentation site: <https://docs.xorevia.net> ([xorevia-docs](https://github.com/xorevia-dev/xorevia-docs))

## License

MIT
