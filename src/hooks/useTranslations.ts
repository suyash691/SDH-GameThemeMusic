import { useState } from 'react'
import languages from '../lib/translations'

function getCurrentLanguage(): keyof typeof languages {
  const steamLang = window.LocalizationManager.m_rgLocalesToUse[0]
  const lang = steamLang.replace(/-([a-z])/g, (_, letter: string) =>
    letter.toUpperCase()
  ) as keyof typeof languages
  return languages[lang] ? lang : 'en'
}

type TranslationKey = keyof (typeof languages)['en']
// Untranslated keys fall back to English.
type TranslationTable = Partial<Record<TranslationKey, string>>

function useTranslations() {
  const [lang] = useState(getCurrentLanguage())
  return function (
    key: TranslationKey,
    replacements: { [key: string]: string } = {}
  ): string {
    let result
    const table: TranslationTable = languages[lang]
    if (table?.[key]?.length) {
      result = table[key]
    } else if (languages.en?.[key]?.length) {
      result = languages.en?.[key]
    } else {
      result = key
    }
    // Based on this generic replacement solution: https://stackoverflow.com/a/61634647
    return result.replace(
      /{\w+}/g,
      (placeholder: string) =>
        replacements[placeholder.substring(1, placeholder.length - 1)] ||
        placeholder
    )
  }
}

export default useTranslations
