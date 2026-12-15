// Conteúdo das 4 páginas de tratamento, tirado do protótipo no Figma.
// Cada página é uma lista de seções; o modelo está em src/pages/tratamentos/[slug].astro.
import { routes } from './site';

export type Section =
  | { type: 'cards'; label: string; title: string; items: { title: string; text: string }[] }
  | { type: 'split'; label: string; title: string; paragraphs: string[]; photo: string; photoSide: 'left' | 'right'; tone: 'white' | 'warm' }
  | { type: 'info'; label: string; title: string; items: { title: string; text: string }[] }
  | { type: 'text'; label: string; title: string; paragraphs: string[] }
  | { type: 'how' }
  | { type: 'faq'; items: { q: string; a: string; open?: boolean }[] };

export interface Treatment {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  label: string;
  title: string;
  lead: string;
  photo: string;
  primary: { label: string; href: string };
  activeRegions: string[];
  sections: Section[];
  cta: { title: string; text: string; button: string };
}

const pending = 'Resposta a confirmar com a clínica.';

export const treatments: Treatment[] = [
  {
    slug: 'coluna',
    name: 'Coluna',
    metaTitle: 'Tratamento para dor na coluna em Campinas | TMR Fisioterapia',
    metaDescription: 'Um tratamento estruturado para pessoas que convivem com dores recorrentes na coluna cervical ou lombar, incluindo hérnias de disco e protrusões discais.',
    label: 'Dor na coluna',
    title: 'Protocolo para dores recorrentes na coluna',
    lead: 'Um tratamento estruturado para pessoas que convivem com dores recorrentes na coluna cervical ou lombar, incluindo casos associados a hérnias de disco e protrusões discais.',
    photo: 'Foto: atendimento de coluna',
    primary: { label: 'Agende sua avaliação', href: routes.contato },
    activeRegions: ['Pescoço', 'Lombar'],
    sections: [
      { type: 'cards', label: 'Para quem é', title: 'Indicado para quem convive com', items: [
        { title: 'Dor na lombar', text: 'Dores recorrentes na parte baixa das costas.' },
        { title: 'Dor na cervical', text: 'Dores recorrentes no pescoço e na região dos ombros.' },
        { title: 'Hérnias e protrusões', text: 'Casos associados a hérnias de disco e protrusões discais.' },
      ] },
      { type: 'split', tone: 'warm', photoSide: 'right', label: 'O protocolo', title: 'Controle da dor, mobilidade e funcionalidade', photo: 'Foto: exercício orientado', paragraphs: [
        'O cuidado começa pela compreensão das queixas, do histórico e de como a dor interfere na rotina.',
        'O tratamento é individualizado, com foco no controle da dor, na recuperação da mobilidade e na melhora da funcionalidade.',
      ] },
      { type: 'split', tone: 'white', photoSide: 'left', label: 'Abordagens', title: 'Osteopatia e reabilitação', photo: 'Foto: terapia manual', paragraphs: [
        'A osteopatia utiliza técnicas de terapia manual no tratamento de diferentes condições dolorosas e limitações funcionais. Sua indicação depende da avaliação profissional.',
        'A reabilitação busca recuperar movimentos, funções e capacidades comprometidas por lesões, procedimentos cirúrgicos ou outras condições, respeitando as etapas da recuperação.',
      ] },
      { type: 'how' },
      { type: 'faq', items: [
        { q: 'Preciso de exame para a primeira consulta?', a: pending, open: true },
        { q: 'Quantas sessões são necessárias?', a: pending },
        { q: 'O protocolo serve para hérnia de disco?', a: pending },
      ] },
    ],
    cta: { title: 'Vamos cuidar da sua coluna?', text: 'Na avaliação, entendemos seu caso e definimos com você o melhor caminho.', button: 'Agende sua avaliação' },
  },
  {
    slug: 'esporte',
    name: 'Esporte',
    metaTitle: 'Fisioterapia esportiva em Campinas | TMR Fisioterapia',
    metaDescription: 'Acompanhamento de atletas e praticantes de atividades físicas, com foco na prevenção de lesões, na preparação para competições e na recuperação.',
    label: 'Fisioterapia esportiva',
    title: 'Prevenção, performance e recuperação',
    lead: 'Acompanhamento de atletas e praticantes de atividades físicas, com foco na prevenção de lesões, na preparação para competições e na recuperação musculoesquelética.',
    photo: 'Foto: Thiago com atletas',
    primary: { label: 'Agende sua avaliação', href: routes.contato },
    activeRegions: ['Ombro', 'Joelho', 'Tornozelo'],
    sections: [
      { type: 'cards', label: 'O que fazemos', title: 'Do treino à competição', items: [
        { title: 'Prevenção de lesões', text: 'Identificar riscos antes que virem lesões.' },
        { title: 'Preparação para competições', text: 'Corpo pronto para as exigências do esporte.' },
        { title: 'Reabilitação e retorno', text: 'Retorno progressivo ao esporte, respeitando cada atleta.' },
      ] },
      { type: 'split', tone: 'warm', photoSide: 'right', label: 'Recovery', title: 'Recuperação depois de treinos e competições intensas', photo: 'Foto: sessão de Recovery', paragraphs: [
        'Cuidado direcionado a atletas após treinos e competições intensas, com foco na recuperação física, no manejo da fadiga e na preparação do corpo para as próximas demandas esportivas.',
        'As estratégias utilizadas são definidas de acordo com as necessidades de cada atleta.',
      ] },
      { type: 'split', tone: 'white', photoSide: 'left', label: 'Quem atende', title: 'Um fisioterapeuta que também é atleta', photo: 'Foto: Thiago na natação', paragraphs: [
        'Thiago é fisioterapeuta esportivo especialista em natação e nadador Master.',
        'Essa vivência amplia sua compreensão sobre as exigências do esporte, a prevenção de lesões e os desafios da recuperação.',
      ] },
      { type: 'faq', items: [
        { q: 'Atendem atletas de quais modalidades?', a: pending, open: true },
        { q: 'Preciso estar lesionado para começar?', a: pending },
        { q: 'O Recovery pode ser feito antes de competições?', a: pending },
      ] },
    ],
    cta: { title: 'Treine e compita com mais segurança', text: 'Na avaliação, entendemos seu caso e definimos com você o melhor caminho.', button: 'Agende sua avaliação' },
  },
  {
    slug: 'viva-50',
    name: 'VIVA 50+',
    metaTitle: 'VIVA 50+: movimento, equilíbrio e autonomia | TMR Fisioterapia',
    metaDescription: 'Um programa para pessoas com 50 anos ou mais que desejam cuidar do corpo, manter-se ativas e preservar a autonomia ao longo dos anos.',
    label: 'VIVA 50+',
    title: 'Movimento, equilíbrio e autonomia',
    lead: 'Um programa para pessoas com 50 anos ou mais que desejam cuidar do corpo, manter-se ativas e preservar a autonomia ao longo dos anos.',
    photo: 'Foto: grupo VIVA 50+',
    primary: { label: 'Quero participar', href: routes.contato },
    activeRegions: [],
    sections: [
      { type: 'cards', label: 'A proposta', title: 'Mais do que praticar exercícios', items: [
        { title: 'Hábito do movimento', text: 'Desenvolver o hábito de se movimentar no dia a dia.' },
        { title: 'Consciência corporal', text: 'Aprender a cuidar do próprio corpo.' },
        { title: 'Pequenos grupos', text: 'Acompanhamento próximo e atenção a cada participante.' },
      ] },
      { type: 'info', label: 'Como participar', title: 'Informações do programa', items: [
        { title: 'Local', text: 'A confirmar com a clínica' },
        { title: 'Dias e horários', text: 'A confirmar com a clínica' },
        { title: 'Tamanho dos grupos', text: 'A confirmar com a clínica' },
      ] },
      { type: 'split', tone: 'white', photoSide: 'left', label: 'Quem conduz', title: 'Formação em gerontologia', photo: 'Foto: Thiago orientando o grupo', paragraphs: [
        'Thiago é mestre em Gerontologia pela UFSCar e orienta seu trabalho para pessoas que desejam preservar o movimento, a independência e a qualidade de vida ao longo dos anos.',
      ] },
    ],
    cta: { title: 'Venha conhecer o VIVA 50+', text: 'Na avaliação, entendemos seu caso e definimos com você o melhor caminho.', button: 'Quero participar' },
  },
  {
    slug: 'atendimento-online',
    name: 'Atendimento online',
    metaTitle: 'Atendimento online de fisioterapia | TMR Fisioterapia',
    metaDescription: 'Acompanhamento fisioterapêutico a distância, quando essa modalidade for adequada às necessidades do paciente.',
    label: 'Atendimento online',
    title: 'Orientação e acompanhamento a distância',
    lead: 'Acompanhamento fisioterapêutico a distância, quando essa modalidade for adequada às necessidades do paciente.',
    photo: 'Foto: atendimento por vídeo',
    primary: { label: 'Agende sua avaliação', href: routes.contato },
    activeRegions: ['Atendimento online'],
    sections: [
      { type: 'split', tone: 'white', photoSide: 'right', label: 'Para quem é', title: 'Quando o online é indicado', photo: 'Foto: Thiago atendendo online', paragraphs: [
        'A indicação depende de avaliação profissional e da possibilidade de realizar o acompanhamento com segurança nesse formato.',
        'Plataforma de atendimento: a confirmar com a clínica.',
      ] },
      { type: 'how' },
    ],
    cta: { title: 'Quer saber se o online é indicado para você?', text: 'Na avaliação, entendemos seu caso e definimos com você o melhor caminho.', button: 'Agende sua avaliação' },
  },
];

// "Como funciona" das páginas de tratamento (versão curta do texto da home)
export const howSteps = [
  { n: '01', title: 'Avaliação individualizada', text: 'Compreender seu histórico, suas dificuldades e o impacto da dor ou das limitações na sua rotina.' },
  { n: '02', title: 'Plano definido com você', text: 'A conduta mais adequada para o seu caso e para os seus objetivos.' },
  { n: '03', title: 'Acompanhamento próximo', text: 'Estratégias baseadas em evidências científicas, com você participando ativamente.' },
];

// Barra "Outra região" das páginas de tratamento
export const regionBar = [
  { name: 'Pescoço', href: routes.coluna },
  { name: 'Ombro', href: routes.esporte },
  { name: 'Lombar', href: routes.coluna },
  { name: 'Joelho', href: routes.esporte },
  { name: 'Tornozelo', href: routes.esporte },
  { name: 'Atendimento online', href: routes.online },
  { name: 'Não sei dizer', href: routes.contato },
];
