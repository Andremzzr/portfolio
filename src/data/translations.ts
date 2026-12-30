export type Locale = 'pt' | 'en'

export interface LocaleDictionary {
  metaTitle: string
  metaDescription: string
  cvHref: string
  cvFilename: string
  menuOpen: string
  menuClose: string
  strings: Record<string, string>
}

export const translations: Record<Locale, LocaleDictionary> = {
  pt: {
    metaTitle: 'andremzzr — Full Stack Developer & Product Developer AI based',
    metaDescription:
      'André Mezzalira Ribeiro (andremzzr) — Full Stack Developer e Product Developer focado em IA. Transformando o caos do seu dia a dia em um fluxo automatizado e organizado.',
    cvHref: '/cv/Andre_Mezzalira_Ribeiro_CV_PT.pdf',
    cvFilename: 'Andre_Mezzalira_Ribeiro_CV_PT.pdf',
    menuOpen: 'Abrir menu de navegação',
    menuClose: 'Fechar menu de navegação',
    strings: {
      'nav.home': 'Início',
      'nav.flow': 'Fluxo',
      'nav.pillars': 'Pilares',
      'nav.experience': 'Experiência',
      'nav.contact': 'Contato',
      'nav.langToggleLabel': 'Alternar idioma para Inglês',
      'hero.rolePrefix': 'André Mezzalira Ribeiro',
      'hero.rolesSrOnly': 'André Mezzalira Ribeiro — Full Stack Developer e Product Developer AI based',
      'hero.subtitle':
        'Engenharia de produto de ponta a ponta, unindo interfaces rápidas, arquitetura escalável e automações orientadas por IA.',
      'hero.statementPrefix': 'Transformando o caos do seu dia a dia em um ',
      'hero.statementHighlight': 'fluxo automatizado e organizado',
      'hero.statementSuffix': '.',
      'pillars.heading': 'Criação de produtos guiada por 3 pilares.',
      'pillars.p0Title': 'Entendimento do produto',
      'pillars.p0Desc':
        'Imersão no problema, no negócio e no usuário antes de escrever a primeira linha de código.',
      'pillars.p1Title': 'Desenvolvimento contínuo',
      'pillars.p1Desc':
        'Evolução constante com arquitetura limpa, qualidade técnica e melhorias incrementais em produção.',
      'pillars.p2Title': 'Fast shipping',
      'pillars.p2Desc':
        'Ciclos curtos de entrega para validar rápido, reduzir atrito e colocar valor real no ar.',
      'experience.heading': 'Produto, escala global e automação na prática.',
      'experience.synthesis':
        'Atuo há mais de 4 anos construindo produtos digitais completos, desde plataformas globais de alto tráfego para clientes internacionais e pipelines de IA até infraestrutura de investimentos no mercado financeiro e automação operacional em múltiplas stacks.',
      'experience.cvPromptPrefix': ' Para detalhes completos, você pode ',
      'experience.cvLinkLabel': 'baixar meu cv',
      'experience.cvPromptSuffix': '.',
      'experience.e0Company': 'WPP Production / Hogarth Worldwide',
      'experience.e0Period': 'Ago 2024 — Atual',
      'experience.e0Title': 'Plataformas globais e automação inteligente',
      'experience.e1Company': 'URBE.ME',
      'experience.e1Period': 'Jun 2022 — Ago 2024',
      'experience.e1Title': 'Infraestrutura financeira e experiência de investimento',
      'experience.e2Company': 'Grupo OSPA',
      'experience.e2Period': 'Out 2021 — Jun 2022',
      'experience.e2Title': 'Eficiência operacional e inteligência financeira',
      'contact.ariaLabel': 'Links de contato'
    }
  },
  en: {
    metaTitle: 'andremzzr — Full Stack Developer & Product Developer AI based',
    metaDescription:
      'André Mezzalira Ribeiro (andremzzr) — Full Stack Developer & Product Developer AI based. Transforming the chaos of your daily routine into an automated, organized flow.',
    cvHref: '/cv/Andre_Mezzalira_Ribeiro_CV_EN.pdf',
    cvFilename: 'Andre_Mezzalira_Ribeiro_CV_EN.pdf',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    strings: {
      'nav.home': 'Home',
      'nav.flow': 'Flow',
      'nav.pillars': 'Pillars',
      'nav.experience': 'Experience',
      'nav.contact': 'Contact',
      'nav.langToggleLabel': 'Switch language to Portuguese',
      'hero.rolePrefix': 'André Mezzalira Ribeiro',
      'hero.rolesSrOnly': 'André Mezzalira Ribeiro — Full Stack Developer and Product Developer AI based',
      'hero.subtitle':
        'End-to-end product engineering blending crisp interfaces, scalable backend architecture, and AI-driven automation.',
      'hero.statementPrefix': 'Transforming the chaos of your daily routine into an ',
      'hero.statementHighlight': 'automated, organized flow',
      'hero.statementSuffix': '.',
      'pillars.heading': 'Product creation built on 3 core pillars.',
      'pillars.p0Title': 'Product understanding',
      'pillars.p0Desc':
        'Deep alignment on the problem, business goals, and user context before writing the first line of code.',
      'pillars.p1Title': 'Continuous development',
      'pillars.p1Desc':
        'Steady iteration backed by clean architecture, technical rigor, and reliable evolution in production.',
      'pillars.p2Title': 'Fast shipping',
      'pillars.p2Desc':
        'Short delivery cycles to validate early, cut friction, and put real value into users’ hands.',
      'experience.heading': 'Product craft, global scale, and practical automation.',
      'experience.synthesis':
        'Over 4 years shipping end-to-end digital products, from high-traffic platforms for international clients and AI workflows to real-estate investment fintech infrastructure and multi-stack operational automation.',
      'experience.cvPromptPrefix': ' For full details, feel free to ',
      'experience.cvLinkLabel': 'download my cv',
      'experience.cvPromptSuffix': '.',
      'experience.e0Company': 'Hogarth Worldwide / WPP Production',
      'experience.e0Period': 'Aug 2024 — Present',
      'experience.e0Title': 'Global platforms and intelligent automation',
      'experience.e1Company': 'URBE.ME',
      'experience.e1Period': 'Jun 2022 — Aug 2024',
      'experience.e1Title': 'Financial infrastructure and investment flows',
      'experience.e2Company': 'Grupo OSPA',
      'experience.e2Period': 'Oct 2021 — Jun 2022',
      'experience.e2Title': 'Operational efficiency and financial analytics',
      'contact.ariaLabel': 'Contact links'
    }
  }
}
