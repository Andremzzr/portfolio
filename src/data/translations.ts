export type Locale = 'pt' | 'en'

export interface ExperiencePillar {
  title: string
  company: string
  period: string
}

export interface TranslationContent {
  meta: {
    title: string
    description: string
  }
  nav: {
    home: string
    flow: string
    experience: string
    contact: string
    menuOpen: string
    menuClose: string
    langToggleLabel: string
  }
  hero: {
    rolePrefix: string
    rolesSrOnly: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    statementPrefix: string
    statementHighlight: string
    statementSuffix: string
  }
  experience: {
    heading: string
    synthesis: string
    pillars: ExperiencePillar[]
  }
  contact: {
    ariaLabel: string
  }
}

export const translations: Record<Locale, TranslationContent> = {
  pt: {
    meta: {
      title: 'andremzzr — Full Stack Developer & Product Developer AI based',
      description:
        'André Mezzalira Ribeiro (andremzzr) — Full Stack Developer e Product Developer focado em IA. Transformando o caos do seu dia a dia em um fluxo automatizado e organizado.'
    },
    nav: {
      home: 'Início',
      flow: 'Fluxo',
      experience: 'Experiência',
      contact: 'Contato',
      menuOpen: 'Abrir menu de navegação',
      menuClose: 'Fechar menu de navegação',
      langToggleLabel: 'Alternar idioma para Inglês'
    },
    hero: {
      rolePrefix: 'André Mezzalira Ribeiro',
      rolesSrOnly: 'André Mezzalira Ribeiro — Full Stack Developer e Product Developer AI based',
      subtitle:
        'Engenharia de produto de ponta a ponta, unindo interfaces rápidas, arquitetura escalável e automações orientadas por IA.',
      primaryCta: 'Vamos conversar',
      secondaryCta: 'Ver experiência',
      statementPrefix: 'Transformando o caos do seu dia a dia em um ',
      statementHighlight: 'fluxo automatizado e organizado',
      statementSuffix: '.'
    },
    experience: {
      heading: 'Produto, escala global e automação na prática.',
      synthesis:
        'Atuo há mais de 4 anos construindo produtos digitais completos — de plataformas globais de alto tráfego para clientes internacionais e pipelines de IA até infraestrutura de investimentos no mercado financeiro e automação operacional em múltiplas stacks.',
      pillars: [
        {
          title: 'Plataformas globais e automação inteligente',
          company: 'WPP Production / Hogarth Worldwide',
          period: 'Ago 2024 — Atual'
        },
        {
          title: 'Infraestrutura financeira e experiência de investimento',
          company: 'URBE.ME',
          period: 'Jun 2022 — Ago 2024'
        },
        {
          title: 'Eficiência operacional e inteligência financeira',
          company: 'Grupo OSPA',
          period: 'Out 2021 — Jun 2022'
        }
      ]
    },
    contact: {
      ariaLabel: 'Links de contato'
    }
  },
  en: {
    meta: {
      title: 'andremzzr — Full Stack Developer & Product Developer AI based',
      description:
        'André Mezzalira Ribeiro (andremzzr) — Full Stack Developer & Product Developer AI based. Transforming the chaos of your daily routine into an automated, organized flow.'
    },
    nav: {
      home: 'Home',
      flow: 'Flow',
      experience: 'Experience',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      langToggleLabel: 'Switch language to Portuguese'
    },
    hero: {
      rolePrefix: 'André Mezzalira Ribeiro',
      rolesSrOnly: 'André Mezzalira Ribeiro — Full Stack Developer and Product Developer AI based',
      subtitle:
        'End-to-end product engineering blending crisp interfaces, scalable backend architecture, and AI-driven automation.',
      primaryCta: 'Get in touch',
      secondaryCta: 'View experience',
      statementPrefix: 'Transforming the chaos of your daily routine into an ',
      statementHighlight: 'automated, organized flow',
      statementSuffix: '.'
    },
    experience: {
      heading: 'Product craft, global scale, and practical automation.',
      synthesis:
        'Over 4 years shipping end-to-end digital products — from high-traffic platforms for international clients and AI workflows to real-estate investment fintech infrastructure and multi-stack operational automation.',
      pillars: [
        {
          title: 'Global platforms and intelligent automation',
          company: 'Hogarth Worldwide / WPP Production',
          period: 'Aug 2024 — Present'
        },
        {
          title: 'Financial infrastructure and investment flows',
          company: 'URBE.ME',
          period: 'Jun 2022 — Aug 2024'
        },
        {
          title: 'Operational efficiency and financial analytics',
          company: 'Grupo OSPA',
          period: 'Oct 2021 — Jun 2022'
        }
      ]
    },
    contact: {
      ariaLabel: 'Contact links'
    }
  }
}
