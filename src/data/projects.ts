export type Project = {  repo: string
  label: string
  name: string
  subtitle: string
  stack: string[]
  demoUrl?: string
  image?: string
  imageAlt?: string
}

export const projects: Project[] = [
  {
    repo: 'Projeto-Saude-Maix',
    label: 'Saúde · Projeto web',
    name: 'Saúde Maix',
    subtitle: 'Sistema web de apoio à triagem da Síndrome do X Frágil, desenvolvido para auxiliar profissionais da saúde na avaliação de indicadores clínicos e no encaminhamento para investigação genética.₢',
    image: '/saude-maix-home.png',
    stack: ['JavaScript', 'HTML', 'CSS', 'Python'],
    demoUrl: 'https://nicolasletti.github.io/Projeto-Saude-Maix/',
  },
  {
    repo: 'Confere-Notas-Fiscais',
    label: 'Financeiro · Projeto web',
    name: 'Confere',
    subtitle: 'Pequenos comerciantes recebem mercadorias com preços diferentes do combinado, quantidades menores que as cobradas ou itens que não pediram. A conferência manual entre pedidos feitos pelo WhatsApp, notas fiscais e produtos recebidos toma tempo e deixa erros passarem despercebidos, reduzindo a margem do negócio. O CoNFere facilita essa comparação e mostra o valor das divergências para apoiar a cobrança ao fornecedor. Tudo em uma plataforma web, sem exigir certificado digital ou ERP.',
    image: '/confere-home.webp',
    stack: ['Typescript', 'CSS', 'PostgreSQL'],
    demoUrl: 'https://github.com/nicolasletti/Confere-Notas-Fiscais',
  },
]
