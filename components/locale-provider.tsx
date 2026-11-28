"use client"

/**
 * 官网语言上下文：纯 React 实现，只用 t() 翻译。
 *
 * 与面板版本的差异：官网没有"未走 t() 的历史组件"，**不需要**面板那套
 * 文本节点遍历器（DOM walker）。walker 在默认语言为英文时会把 React 已经
 * 渲染好的英文误存为"原文"，切回中文时又被写回英文——语言切换因此失效。
 * 官网所有可见文案都走 t()，切语言完全由 React 重渲染完成；这种场景下
 * DOM 直写不仅是多余的，还会和 React 的虚拟 DOM 打架。
 */
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { availableLanguages, DEFAULT_LOCALE, translate } from "@/lib/i18n"

type LocaleContextValue = {
  locale: string
  setLocale: (locale: string) => void
  t: (source: string) => string
  languages: string[]
}

const LocaleContext = createContext<LocaleContextValue | null>(null)
const STORAGE_KEY = "xorevia-locale"

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<string>(DEFAULT_LOCALE)

  // 恢复上次选择；只接受已知语言，避免脏 localStorage 生效
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && availableLanguages().includes(saved)) {
      setLocaleState(saved)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en"
  }, [locale])

  const value = useMemo<LocaleContextValue>(() => {
    return {
      locale,
      setLocale: (next) => {
        window.localStorage.setItem(STORAGE_KEY, next)
        setLocaleState(next)
      },
      t: (source) => (locale === "zh" ? source : translate(locale, source)),
      languages: availableLanguages(),
    }
  }, [locale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useI18n(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error("useI18n must be used inside LocaleProvider")
  return ctx
}
