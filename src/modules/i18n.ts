import { translations, type Locale } from '@/data/translations'

const STORAGE_KEY = 'andremzzr_locale'

function detectLocale(): Locale {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'pt' || saved === 'en') return saved
  return window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt'
}

export interface I18nController {
  getLocale: () => Locale
  setLocale: (next: Locale) => void
  getMenuLabel: (isOpen: boolean) => string
}

export function initI18n(onLocaleChange: () => void): I18nController {
  const textNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-i18n]'))
  const ariaNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-i18n-aria]'))
  const langButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lang]'))
  const cvLink = document.getElementById('cv-download-link') as HTMLAnchorElement | null
  const descMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]')

  let currentLocale: Locale = detectLocale()

  function applyLocale(lang: Locale, isInitial = false) {
    currentLocale = lang
    window.localStorage.setItem(STORAGE_KEY, lang)

    const dict = translations[lang]
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = dict.metaTitle
    if (descMeta) descMeta.content = dict.metaDescription

    // Skip DOM text churn on initial load if already in Portuguese (static HTML default)
    if (!isInitial || lang !== 'pt') {
      for (const el of textNodes) {
        const key = el.dataset.i18n
        if (key && key in dict.strings) {
          el.textContent = dict.strings[key]
        }
      }

      for (const el of ariaNodes) {
        const key = el.dataset.i18nAria
        if (key && key in dict.strings) {
          el.setAttribute('aria-label', dict.strings[key])
        }
      }

      if (cvLink) {
        cvLink.href = dict.cvHref
        cvLink.download = dict.cvFilename
      }
    }

    for (const btn of langButtons) {
      const isActive = btn.dataset.lang === lang
      btn.classList.toggle('is-active', isActive)
      btn.setAttribute('aria-pressed', String(isActive))
    }

    onLocaleChange()
  }

  for (const btn of langButtons) {
    btn.addEventListener('click', () => {
      const target = btn.dataset.lang
      if (target === 'pt' || target === 'en') {
        if (target !== currentLocale) applyLocale(target)
      }
    })
  }

  applyLocale(currentLocale, true)

  return {
    getLocale: () => currentLocale,
    setLocale: (next) => applyLocale(next),
    getMenuLabel: (isOpen) =>
      isOpen ? translations[currentLocale].menuClose : translations[currentLocale].menuOpen
  }
}
