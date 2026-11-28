import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LocaleProvider } from "@/components/locale-provider"

// 不用 next/font/google：构建环境访问不到 fonts.googleapis.com。
// preset 指定的 inter 走系统字体栈（globals.css 的 --font-sans）。
export const metadata: Metadata = {
  title: "Xorevia — a high-performance Rust web framework",
  description:
    "A hand-written HTTP/1.1 kernel with self-built HTTP/2 and HTTP/3, aligned with nginx's module tiers. Zero third-party HTTP dependencies in the protocol layer.",
  metadataBase: new URL("https://www.xorevia.net"),
  openGraph: {
    title: "Xorevia — a high-performance Rust web framework",
    description:
      "A hand-written HTTP/1.1 kernel with self-built HTTP/2 and HTTP/3, aligned with nginx's module tiers.",
    url: "https://www.xorevia.net",
    siteName: "Xorevia",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="font-sans antialiased">
      <body>
        <ThemeProvider>
          <LocaleProvider>{children}</LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
