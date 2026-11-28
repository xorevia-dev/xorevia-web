import type { NextConfig } from "next"

// 静态导出交给 Rust 内嵌版（xorevia-web/server）托管，不需要 Node 运行时。
const nextConfig: NextConfig = {
  output: "export",
}

export default nextConfig
