import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { copy } from '../copy'
import type { Bi } from '../data/types'
import type { Lang } from './text'

const KEY = 'cats-lang'

type LocaleValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (text: Bi) => string
}

const LocaleContext = createContext<LocaleValue | null>(null)

function readLang(): Lang {
  try {
    return localStorage.getItem(KEY) === 'en' ? 'en' : 'zh'
  } catch {
    return 'zh'
  }
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(readLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = copy.document.title[lang]
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.document.description[lang])
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* 存储不可用时只留在本次访问 */
    }
  }, [lang])

  const value = useMemo<LocaleValue>(
    () => ({
      lang,
      setLang,
      t: (text) => text[lang],
    }),
    [lang],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale 必须在 LocaleProvider 内使用')
  return value
}
