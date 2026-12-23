// Todo o texto do site mora aqui, em português e em inglês.
import type { asset } from '$app/paths';

type Asset = Parameters<typeof asset>[0];

/** Endereço público, usado nos links de compartilhamento. */
export const SITE = 'https://carloshendvpm.github.io/up_portfolio';
export const EMAIL = 'hencarlosdv@gmail.com';
export const GITHUB = 'https://github.com/carloshendvpm';
export const LINKEDIN = 'https://www.linkedin.com/in/carloshenriquedvpm/';

interface Shot { src: Asset; alt: string }
interface Project {
  title: string;
  body: string[];
  link?: { href: string; label: string };
  film?: { label: string; scenes: string[] };
}

export interface Content {
  lang: 'pt' | 'en';
  title: string;
  description: string;
  skip: string;
  other: { href: '/' | '/en'; label: string; hreflang: string };
  nav: { href: string; label: string }[];
  hero: { title: string; lead: string; cta: string };
  copy: { idle: string; done: string; failed: string };
  pins: { label: string; pick: string; items: { id: string; name: string; why: string }[] };
  play: string;
  pause: string;
  demo: string;
  pagaae: Project & { wide: Shot; phone: Shot };
  prontae: Project & { wide: Shot; pathTitle: string; path: (Shot & { t: string })[] };
  linkpilot: Project & { wide: Shot; pick: Shot; code: string; demo: string };
  listinha: Project & { alt: string };
  others: { title: string; items: { name: string; d: string; kind: string; href?: string; link?: string }[] };
  about: { title: string; body: string[]; photoAlt: string };
  research: { title: string; body: string; link: string; common: string; rare: string; alt: string };
  real: { title: string; when: string; body: string; facts: { n: string; d: string }[]; cv: string; cvHref: Asset };
  contact: { title: string; lead: string };
}

export const pt: Content = {
  lang: 'pt',
  title: 'Carlos Henrique, desenvolvedor de Recife',
  description: 'Carlos Henrique cria apps para problemas do dia a dia: Pagaae, Prontaê, Listinha, LinkPilot e outros. De Recife.',
  skip: 'Pular para o conteúdo',
  other: { href: '/en', label: 'English', hreflang: 'en' },
  nav: [
    { href: '#projetos', label: 'Projetos' },
    { href: '#sobre', label: 'Sobre mim' },
    { href: '#contato', label: 'Contato' }
  ],
  hero: {
    title: 'Quando algo me incomoda, vira app.',
    lead: 'Sou Carlos Henrique, desenvolvedor em Recife. Gosto de pegar um problema pequeno e bem real e levar até o fim: nome, tela, código e gente usando.',
    cta: 'Ver os projetos'
  },
  copy: { idle: 'Copiar e-mail', done: 'E-mail copiado', failed: EMAIL },
  pins: {
    label: 'Quadro de pinos em 3D que forma o símbolo de cada app.',
    pick: 'Escolha um app',
    items: [
      { id: 'pagaae', name: 'Pagaae', why: 'Porque cobrar amigo é chato.' },
      { id: 'prontae', name: 'Prontaê', why: 'Porque esperar sem saber é pior.' },
      { id: 'listinha', name: 'Listinha', why: 'Porque ninguém acerta presente no chute.' },
      { id: 'linkpilot', name: 'LinkPilot', why: 'Porque o link sempre abria no perfil errado.' },
      { id: 'gatos', name: 'Casa dos Gatos', why: 'Porque os gatos juram que ainda não comeram.' }
    ]
  },
  play: 'Assistir',
  pause: 'Pausar',
  demo: 'Telas reais do app, com pessoas e valores fictícios.',
  pagaae: {
    title: 'Cobra por você, sem climão',
    body: [
      'Aluguel, internet, streaming dividido: todo mês alguém esquece e outra pessoa precisa lembrar. O Pagaae guarda quem deve, soma multa e juros quando atrasa e manda o lembrete pelo WhatsApp.'
    ],
    film: {
      label: 'Animação do Pagaae: uma cobrança difícil de escrever, a lista de quem deve, o atraso somando, o lembrete no WhatsApp e o carimbo de pago.',
      scenes: ['Cobrar é chato', 'A marca', 'Quem deve', 'O atraso soma', 'O lembrete', 'Pago', 'Fim']
    },
    wide: { src: 'telas/pagaae-inicio.webp', alt: 'Início do Pagaae no computador: falta receber R$ 1.536,26 e a lista de quem está devendo.' },
    phone: { src: 'telas/pagaae-celular.webp', alt: 'A mesma tela no celular, com os botões Cobrar e Recebi.' }
  },
  prontae: {
    title: 'Do pedido ao balcão, sem ninguém perguntar',
    body: [
      'O cliente pede por um link, sem baixar nada. O pedido cai no painel da cozinha e o celular avisa quando está pronto. O restaurante não paga comissão por pedido.',
      'Nasceu como o cardápio de uma casa de galeto na brasa e virou uma plataforma para vários restaurantes, com caixa, cupons, campanhas e um assistente no WhatsApp.'
    ],
    link: { href: 'https://pedeemchico.vercel.app', label: 'Ver o primeiro restaurante no ar' },
    film: {
      label: 'Animação do Prontaê: clientes perguntando se está pronto, o pedido feito pelo celular, a cozinha aceitando, o tempo passando e o aviso de pronto.',
      scenes: ['Esperar é chato', 'A marca', 'O pedido', 'A cozinha aceita', 'O preparo', 'Tá pronto', 'Fim']
    },
    wide: { src: 'telas/prontae-painel.webp', alt: 'Painel da cozinha do Prontaê com seis pedidos entre pendentes, em preparo e prontos.' },
    pathTitle: 'O pedido 149, do cardápio ao balcão',
    path: [
      { t: 'Escolhe', src: 'telas/prontae-menu.webp', alt: 'Cardápio da Cozinha da Praça no celular, com baião de dois e carne de sol.' },
      { t: 'Pede', src: 'telas/prontae-checkout.webp', alt: 'Finalizar pedido: retirada agora, nome, WhatsApp e pagamento por Pix.' },
      { t: 'Acompanha', src: 'telas/prontae-preparo.webp', alt: 'Pedido em preparo, com previsão de retirada.' },
      { t: 'Busca', src: 'telas/prontae-pronto.webp', alt: 'Seu pedido está pronto! Pode retirar no balcão.' }
    ]
  },
  linkpilot: {
    title: 'O link certo, no perfil certo',
    body: [
      'Quem usa o Chrome com um perfil de trabalho e outro pessoal conhece a cena: clica num link e ele abre na conta errada. O LinkPilot recebe o link antes, segue as suas regras e abre no perfil certo. Na dúvida, pergunta.',
      'É um app nativo para Mac, de código aberto. Não pede conta e não guarda histórico.'
    ],
    link: { href: 'https://carloshendvpm.github.io/LinkPilot/pt', label: 'Conhecer o LinkPilot' },
    code: 'Ver o código',
    demo: 'Telas reais do app, com perfis e regras fictícios.',
    film: {
      label: 'Animação do LinkPilot: um link de trabalho abre no perfil pessoal, os links passam a se dividir entre dois perfis, a regra é aplicada e, na dúvida, o app pergunta onde abrir.',
      scenes: ['O perfil errado', 'A marca', 'Cada link em um perfil', 'As regras', 'A pergunta', 'Só no seu Mac', 'Fim']
    },
    wide: { src: 'telas/linkpilot-regras-pt.webp', alt: 'Janela do LinkPilot com cinco regras: GitHub da empresa e Figma abrem em Trabalho, GitHub pessoal e YouTube em Pessoal, Google Docs pergunta.' },
    pick: { src: 'telas/linkpilot-escolha-pt.webp', alt: 'Janela que pergunta onde abrir um link do Google Docs: Estudos, Pessoal ou Trabalho.' }
  },
  listinha: {
    title: 'O presente certo começa com uma listinha',
    body: [
      'Cada pessoa do grupo conta o que quer ganhar, com foto e link da loja. Na hora do amigo secreto, o app sorteia e ninguém vê o resultado dos outros, nem quem criou o grupo.',
      'Para entrar basta o nome. Sem e-mail e sem senha.'
    ],
    link: { href: 'https://listinha-eosin.vercel.app', label: 'Abrir a Listinha' },
    alt: 'Vídeo que mostra como a Listinha funciona: entrar com o nome, criar um grupo e montar a lista.'
  },
  others: {
    title: 'E mais alguns',
    items: [
      { name: 'Balança', d: 'Substitui o app oficial das balanças OKOK, funciona offline e não manda seu peso para a nuvem.', kind: 'iPhone', href: `${GITHUB}/balanca`, link: 'Código' },
      { name: 'Viajeiros', d: 'Roteiro, convites e divisão de gastos de uma viagem em grupo.', kind: 'iPhone' },
      { name: 'Casa dos Gatos', d: 'Responde à pergunta de todo dia: alguém já cuidou dos gatos?', kind: 'Web' },
      { name: 'Agente de viagem', d: 'Um agente de IA que descobre sozinho qual das seis ferramentas usar.', kind: 'Rails', href: `${GITHUB}/desafio-mcp-rails`, link: 'Código' }
    ]
  },
  about: {
    title: 'Prazer, Carlos',
    body: [
      'Sou de Recife e comecei a programar no curso técnico. O que me prendeu foi perceber que dava para inventar uma ferramenta em vez de esperar que alguém a fizesse.',
      'Meus projetos saem da vida comum: conta para dividir, viagem para combinar, gato para alimentar, presente para acertar. Eu cuido de tudo, do banco de dados à animação de abertura, porque a graça está em ver a coisa inteira ficar de pé.',
      'Sou curioso, gosto de medir antes de opinar e digo quando não sei. Falo português, inglês e um alemão que ainda pede paciência.'
    ],
    photoAlt: 'Carlos Henrique de suéter escuro e braços cruzados, sorrindo de lado.'
  },
  research: {
    title: 'O raro também me interessa',
    body: 'No mestrado, no CIn-UFPE, estudo como prever o que quase nunca acontece: o pico, a falha, o surto. Os modelos aprendem com o comum e erram justamente ali.',
    link: 'Código dos experimentos',
    common: 'Valores comuns',
    rare: 'Valores raros',
    alt: 'Ilustração de uma distribuição: muitos valores comuns à esquerda e poucos valores raros, destacados, à direita.'
  },
  real: {
    title: 'Real Seguro Viagem',
    when: 'De estagiário a full-stack sênior, de outubro de 2022 a dezembro de 2026',
    body: 'Quatro anos cuidando do sistema inteiro, entre um monólito Rails e oito sites em SvelteKit. Foi onde aprendi a mexer em produto grande sem quebrar o que já funcionava.',
    facts: [
      { n: '661 para 6', d: 'consultas na rota de menor preço, sem mudar nenhum preço' },
      { n: '95', d: 'componentes no design system que criei para os oito sites' },
      { n: '13', d: 'repositórios com limites claros para agentes de IA' }
    ],
    cv: 'Baixar currículo (PDF)',
    cvHref: 'cv/carlos-henrique-pt.pdf'
  },
  contact: {
    title: 'Vamos conversar?',
    lead: 'Se você tem um problema que incomoda, um time para montar ou só quer trocar ideia, me escreve.'
  }
};

export const en: Content = {
  lang: 'en',
  title: 'Carlos Henrique, developer from Recife, Brazil',
  description: 'Carlos Henrique builds apps for everyday problems: Pagaae, Prontaê, Listinha, LinkPilot and more. From Recife, Brazil.',
  skip: 'Skip to content',
  other: { href: '/', label: 'Português', hreflang: 'pt-BR' },
  nav: [
    { href: '#projetos', label: 'Projects' },
    { href: '#sobre', label: 'About me' },
    { href: '#contato', label: 'Contact' }
  ],
  hero: {
    title: 'When something bugs me, it becomes an app.',
    lead: 'I’m Carlos Henrique, a developer in Recife, Brazil. I like taking a small, very real problem all the way: name, screens, code and people using it.',
    cta: 'See the projects'
  },
  copy: { idle: 'Copy email', done: 'Email copied', failed: EMAIL },
  pins: {
    label: '3D pin board that forms the symbol of each app.',
    pick: 'Pick an app',
    items: [
      { id: 'pagaae', name: 'Pagaae', why: 'Because asking friends for money is awkward.' },
      { id: 'prontae', name: 'Prontaê', why: 'Because waiting without knowing is worse.' },
      { id: 'listinha', name: 'Listinha', why: 'Because nobody guesses the right gift.' },
      { id: 'linkpilot', name: 'LinkPilot', why: 'Because links kept opening in the wrong profile.' },
      { id: 'gatos', name: 'Casa dos Gatos', why: 'Because the cats swear they haven’t eaten yet.' }
    ]
  },
  play: 'Watch',
  pause: 'Pause',
  demo: 'Real screens from the app, with fictional people and amounts. The interface is in Portuguese.',
  pagaae: {
    title: 'It does the asking for you',
    body: [
      'Rent, internet, shared streaming: every month someone forgets and someone else has to bring it up. Pagaae tracks who owes what, adds late fees and interest, and sends the reminder over WhatsApp. The name is Brazilian slang for “pay up”.'
    ],
    film: {
      label: 'Pagaae animation: a payment request that is hard to write, the list of who owes, the late fee adding up, the WhatsApp reminder and the paid stamp.',
      scenes: ['Asking is awkward', 'The brand', 'Who owes', 'Late fees add up', 'The reminder', 'Paid', 'End']
    },
    wide: { src: 'telas/pagaae-inicio.webp', alt: 'Pagaae home on desktop: R$ 1,536.26 left to receive and the list of who owes.' },
    phone: { src: 'telas/pagaae-celular.webp', alt: 'The same screen on a phone, with buttons to send a reminder or mark as received.' }
  },
  prontae: {
    title: 'From order to counter, and nobody has to ask',
    body: [
      'Customers order from a link, with nothing to install. The order lands on the kitchen’s dashboard and their phone tells them when it’s ready. The restaurant pays no commission per order.',
      'It started as the menu for a charcoal-grilled chicken place and grew into a platform for many restaurants, with a till, coupons, campaigns and a WhatsApp assistant. The name means “it’s ready!”'
    ],
    link: { href: 'https://pedeemchico.vercel.app', label: 'See the first restaurant live' },
    film: {
      label: 'Prontaê animation: customers asking if it’s ready, the order placed on a phone, the kitchen accepting it, time passing and the ready alert.',
      scenes: ['Waiting is no fun', 'The brand', 'The order', 'The kitchen accepts', 'Cooking', 'It’s ready', 'End']
    },
    wide: { src: 'telas/prontae-painel.webp', alt: 'Prontaê kitchen dashboard with six orders: pending, in progress and ready.' },
    pathTitle: 'Order 149, from menu to counter',
    path: [
      { t: 'Choose', src: 'telas/prontae-menu.webp', alt: 'Menu of a fictional restaurant on a phone, with dishes from northeastern Brazil.' },
      { t: 'Order', src: 'telas/prontae-checkout.webp', alt: 'Checkout: pick up now, name, WhatsApp and Pix payment.' },
      { t: 'Follow', src: 'telas/prontae-preparo.webp', alt: 'Order being prepared, with an estimated pickup time.' },
      { t: 'Pick up', src: 'telas/prontae-pronto.webp', alt: 'Your order is ready! Pick it up at the counter.' }
    ]
  },
  linkpilot: {
    title: 'The right link, in the right profile',
    body: [
      'If you use Chrome with one profile for work and another for yourself, you know the scene: you click a link and it opens in the wrong account. LinkPilot gets the link first, follows your rules and opens it in the right profile. When in doubt, it asks.',
      'It’s a native, open-source Mac app. No account, and it keeps no history.'
    ],
    link: { href: 'https://carloshendvpm.github.io/LinkPilot/', label: 'Visit the LinkPilot site' },
    code: 'See the code',
    demo: 'Real screens from the app, with fictional profiles and rules.',
    film: {
      label: 'LinkPilot animation: a work link opens in the personal profile, then links split between two profiles, a rule is applied and, when in doubt, the app asks where to open.',
      scenes: ['The wrong profile', 'The brand', 'A profile for each link', 'The rules', 'The question', 'Only on your Mac', 'End']
    },
    wide: { src: 'telas/linkpilot-regras-en.webp', alt: 'LinkPilot window with five rules: company GitHub and Figma open in Work, personal GitHub and YouTube in Personal, Google Docs asks.' },
    pick: { src: 'telas/linkpilot-escolha-en.webp', alt: 'Window asking where to open a Google Docs link: Personal, Studies or Work.' }
  },
  listinha: {
    title: 'The right gift starts with a little list',
    body: [
      'Everyone in the group says what they’d like, with a photo and a store link. For Secret Santa, the app draws the names and nobody sees anyone else’s result, not even whoever created the group.',
      'All you need to join is your name. No email, no password.'
    ],
    link: { href: 'https://listinha-eosin.vercel.app', label: 'Open Listinha' },
    alt: 'Video showing how Listinha works: enter your name, create a group and build your list.'
  },
  others: {
    title: 'And a few more',
    items: [
      { name: 'Balança', d: 'Replaces the official app for OKOK smart scales, works offline and keeps your weight off the cloud.', kind: 'iPhone', href: `${GITHUB}/balanca`, link: 'Code' },
      { name: 'Viajeiros', d: 'Itinerary, invites and shared expenses for a group trip.', kind: 'iPhone' },
      { name: 'Casa dos Gatos', d: 'Answers the daily question: has anyone looked after the cats yet?', kind: 'Web' },
      { name: 'Travel agent', d: 'An AI agent that works out on its own which of six tools to use.', kind: 'Rails', href: `${GITHUB}/desafio-mcp-rails`, link: 'Code' }
    ]
  },
  about: {
    title: 'Hi, I’m Carlos',
    body: [
      'I’m from Recife and started coding in technical school. What hooked me was realizing I could invent a tool instead of waiting for someone else to make it.',
      'My projects come from ordinary life: a bill to split, a trip to plan, cats to feed, a gift to get right. I handle all of it, from the database to the opening animation, because the fun is in seeing the whole thing stand up.',
      'I’m curious, I like to measure before I have an opinion, and I say so when I don’t know. I speak Portuguese, English and a German that still asks for patience.'
    ],
    photoAlt: 'Carlos Henrique in a dark sweater, arms crossed, smiling to the side.'
  },
  research: {
    title: 'I’m drawn to the rare, too',
    body: 'In my master’s at CIn-UFPE I study how to predict what almost never happens: the peak, the failure, the outbreak. Models learn from the common and miss exactly there.',
    link: 'Code for the experiments',
    common: 'Common values',
    rare: 'Rare values',
    alt: 'Illustration of a distribution: many common values on the left and a few highlighted rare values on the right.'
  },
  real: {
    title: 'Real Seguro Viagem',
    when: 'From intern to senior full-stack, October 2022 to December 2026',
    body: 'Four years looking after the whole system at a Brazilian travel insurance broker, across a Rails monolith and eight SvelteKit sites. It’s where I learned to change a big product without breaking what already worked.',
    facts: [
      { n: '661 to 6', d: 'queries in the lowest-price endpoint, without changing a single price' },
      { n: '95', d: 'components in the design system I created for the eight sites' },
      { n: '13', d: 'repositories with clear limits for AI agents' }
    ],
    cv: 'Download résumé (PDF)',
    cvHref: 'cv/carlos-henrique-en.pdf'
  },
  contact: {
    title: 'Shall we talk?',
    lead: 'If you have a problem that bugs you, a team to build or just want to swap ideas, write to me.'
  }
};
