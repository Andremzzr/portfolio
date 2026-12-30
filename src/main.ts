import { initLenis } from './modules/lenis'
import { initHeader } from './modules/header'
import { initI18n } from './modules/i18n'
import { initHeroRole } from './modules/heroRole'
import { initWaveCanvas } from './modules/waveCanvas'
import { initPillars } from './modules/pillars'
import { initStoryline } from './modules/storyline'
import { initReveal } from './modules/reveal'

const scroller = initLenis()
const header = initHeader(scroller)
const i18n = initI18n(() => {
  header.syncIndicator()
})
header.syncMenuLabel((open) => i18n.getMenuLabel(open))

initHeroRole()
initWaveCanvas()
initPillars(scroller)
initStoryline(scroller)
initReveal()
