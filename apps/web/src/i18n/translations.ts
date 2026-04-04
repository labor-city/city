export const languages = {
  pt: "Portugues",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "pt";

export const translations = {
  pt: {
    "nav.home": "Inicio",
    "nav.features": "Funcionalidades",
    "nav.pricing": "Precos",
    "nav.contact": "Contato",
    "nav.lang": "EN",
    "hero.title": "Construa cidades digitais para o futuro do trabalho",
    "hero.subtitle":
      "labor.city e a plataforma que conecta trabalhadores, empresas e governos em um ecossistema urbano inteligente.",
    "hero.cta.primary": "Comece agora",
    "hero.cta.secondary": "Saiba mais",
    "value.title": "Por que labor.city?",
    "value.item1.title": "Conexao inteligente",
    "value.item1.desc":
      "Algoritmos avancados conectam talentos as oportunidades certas, reduzindo o tempo de contratacao em ate 60%.",
    "value.item2.title": "Ecossistema urbano",
    "value.item2.desc":
      "Visualize e gerencie toda a dinamica do mercado de trabalho da sua cidade em tempo real.",
    "value.item3.title": "Dados acionaveis",
    "value.item3.desc":
      "Dashboards e relatorios que transformam dados complexos em decisoes estrategicas.",
    "features.title": "Tudo que voce precisa",
    "features.subtitle": "Ferramentas poderosas para cada ator do mercado de trabalho.",
    "features.item1.title": "Mapa de talentos",
    "features.item1.desc": "Visualize a distribuicao de habilidades e talentos em toda a regiao.",
    "features.item2.title": "Matching inteligente",
    "features.item2.desc": "IA que conecta candidatos e vagas com precisao sem precedentes.",
    "features.item3.title": "Painel governamental",
    "features.item3.desc": "Metricas em tempo real para politicas publicas baseadas em evidencias.",
    "features.item4.title": "Portal do trabalhador",
    "features.item4.desc": "Perfil unico com historico verificado e recomendacoes personalizadas.",
    "features.item5.title": "API aberta",
    "features.item5.desc": "Integre seus sistemas existentes com nossa plataforma em minutos.",
    "features.item6.title": "Analise preditiva",
    "features.item6.desc": "Antecipe tendencias do mercado de trabalho antes que elas acontecam.",
    "cta.title": "Pronto para transformar o mercado de trabalho da sua cidade?",
    "cta.subtitle": "Junte-se a centenas de cidades que ja estao usando labor.city.",
    "cta.button": "Solicite uma demo",
    "footer.rights": "Todos os direitos reservados.",
  },
  en: {
    "nav.home": "Home",
    "nav.features": "Features",
    "nav.pricing": "Pricing",
    "nav.contact": "Contact",
    "nav.lang": "PT",
    "hero.title": "Build digital cities for the future of work",
    "hero.subtitle":
      "labor.city is the platform connecting workers, companies, and governments in a smart urban ecosystem.",
    "hero.cta.primary": "Get started",
    "hero.cta.secondary": "Learn more",
    "value.title": "Why labor.city?",
    "value.item1.title": "Smart matching",
    "value.item1.desc":
      "Advanced algorithms connect talent to the right opportunities, reducing hiring time by up to 60%.",
    "value.item2.title": "Urban ecosystem",
    "value.item2.desc":
      "Visualize and manage your city's entire labor market dynamics in real time.",
    "value.item3.title": "Actionable data",
    "value.item3.desc": "Dashboards and reports that turn complex data into strategic decisions.",
    "features.title": "Everything you need",
    "features.subtitle": "Powerful tools for every labor market stakeholder.",
    "features.item1.title": "Talent map",
    "features.item1.desc": "Visualize the distribution of skills and talent across the region.",
    "features.item2.title": "Smart matching",
    "features.item2.desc": "AI that connects candidates and jobs with unprecedented accuracy.",
    "features.item3.title": "Government dashboard",
    "features.item3.desc": "Real-time metrics for evidence-based public policy.",
    "features.item4.title": "Worker portal",
    "features.item4.desc":
      "Unified profile with verified history and personalized recommendations.",
    "features.item5.title": "Open API",
    "features.item5.desc": "Integrate your existing systems with our platform in minutes.",
    "features.item6.title": "Predictive analytics",
    "features.item6.desc": "Anticipate labor market trends before they happen.",
    "cta.title": "Ready to transform your city's labor market?",
    "cta.subtitle": "Join hundreds of cities already using labor.city.",
    "cta.button": "Request a demo",
    "footer.rights": "All rights reserved.",
  },
} as const;

export function t(lang: Lang, key: keyof (typeof translations)["pt"]): string {
  return translations[lang][key] ?? translations[defaultLang][key] ?? key;
}

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split("/");
  if (lang in translations) return lang as Lang;
  return defaultLang;
}
