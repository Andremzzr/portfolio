import { computed, ref, watch } from 'vue'
import { translations, type Locale } from '@/data/translations'

const STORAGE_KEY = 'andremzzr_locale'

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'pt'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'pt' || saved === 'en') return saved
  const browserLang = window.navigator.language.toLowerCase()
  return browserLang.startsWith('en') ? 'en' : 'pt'
}

const locale = ref<Locale>(detectInitialLocale())

function syncDocumentMeta(lang: Locale) {
  if (typeof document === 'undefined') return
  const meta = translations[lang].meta
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  document.title = meta.title
  const descEl = document.querySelector('meta[name="description"]')
  if (descEl) {
    descEl.setAttribute('content', meta.description)
  }
}

watch(
  locale,
  (newLang) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, newLang)
    }
    syncDocumentMeta(newLang)
  },
  { immediate: true }
)

export function useI18n() {
  const t = computed(() => translations[locale.value])

  function setLocale(next: Locale) {
    locale.value = next
  }

  return {
    locale,
    t,
    setLocale
  }
}
