// Dados da clínica usados em todas as páginas. Mude aqui, muda no site todo.
export const clinic = {
  name: 'TMR Fisioterapia',
  person: 'Thiago Rodriguez',
  crefito: 'CREFITO 125946-F',
  phoneLabel: '(19) 99702-5915',
  whatsapp: 'https://wa.me/5519997025915',
  instagramLabel: '@tmrfisioterapia',
  instagram: 'https://www.instagram.com/tmrfisioterapia/',
  address: 'Av. Dr. Heitor Penteado, 1476 · Campinas, SP',
  maps: 'https://www.google.com/maps/search/?api=1&query=Av.+Dr.+Heitor+Penteado,+1476,+Campinas',
};

// Rotas. Páginas ainda não programadas aparecem como 404 até o passo delas.
export const routes = {
  home: '/',
  coluna: '/tratamentos/coluna',
  esporte: '/tratamentos/esporte',
  viva: '/tratamentos/viva-50',
  online: '/tratamentos/atendimento-online',
  sobre: '/sobre',
  blog: '/blog',
  contato: '/contato',
  privacidade: '/politica-de-privacidade',
};

// O botão "Agende sua avaliação" leva ao Contato, como no protótipo.
export const bookingHref = routes.contato;

export const mainNav = [
  { label: 'Início', href: routes.home },
  { label: 'Tratamentos', href: routes.coluna },
  { label: 'Sobre', href: routes.sobre },
  { label: 'Blog', href: routes.blog },
  { label: 'Contato', href: routes.contato },
];

export const footerNav = [
  {
    title: 'Tratamentos',
    links: [
      { label: 'Coluna', href: routes.coluna },
      { label: 'Esporte', href: routes.esporte },
      { label: 'VIVA 50+', href: routes.viva },
      { label: 'Atendimento online', href: routes.online },
    ],
  },
  {
    title: 'A clínica',
    links: [
      { label: 'Sobre', href: routes.sobre },
      { label: 'Blog', href: routes.blog },
      { label: 'Contato', href: routes.contato },
    ],
  },
  {
    title: 'Redes',
    links: [{ label: `Instagram ${clinic.instagramLabel}`, href: clinic.instagram, external: true }],
  },
];

// Regiões do "Onde dói?", na ordem do corpo (decisão da cliente em 03/12).
// Os textos ainda são provisórios: a clínica vai enviar o texto de cada região.
export const painRegions = [
  { name: 'Pescoço', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', href: routes.coluna, label: 'Dor no pescoço: ver tratamento de coluna' },
  { name: 'Ombro', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', href: routes.esporte, label: 'Dor no ombro: ver tratamento de esporte' },
  { name: 'Lombar', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', href: routes.coluna, label: 'Dor na lombar: ver tratamento de coluna' },
  { name: 'Joelho', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', href: routes.esporte, label: 'Dor no joelho: ver tratamento de esporte' },
  { name: 'Tornozelo', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', href: routes.esporte, label: 'Dor no tornozelo: ver tratamento de esporte' },
];
