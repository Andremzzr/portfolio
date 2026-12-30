export type Locale = 'pt' | 'en'

export interface PillarItem {
  id: string
  title: string
  description: string
}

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
    pillars: string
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
    statementPrefix: string
    statementHighlight: string
    statementSuffix: string
  }
  pillars: {
    heading: string
    items: PillarItem[]
  }
  experience: {
    heading: string
    synthesis: string
    cvPromptPrefix: string
    cvLinkLabel: string
    cvPromptSuffix: string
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
      pillars: 'Pilares',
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
      statementPrefix: 'Transformando o caos do seu dia a dia em um ',
      statementHighlight: 'fluxo automatizado e organizado',
      statementSuffix: '.'
    },
    pillars: {
      heading: 'Criação de produtos guiada por 3 pilares.',
      items: [
        {
          id: 'understanding',
          title: 'Entendimento do produto',
          description:
            'Imersão no problema, no negócio e no usuário antes de escrever a primeira linha de código.'
        },
        {
          id: 'continuous',
          title: 'Desenvolvimento contínuo',
          description:
            'Evolução constante com arquitetura limpa, qualidade técnica e melhorias incrementais em produção.'
        },
        {
          id: 'shipping',
          title: 'Fast shipping',
          description:
            'Ciclos curtos de entrega para validar rápido, reduzir atrito e colocar valor real no ar.'
        }
      ]
    },
    experience: {
      heading: 'Produto, escala global e automação na prática.',
      synthesis:
        'Atuo há mais de 4 anos construindo produtos digitais completos, desde plataformas globais de alto tráfego para clientes internacionais e pipelines de IA até infraestrutura de investimentos no mercado financeiro e automação operacional em múltiplas stacks.',
      cvPromptPrefix: 'Para detalhes completos, você pode ',
      cvLinkLabel: 'baixar meu cv',
      cvPromptSuffix: '.',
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
      pillars: 'Pillars',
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
      statementPrefix: 'Transforming the chaos of your daily routine into an ',
      statementHighlight: 'automated, organized flow',
      statementSuffix: '.'
    },
    pillars: {
      heading: 'Product creation built on 3 core pillars.',
      items: [
        {
          id: 'understanding',
          title: 'Product understanding',
          description:
            'Deep alignment on the problem, business goals, and user context before writing the first line of code.'
        },
        {
          id: 'continuous',
          title: 'Continuous development',
          description:
            'Steady iteration backed by clean architecture, technical rigor, and reliable evolution in production.'
        },
        {
          id: 'shipping',
          title: 'Fast shipping',
          description:
            'Short delivery cycles to validate early, cut friction, and put real value into users’ hands.'
        }
      ]
    },
    experience: {
      heading: 'Product craft, global scale, and practical automation.',
      synthesis:
        'Over 4 years shipping end-to-end digital products, from high-traffic platforms for international clients and AI workflows to real-estate investment fintech infrastructure and multi-stack operational automation.',
      cvPromptPrefix: 'For full details, feel free to ',
      cvLinkLabel: 'download my cv',
      cvPromptSuffix: '.',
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
