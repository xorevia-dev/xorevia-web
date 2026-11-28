"use client"

/**
 * 明暗主题切换：next-themes 的 class 模式（globals.css 双套 CSS 变量）。
 *
 * resolvedTheme 在客户端挂载前不可知——SSR 首屏渲染占位符，
 * 挂载后再取真实值，避免水合警告与图标闪烁。
 */
import * as React from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  const dark = mounted && resolvedTheme === "dark"
  return (
    <Button
      variant="ghost"
      size="sm"
      className="w-9 px-0"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {/* 占位与两个图标宽度一致，避免挂载前后布局抖动 */}
      <span aria-hidden className="text-base leading-none">{mounted ? (dark ? "☀" : "☾") : "·"}</span>
    </Button>
  )
}
