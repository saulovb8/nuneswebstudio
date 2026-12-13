/* =========================================================
   IDIOMA PT / EN — usado por index.html e como-funciona.html

   O HTML continua escrito em português (bom para SEO e para quem
   está sem JS). Ao escolher EN, cada trecho de texto da página é
   trocado pela tradução abaixo; ao voltar para PT, a troca é
   desfeita pelo mesmo dicionário, no sentido inverso.

   Como funciona: a chave é o texto em português exatamente como
   aparece em um "pedaço" de texto do HTML (espaços repetidos são
   ignorados). Títulos com <br> ou <span> têm um pedaço por linha
   ou destaque, por isso aparecem divididos aqui — isso mantém a
   animação linha a linha do js/cinematic.js funcionando nos dois
   idiomas. Ao editar um texto no HTML, atualize a chave aqui.

   A escolha fica salva no navegador (localStorage) e vale para as
   duas páginas. Os links do WhatsApp continuam com a mensagem em
   português, por serem enviados ao próprio estúdio.
========================================================= */

(function () {

  var PT_EN = {
    /* Título da aba e descrição */
    "NunesWebStudio | Landing Pages, Sites e Sistemas Web sob Medida": "NunesWebStudio | Landing Pages, Websites and Custom Web Systems",
    "NunesWebStudio desenvolve landing pages, sites corporativos, lojas virtuais e sistemas web personalizados, com design premium em preto e dourado, foco em clareza, performance e credibilidade digital.": "NunesWebStudio builds landing pages, corporate websites, online stores and custom web systems with premium black-and-gold design, focused on clarity, performance and digital credibility.",
    "Como Funciona | NunesWebStudio": "How It Works | NunesWebStudio",
    "Entenda o processo de desenvolvimento da NunesWebStudio: entendimento, estrutura e design, desenvolvimento e publicação do seu projeto.": "Learn about the NunesWebStudio development process: discovery, structure and design, development and launch of your project.",

    /* Menu e acessibilidade */
    "INÍCIO": "HOME",
    "SOBRE": "ABOUT",
    "SERVIÇOS": "SERVICES",
    "DIFERENCIAIS": "WHY US",
    "PLANOS": "PLANS",
    "PROJETOS": "PROJECTS",
    "DEPOIMENTOS": "TESTIMONIALS",
    "CONTATO": "CONTACT",
    "Navegação principal": "Main navigation",
    "Saulo Nunes, desenvolvedor web da NunesWebStudio": "Saulo Nunes, web developer at NunesWebStudio",

    /* Hero */
    "DESENVOLVIMENTO WEB PREMIUM": "PREMIUM WEB DEVELOPMENT",
    "Construo experiências digitais": "I build digital experiences",
    "com": "with",
    "design refinado": "refined design",
    "e": "and",
    "estratégia precisa": "precise strategy",
    "para elevar marcas e transmitir autoridade.": "to elevate brands and convey authority.",
    "Sua marca tem uma história. Uma experiência digital à altura do seu negócio.": "Your brand has a story. A digital experience that lives up to your business.",
    "Solicitar Orçamento": "Request a Quote",
    "Ver trabalhos": "See my work",

    /* Sobre mim */
    "SOBRE MIM": "ABOUT ME",
    "Desenvolvedor": "Premium",
    "Web": "web",
    "premium.": "developer.",
    "Feito sob medida": "Tailor-made",
    "PARA CADA NEGÓCIO": "FOR EVERY BUSINESS",
    "Sou Saulo Nunes, desenvolvedor web e fundador da NunesWebStudio. Transformo ideias e negócios em experiências digitais profissionais, criadas para transmitir confiança, valorizar a marca e gerar novas oportunidades.": "I'm Saulo Nunes, web developer and founder of NunesWebStudio. I turn ideas and businesses into professional digital experiences, designed to build trust, strengthen the brand and create new opportunities.",
    "Desenvolvo sites corporativos, landing pages, lojas virtuais e sistemas web personalizados para empresas que entendem que sua presença digital precisa fazer mais do que simplesmente existir — ela precisa representar o nível do negócio.": "I develop corporate websites, landing pages, online stores and custom web systems for companies that understand their digital presence must do more than simply exist — it has to reflect the level of the business.",
    "Cada projeto combina design premium, copy estratégica e desenvolvimento cuidadoso, criando uma experiência rápida, moderna e alinhada aos objetivos de cada empresa.": "Every project combines premium design, strategic copy and careful development, creating a fast, modern experience aligned with each company's goals.",
    "Responsivo": "Responsive",
    "SEO básico": "Basic SEO",

    /* Serviços */
    "O que": "What I",
    "entrego.": "deliver.",
    "Página única e direta, indicada para quem precisa lançar ou validar uma oferta, produto ou campanha rapidamente. Reúne copy estratégico e um caminho claro até o contato, sem distrair o visitante do objetivo.": "A single, focused page for anyone who needs to launch or validate an offer, product or campaign quickly. It combines strategic copy with a clear path to contact, without distracting visitors from the goal.",
    "COPY INCLUSO": "COPY INCLUDED",
    "Sites Corporativos": "Corporate Websites",
    "Site institucional para empresas, clínicas, escritórios e imobiliárias que precisam transmitir credibilidade online. Apresenta marca, serviços e canais de contato em uma estrutura organizada e fácil de navegar.": "An institutional website for companies, clinics, firms and real estate agencies that need to convey credibility online. It presents the brand, services and contact channels in an organized, easy-to-navigate structure.",
    "DESIGN EXCLUSIVO": "EXCLUSIVE DESIGN",
    "ESTRUTURA P/ SEO": "SEO-READY STRUCTURE",
    "RESPONSIVO": "RESPONSIVE",
    "Lojas Virtuais / E-commerce": "Online Stores / E-commerce",
    "Lojas Virtuais /": "Online Stores /",
    "Loja virtual para quem quer vender produtos diretamente pela internet, sem depender só de marketplaces. Pode incluir catálogo, carrinho, checkout e integração de pagamentos, conforme a necessidade do projeto.": "An online store for those who want to sell products directly on the internet, without relying only on marketplaces. It can include a catalog, cart, checkout and payment integration, according to the project's needs.",
    "CATÁLOGO": "CATALOG",
    "PAGAMENTOS": "PAYMENTS",
    "GESTÃO DE PEDIDOS": "ORDER MANAGEMENT",
    "Sistemas Web Personalizados": "Custom Web Systems",
    "Sistema sob medida para negócios com processos que um site comum não resolve. Pode envolver área administrativa, cadastros, dashboards, integrações com APIs e automações, conforme a real necessidade do negócio.": "A tailor-made system for businesses with processes a regular website can't handle. It can include an admin area, records, dashboards, API integrations and automations, according to the business's real needs.",
    "PAINEL ADMIN": "ADMIN PANEL",
    "INTEGRAÇÕES": "INTEGRATIONS",
    "SOB MEDIDA": "TAILOR-MADE",

    /* Processo (página principal) */
    "PROCESSO": "PROCESS",
    "Da ideia": "From idea",
    "ao site no ar.": "to live website.",
    "Cada etapa é conduzida com atenção aos detalhes. O prazo varia conforme a complexidade e o escopo do projeto.": "Every stage is handled with attention to detail. The timeline varies according to the project's complexity and scope.",
    "ETAPA 01": "STEP 01",
    "ETAPA 02": "STEP 02",
    "ETAPA 03": "STEP 03",
    "ETAPA 04": "STEP 04",
    "Entendimento": "Discovery",
    "Entendemos o negócio, os objetivos, o público e as necessidades do projeto.": "We understand the business, its goals, its audience and the project's needs.",
    "Estrutura + Design": "Structure + Design",
    "Organizamos as informações e desenvolvemos uma estrutura visual moderna, profissional e alinhada à marca.": "We organize the information and create a modern, professional visual structure aligned with the brand.",
    "Desenvolvimento": "Development",
    "Transformamos a estrutura em uma solução funcional, responsiva e otimizada para diferentes dispositivos.": "We turn the structure into a functional, responsive solution optimized for different devices.",
    "Publicação": "Launch",
    "Realizamos os ajustes finais e colocamos o projeto no ar.": "We make the final adjustments and put the project live.",

    /* Diferenciais / Como trabalho */
    "COMO TRABALHO": "HOW I WORK",
    "Profissionalismo": "Professionalism",
    "em cada etapa do projeto.": "at every stage of the project.",
    "Design personalizado": "Custom design",
    "Cada projeto é desenvolvido do zero, alinhado à identidade visual e aos objetivos do seu negócio — sem templates genéricos.": "Every project is built from scratch, aligned with your visual identity and business goals — no generic templates.",
    "Copy estratégico incluso": "Strategic copy included",
    "Textos escritos com foco em clareza, para comunicar sua oferta e facilitar o contato do visitante.": "Copy written with a focus on clarity, to communicate your offer and make it easy for visitors to get in touch.",
    "Boas práticas técnicas": "Technical best practices",
    "Estrutura preparada para performance, responsividade e SEO básico desde o primeiro dia de desenvolvimento.": "A structure ready for performance, responsiveness and basic SEO from the first day of development.",
    "Suporte após a entrega": "Post-launch support",
    "Acompanhamento após a publicação para garantir que tudo funcione corretamente.": "Follow-up after launch to make sure everything works properly.",

    /* Planos */
    "INVESTIMENTO": "INVESTMENT",
    "Escolha a solução": "Choose the right",
    "ideal para o seu negócio.": "solution for your business.",
    "Cada projeto é desenvolvido de forma personalizada para atender aos objetivos da sua empresa. Após entender suas necessidades, elaboro uma proposta completa com escopo, prazo e investimento, de forma transparente.": "Every project is tailored to your company's goals. After understanding your needs, I prepare a complete proposal with scope, timeline and investment, in a transparent way.",
    "Ideal para quem deseja apresentar uma oferta e gerar mais contatos.": "Ideal for presenting an offer and generating more leads.",
    "Design exclusivo": "Exclusive design",
    "Copy persuasiva": "Persuasive copy",
    "Estrutura preparada para SEO": "SEO-ready structure",
    "Integração com WhatsApp": "WhatsApp integration",
    "Design responsivo": "Responsive design",
    "Solicitar orçamento": "Request a quote",
    "SITE CORPORATIVO": "CORPORATE WEBSITE",
    "Desenvolvido para fortalecer a credibilidade e a presença digital da sua empresa.": "Built to strengthen your company's credibility and digital presence.",
    "Até 8 páginas": "Up to 8 pages",
    "Design premium": "Premium design",
    "Blog opcional": "Optional blog",
    "LOJA VIRTUAL": "ONLINE STORE",
    "Para empresas que querem vender produtos online de forma profissional.": "For companies that want to sell products online professionally.",
    "Catálogo de produtos": "Product catalog",
    "Carrinho e checkout": "Cart and checkout",
    "Integração de pagamentos": "Payment integration",
    "Gestão de pedidos": "Order management",
    "SISTEMAS WEB": "WEB SYSTEMS",
    "Sob Consulta": "On request",
    "Soluções personalizadas para empresas que precisam automatizar processos.": "Custom solutions for companies that need to automate processes.",
    "Painéis administrativos": "Admin panels",
    "Integrações com APIs": "API integrations",
    "Área do cliente": "Client area",
    "Automações conforme o projeto": "Automations as needed",
    "Escalabilidade": "Scalability",

    /* FAQ */
    "Perguntas": "Frequently asked",
    "frequentes.": "questions.",
    "Preciso ter domínio e hospedagem?": "Do I need a domain and hosting?",
    "Qual o prazo de entrega?": "What is the delivery time?",
    "O prazo varia conforme a complexidade e o escopo de cada projeto. Após o briefing inicial, apresento um prazo estimado antes de começarmos.": "The timeline depends on each project's complexity and scope. After the initial briefing, I share an estimated timeline before we start.",
    "Preciso escrever o texto da página?": "Do I need to write the page copy?",
    "Não. Além do design, eu também desenvolvo uma copy estratégica para ajudar sua empresa a comunicar melhor seus serviços.": "No. Besides the design, I also write strategic copy to help your company communicate its services better.",
    "Funciona para qualquer nicho?": "Does it work for any niche?",
    "Sim. Cada projeto é desenvolvido de forma personalizada para atender os objetivos do seu negócio, seja uma clínica, escritório de advocacia, imobiliária, loja virtual ou prestador de serviços.": "Yes. Every project is tailored to your business goals, whether it's a clinic, law firm, real estate agency, online store or service provider.",
    "Posso editar o site depois?": "Can I edit the website later?",
    "Sim. O site pode receber atualizações futuras, incluindo alterações de textos, imagens, serviços, páginas e demais informações necessárias para acompanhar a evolução da sua empresa.": "Yes. The website can receive future updates, including changes to text, images, services, pages and any other information needed to keep up with your company's growth.",
    "Tem garantia?": "Is there a guarantee?",
    "Sim. Após a entrega, ofereço suporte inicial para garantir que tudo esteja funcionando corretamente.": "Yes. After delivery, I offer initial support to make sure everything is working properly.",

    /* CTA final e rodapé */
    "ORÇAMENTO": "QUOTE",
    "Vamos construir": "Let's build",
    "sua presença digital.": "your digital presence.",
    "Conte um pouco sobre o seu projeto e receba uma proposta personalizada, com escopo, prazo e investimento definidos de forma transparente.": "Tell me a little about your project and receive a tailored proposal, with scope, timeline and investment clearly defined.",
    "Desenvolvimento de landing pages, sites corporativos, lojas virtuais e sistemas web personalizados, focados em clareza, credibilidade e presença digital.": "Development of landing pages, corporate websites, online stores and custom web systems, focused on clarity, credibility and digital presence.",
    "Navegação": "Navigation",
    "Início": "Home",
    "Sobre": "About",
    "Serviços": "Services",
    "Planos": "Plans",
    "Contato": "Contact",
    "© 2026 NunesWebStudio. Todos os direitos reservados.": "© 2026 NunesWebStudio. All rights reserved.",

    /* Página "Como funciona" */
    "PROCESSO DE DESENVOLVIMENTO": "DEVELOPMENT PROCESS",
    "Da ideia ao site no ar.": "From idea to live website.",
    "Cada projeto é desenvolvido pensando em gerar resultados para o seu negócio. Do planejamento até a entrega, você acompanha todas as etapas. O prazo varia conforme a complexidade e o escopo do projeto.": "Every project is built to deliver results for your business. From planning to delivery, you follow every stage. The timeline varies according to the project's complexity and scope.",
    "O que está incluso": "What's included",
    "Tudo que você precisa para ter presença digital profissional.": "Everything you need for a professional digital presence.",
    "Design Premium": "Premium Design",
    "Interface exclusiva, moderna e pensada para transmitir confiança.": "An exclusive, modern interface designed to build trust.",
    "Seu site funcionará perfeitamente em celular, tablet e computador.": "Your website will work perfectly on phones, tablets and computers.",
    "Alta Performance": "High Performance",
    "Carregamento rápido e experiência otimizada.": "Fast loading and an optimized experience.",
    "SEO Básico": "SEO Basics",
    "Estrutura preparada para aparecer nos mecanismos de busca.": "A structure ready to show up in search engines.",
    "Botões estratégicos para facilitar o contato.": "Strategically placed buttons to make contact easy.",
    "Suporte": "Support",
    "Auxílio após a entrega para garantir que tudo funcione.": "Help after delivery to make sure everything works.",
    "Vamos transformar sua ideia em realidade?": "Shall we turn your idea into reality?",
    "Solicite um orçamento sem compromisso e descubra como um site profissional pode gerar mais clientes para sua empresa.": "Request a no-obligation quote and discover how a professional website can bring more clients to your company.",

    /* BLOCO 22 — seções novas, CTAs e orçamento em etapas */
    "POR QUE TER UM SITE": "WHY HAVE A WEBSITE",
    "Seu negócio merece": "Your business deserves",
    "um endereço próprio.": "an address of its own.",
    "Antes de entrar em contato, a maioria das pessoas pesquisa. O seu site é o lugar onde essa pesquisa encontra uma resposta clara e profissional.": "Before getting in touch, most people do their research. Your website is where that research finds a clear, professional answer.",
    "Credibilidade": "Credibility",
    "Um site profissional mostra que existe um negócio sério por trás do nome e ajuda o visitante a confiar antes do primeiro contato.": "A professional website shows there is a serious business behind the name and helps visitors trust you before the first contact.",
    "Serviços organizados": "Organized services",
    "Tudo o que você oferece reunido em um só lugar, explicado com clareza, sem depender de publicações que se perdem nas redes sociais.": "Everything you offer in one place, clearly explained, without relying on posts that get lost on social media.",
    "Presença digital própria": "A digital presence of your own",
    "Um endereço que é seu, disponível a qualquer hora, que não depende do algoritmo de uma plataforma para ser encontrado.": "An address that is yours, available at any time, that doesn't depend on a platform's algorithm to be found.",
    "Contato facilitado": "Easy contact",
    "WhatsApp, e-mail e informações de atendimento sempre à mão, para o visitante falar com você em poucos cliques.": "WhatsApp, email and service information always at hand, so visitors can reach you in a few clicks.",
    "Seu negócio ainda não tem um site à altura?": "Doesn't your business have a website that lives up to it yet?",
    "Conversar no WhatsApp": "Chat on WhatsApp",
    "Ver o que está incluso em cada solução": "See what's included in each solution",
    "SEGMENTOS": "INDUSTRIES",
    "Para quem": "Who we",
    "desenvolvemos.": "build for.",
    "SAÚDE": "HEALTHCARE",
    "Médicos, clínicas e odontologia": "Doctors, clinics and dentistry",
    "Especialidades, informações de atendimento e um caminho simples para o paciente agendar.": "Specialties, service information and a simple way for patients to book.",
    "ADVOCACIA": "LAW",
    "Escritórios e advogados": "Law firms and lawyers",
    "Áreas de atuação apresentadas com a sobriedade que a profissão exige e um contato direto.": "Practice areas presented with the restraint the profession requires, plus a direct contact.",
    "EMPRESAS": "BUSINESSES",
    "Empresas e prestadores de serviço": "Companies and service providers",
    "Imobiliárias, escritórios e negócios locais que precisam apresentar serviços e transmitir credibilidade.": "Real estate agencies, offices and local businesses that need to present their services and convey credibility.",
    "LOJAS": "STORES",
    "Lojas e comércio": "Stores and retail",
    "Catálogo de produtos ou loja virtual para vender pela internet sem depender só de marketplaces.": "A product catalog or online store to sell on the internet without relying only on marketplaces.",
    "AUTÔNOMOS": "FREELANCERS",
    "Profissionais autônomos": "Independent professionals",
    "Consultores e especialistas que querem uma presença profissional própria, além das redes sociais.": "Consultants and specialists who want a professional presence of their own, beyond social media.",
    "Seu negócio está nessa lista?": "Is your business on this list?",
    "Me conte no WhatsApp": "Tell me on WhatsApp",
    "Projetos": "Projects",
    "desenvolvidos.": "delivered.",
    "Site da Odonto Prime exibido em um MacBook": "Odonto Prime website shown on a MacBook",
    "Site institucional para clínica odontológica, com apresentação dos tratamentos e agendamento direto pelo WhatsApp. Visual limpo que transmite confiança.": "An institutional website for a dental clinic, presenting its treatments with booking straight through WhatsApp. A clean look that builds trust.",
    "Site da Dra. Helena Duarte exibido em um MacBook": "Dr. Helena Duarte's website shown on a MacBook",
    "Dra. Helena Duarte": "Dr. Helena Duarte",
    "Site institucional para médica especialista em Saúde da Mulher. Design elegante e acolhedor, pensado para gerar confiança e facilitar o agendamento.": "An institutional website for a Women's Health physician. An elegant, welcoming design built to earn trust and make booking easy.",
    "Site institucional": "Institutional website",
    "Quer um projeto assim para o seu negócio?": "Want a project like this for your business?",
    "Primeiro contato": "First contact",
    "Você me chama no WhatsApp e conta o que precisa. Uma conversa simples, sem compromisso.": "You message me on WhatsApp and tell me what you need. A simple, no-obligation conversation.",
    "Entendimento e proposta": "Discovery and proposal",
    "Entendemos o negócio, os objetivos e o público. Em seguida, você recebe uma proposta com escopo, prazo e investimento.": "We understand the business, its goals and its audience. Then you receive a proposal with scope, timeline and investment.",
    "ETAPA 05": "STEP 05",
    "ETAPA 06": "STEP 06",
    "Revisão": "Review",
    "Você analisa o projeto e os ajustes combinados são feitos antes da publicação.": "You review the project and the agreed adjustments are made before launch.",
    "Colocamos o site no ar no seu domínio. As contas de domínio e hospedagem ficam no seu nome, e eu auxilio em toda a configuração.": "We put the website live on your domain. The domain and hosting accounts stay in your name, and I help with the entire setup.",
    "Pronto para dar o primeiro passo?": "Ready to take the first step?",
    "Começar pelo WhatsApp": "Start on WhatsApp",
    "Domínio e hospedagem ficam registrados no nome do cliente, como proprietário das contas. Eu auxilio na contratação, na configuração e na publicação.": "The domain and hosting are registered in the client's name, as the account owner. I help with purchasing, setup and launch.",
    "Não é preciso ter antes de começar. O domínio e a hospedagem ficam registrados no seu nome, como proprietário das contas, e eu auxilio na contratação, na configuração e na publicação do site.": "You don't need them before we start. The domain and hosting are registered in your name, as the account owner, and I help with purchasing, setup and launching the website.",
    "Como faço para começar?": "How do I get started?",
    "Pelo WhatsApp ou pelo formulário de orçamento logo abaixo. Você conta um pouco sobre o projeto e eu retorno com as próximas etapas.": "On WhatsApp or through the quote form just below. You tell me a little about the project and I get back to you with the next steps.",
    "Ficou alguma dúvida?": "Still have a question?",
    "Perguntar no WhatsApp": "Ask on WhatsApp",
    "Qual solução você procura?": "Which solution are you looking for?",
    "Site Corporativo": "Corporate Website",
    "Loja Virtual": "Online Store",
    "Sistema Web": "Web System",
    "Ainda não sei": "Not sure yet",
    "Qual é o seu segmento?": "What is your industry?",
    "Saúde": "Healthcare",
    "Advocacia": "Law",
    "Empresa ou prestador de serviço": "Company or service provider",
    "Loja ou comércio": "Store or retail",
    "Profissional autônomo": "Independent professional",
    "Outro": "Other",
    "Você já tem um domínio?": "Do you already have a domain?",
    "Sim, já tenho": "Yes, I do",
    "Ainda não": "Not yet",
    "Não sei": "I don't know",
    "Quer contar mais alguma coisa? (opcional)": "Anything else you'd like to share? (optional)",
    "Ex.: nome do negócio, prazo desejado, referências": "E.g. business name, desired timeline, references",
    "Voltar": "Back",
    "Próximo": "Next",
    "Enviar pelo WhatsApp": "Send via WhatsApp",
    "Todas as respostas são opcionais. A mensagem abre pronta no WhatsApp e você pode editá-la antes de enviar.": "All answers are optional. The message opens ready in WhatsApp and you can edit it before sending.",
    "Prefere conversar direto?": "Prefer to talk directly?",
    "Falar no WhatsApp": "Message on WhatsApp",

    /* BLOCO 23 — Meus resultados, clientes e depoimentos */
    "(Meus resultados)": "(My results)",
    "Começar meu projeto": "Start my project",
    "Negócios que já confiaram no meu trabalho": "Businesses that have trusted my work",
    "CLIENTES": "CLIENTS",
    "Depoimentos": "Testimonials",
    "projetos entregues": "projects delivered",
    "“Precisava de um site que transmitisse a seriedade do meu escritório e facilitasse o contato de novos clientes. A nuneswebstudio entendeu exatamente o que eu queria e entregou um site profissional, rápido e que já me trouxe novos atendimentos.”": "“I needed a website that conveyed the seriousness of my law firm and made it easier for new clients to reach me. nuneswebstudio understood exactly what I wanted and delivered a professional, fast website that has already brought me new clients.”",
    "Advogado especialista em Direito Trabalhista": "Lawyer specializing in Labor Law",
    "“Meu site ficou elegante, acolhedor e com a cara do meu consultório. As pacientes elogiam e agora conseguem agendar direto pelo WhatsApp. O processo foi simples e eu acompanhei cada etapa.”": "“My website turned out elegant, welcoming and true to my practice. My patients love it and can now book directly on WhatsApp. The process was simple and I followed every step.”",
    "Médica especialista em Saúde da Mulher": "Physician specializing in Women's Health",
    "“A nuneswebstudio é o braço de produção de sites da minha agência. Além de cuidarem dos projetos dos meus clientes, fizeram o meu próprio site. É uma parceria de confiança que facilita muito o meu dia a dia.”": "“nuneswebstudio is my agency's website production arm. Besides handling my clients' projects, they built my own website. It's a trusted partnership that makes my day-to-day much easier.”",
    "Gestora de Marketing": "Marketing Manager",
    "“Já fiz 5 landing pages com a nuneswebstudio para mais de um negócio meu. Toda vez que preciso de algo que funcione e passe credibilidade, recorro a eles. Entregam rápido e com qualidade absurda.”": "“I've made 5 landing pages with nuneswebstudio for more than one of my businesses. Whenever I need something that works and conveys credibility, I go to them. They deliver fast and with outstanding quality.”",
    "Empresário": "Entrepreneur",

    /* BLOCO 26 — menu sanduíche, fotos dos depoimentos e card NunesWebStudio */
    "Abrir menu": "Open menu",
    "Fechar menu": "Close menu",
    "Foto de Dr. Renato Souza": "Photo of Dr. Renato Souza",
    "Foto de Dra. Helena Duarte": "Photo of Dr. Helena Duarte",
    "Foto de Jennifer de Paula": "Photo of Jennifer de Paula",
    "Foto de André Carvalho": "Photo of André Carvalho",
    "Site da NunesWebStudio exibido em um MacBook e em um iPhone": "NunesWebStudio website shown on a MacBook and an iPhone",
    "Identidade visual do meu próprio studio. A marca pratica o que entrega: preto, dourado e precisão.": "The visual identity of my own studio. The brand practices what it delivers: black, gold and precision.",
    "Identidade visual": "Visual identity",

    /* BLOCO 31 — rodapé novo */
    "Rodapé": "Footer",
    "Vamos conversar": "Let's talk",
    "E-mail": "Email",
    "Política de privacidade": "Privacy policy",
    "Design e desenvolvimento por NunesWebStudio": "Design and development by NunesWebStudio",

    /* 13/12/2026 — menu e rodapé com as páginas de serviços e
       segmentos. O conteúdo dessas páginas ainda está só em PT. */
    "PORTFÓLIO": "PORTFOLIO",
    "COMO FUNCIONA": "HOW IT WORKS",
    "Portfólio": "Portfolio",
    "Como Funciona": "How It Works",
    "Como funciona": "How it works",
    "Criação de Sites": "Website Design",
    "Lojas Virtuais": "Online Stores",
    "Segmentos": "Industries",
    "Médicos e Clínicas": "Doctors and Clinics",
    "Advogados": "Lawyers",
    "Imobiliárias": "Real Estate"
  };

  /* Dicionário inverso (EN → PT), montado a partir do de cima. */
  var EN_PT = {};
  Object.keys(PT_EN).forEach(function (pt) {
    var en = PT_EN[pt];
    if (!Object.prototype.hasOwnProperty.call(EN_PT, en)) EN_PT[en] = pt;
  });

  var STORAGE_KEY = "nws-lang";
  var TRANSLATABLE_ATTRS = ["alt", "aria-label", "content", "placeholder"];
  var current = "pt";

  var normalize = function (text) {
    return text.replace(/\s+/g, " ").trim();
  };

  // Troca o texto mantendo os espaços/quebras de linha das pontas,
  // que separam palavras de elementos vizinhos (<span>, <br>).
  var swap = function (text, dict) {
    var key = normalize(text);
    if (!key || !Object.prototype.hasOwnProperty.call(dict, key)) return null;
    var lead = text.match(/^\s*/)[0];
    var trail = text.match(/\s*$/)[0];
    return lead + dict[key] + trail;
  };

  var translateDocument = function (dict) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentNode;
        if (!parent || /^(SCRIPT|STYLE)$/.test(parent.nodeName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var node;
    while ((node = walker.nextNode())) {
      var swapped = swap(node.nodeValue, dict);
      if (swapped !== null) node.nodeValue = swapped;
    }

    document.querySelectorAll("[alt], [aria-label], [placeholder], meta[name='description']").forEach(function (el) {
      TRANSLATABLE_ATTRS.forEach(function (attr) {
        var value = el.getAttribute(attr);
        if (value === null) return;
        var swappedAttr = swap(value, dict);
        if (swappedAttr !== null) el.setAttribute(attr, swappedAttr);
      });
    });

    var title = swap(document.title, dict);
    if (title !== null) document.title = title;
  };

  var updateSwitch = function (lang) {
    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  };

  var setLanguage = function (lang, announce) {
    if (lang !== "pt" && lang !== "en") return;

    if (lang !== current) {
      translateDocument(lang === "en" ? PT_EN : EN_PT);
      current = lang;
      document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    }

    updateSwitch(lang);

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* modo privado */ }

    if (announce) {
      document.dispatchEvent(new CustomEvent("nws:langchange", { detail: { lang: lang } }));
    }
  };

  document.querySelectorAll(".lang-switch [data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-lang"), true);
    });
  });

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* modo privado */ }

  // Roda antes de js/script.js e js/cinematic.js: a página já nasce no
  // idioma salvo, antes de os títulos serem divididos em linhas.
  setLanguage(saved === "en" ? "en" : "pt", false);

})();
