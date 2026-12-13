/* Posição de LAYOUT de um elemento na página (soma de offsetTop):
   não é afetada por transform/translateZ das seções, ao contrário
   de getBoundingClientRect. Usada pelo menu e pelo empilhamento. */
const layoutTop = (el) => {
  let y = 0;
  while (el) {
    y += el.offsetTop;
    el = el.offsetParent;
  }
  return y;
};

/* Indicador "+/−" de uma pergunta: é sempre o <span> filho DIRETO
   do botão. */
const getToggleIndicator = button => button.querySelector(":scope > span[aria-hidden]");

const setToggleState = (button, isOpen) => {
  button.setAttribute("aria-expanded", isOpen ? "true" : "false");
  const indicator = getToggleIndicator(button);
  if (indicator) indicator.textContent = isOpen ? "−" : "+";
};

/* ACORDEÃO — FAQ (cada item abre/fecha de forma independente) */
document.querySelectorAll(".faq-question").forEach(button => {

  button.addEventListener("click", () => {

    const item = button.parentElement;
    const isActive = item.classList.toggle("active");

    setToggleState(button, isActive);

  });

});

/* REVEAL AO ROLAR A PÁGINA (revisto em 06/12/2026, BLOCO 25)
   - A seção em si nunca fica escondida (CSS, BLOCO 25.1): só os
     elementos de dentro animam quando ela ganha "active".
   - Entrada: assim que a borda da seção (ou do card com .reveal)
     passa da faixa de 8% no pé da tela. Antes era preciso ter 15% da
     seção ou 1/4 da tela visível — numa seção de 2.000px isso
     significava 300–780px já na tela antes de qualquer coisa aparecer.
   - Saída: só quando o elemento some de vez da tela (outro observer,
     sem a margem), para a animação se repetir ao voltar sem apagar
     nada que ainda esteja à vista.
   - Rolagem rápida: o observer sempre informa o estado atual, então
     nada fica preso invisível na tela.
   - prefers-reduced-motion ou navegador sem IntersectionObserver:
     tudo já começa visível. */
const reveals = document.querySelectorAll(".reveal");
const revealReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reveals.length && "IntersectionObserver" in window && !revealReducedMotion) {

  const enterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("active");
    });
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });

  const exitObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) entry.target.classList.remove("active");
    });
  }, { threshold: 0 });

  reveals.forEach(element => {
    enterObserver.observe(element);
    exitObserver.observe(element);
  });

} else {
  // Sem IntersectionObserver ou com movimento reduzido: nada fica escondido.
  reveals.forEach(element => element.classList.add("active"));
}

/* MICROINTERAÇÃO PREMIUM — leve resposta dos cards à posição
   do mouse. Só roda em dispositivos com mouse fino e quando
   o usuário não pediu menos movimento; em touch/mobile ou
   com prefers-reduced-motion o efeito simplesmente não é
   ativado e os cards seguem no visual estático normal. */
const canHoverPrecisely = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* O tilt 3D dos cards (com luz, profundidade interna e resposta
   a clique) e o parallax 3D do Hero por mouse agora vivem em
   js/cinematic.js (BLOCO 9), com GSAP — substituem o que estava
   aqui antes, com o mesmo espírito (rotate/translate independentes
   de transform, mesmas guardas de dispositivo/reduced-motion). */

/* Hero — heroSection também é usado pelo js/cinematic.js. */
const heroSection = document.querySelector(".hero");

/* BLOCO 27 — Primeira tela completa: o CSS (27.2) faz o Hero ocupar
   a altura da tela menos o que vem antes dele (cabeçalho + caixa
   "DESENVOLVIMENTO WEB PREMIUM"). Essa medida muda com a largura e
   com o idioma (o selo pode quebrar linha), então é lida aqui e
   guardada em --hero-top. Roda também com prefers-reduced-motion
   (é layout, não animação). */
if (heroSection) {
  // O Hero é sticky (BLOCO 28): o offsetTop dele acompanha a rolagem,
  // então a posição é lida no bloco que o contém (.stack-intro), que
  // começa no mesmo ponto.
  const heroBlock = heroSection.parentElement || heroSection;
  const updateHeroTop = () => {
    document.documentElement.style.setProperty("--hero-top", layoutTop(heroBlock) + "px");
  };
  window.addEventListener("resize", updateHeroTop);
  window.addEventListener("load", updateHeroTop);
  document.addEventListener("nws:langchange", updateHeroTop);
  updateHeroTop();
}

/* BLOCO 28 — Empilhamento Hero → "Sobre mim" (o CSS está no
   style.css, BLOCO 28). O Hero é sticky e "Sobre mim" sobe por cima.
   - --hero-stick: top do sticky. 0 quando o Hero cabe na tela; se
     ele for mais alto que a tela (celular deitado), fica negativo,
     para o Hero rolar até o fim do conteúdo antes de parar. Roda
     também com movimento reduzido (é layout).
   - --hero-cover: 0 → 1 conforme "Sobre mim" cobre a parte visível
     do Hero (o CSS escurece até .6 e diminui até .96). Depois que o
     Hero some de vez, volta a 0 (estado normal). Só com
     prefers-reduced-motion: no-preference. */
const coverSection = heroSection && heroSection.parentElement.querySelector(":scope > .about");

if (heroSection && coverSection) {
  const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const rootStyle = document.documentElement.style;
  let coverTicking = false;
  let lastStick = null;
  let lastCover = null;

  const updateStack = () => {
    coverTicking = false;
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    const heroH = heroSection.offsetHeight;

    const stick = Math.min(0, Math.round(viewportH - heroH));
    if (stick !== lastStick) {
      lastStick = stick;
      rootStyle.setProperty("--hero-stick", stick + "px");
    }

    let cover = 0;
    if (motionQuery.matches) {
      // Parte do Hero visível quando ele está preso: do topo da tela
      // (ou do --hero-stick) até a borda de baixo dele.
      const heroBottom = Math.min(heroH, viewportH);
      const aboutTop = layoutTop(coverSection) - window.scrollY;
      // Mantém 1 até a 2ª seção passar um pouco do topo (cantos
      // arredondados), depois volta ao normal.
      if (aboutTop > -40) {
        cover = Math.min(Math.max((heroBottom - aboutTop) / heroBottom, 0), 1);
      }
    }
    const rounded = Math.round(cover * 1000) / 1000;
    if (rounded !== lastCover) {
      lastCover = rounded;
      if (rounded === 0) rootStyle.removeProperty("--hero-cover");
      else rootStyle.setProperty("--hero-cover", rounded.toFixed(3));
    }
  };

  const requestStack = () => {
    if (!coverTicking) {
      coverTicking = true;
      requestAnimationFrame(updateStack);
    }
  };

  window.addEventListener("scroll", requestStack, { passive: true });
  window.addEventListener("resize", requestStack);
  window.addEventListener("load", requestStack);
  document.addEventListener("nws:langchange", requestStack);
  if (motionQuery.addEventListener) motionQuery.addEventListener("change", requestStack);
  else if (motionQuery.addListener) motionQuery.addListener(requestStack);
  if ("ResizeObserver" in window) new ResizeObserver(requestStack).observe(heroSection);
  updateStack();
}

/* BLOCO 6 — linha de progresso do Processo, "desenhada"
   conforme o usuário rola a seção. Mesmo padrão passivo +
   rAF-throttle do parallax do Hero acima; desativado por
   completo com prefers-reduced-motion (a versão estática
   correspondente fica só no CSS). */
const processTimeline = document.querySelector(".process-timeline");

if (processTimeline && !prefersReducedMotion) {

  let processTicking = false;

  const updateProcessProgress = () => {
    const rect = processTimeline.getBoundingClientRect();
    const viewportH = window.innerHeight || document.documentElement.clientHeight;

    const progress = Math.min(Math.max((viewportH - rect.top) / (rect.height + viewportH), 0), 1);

    processTimeline.style.setProperty("--process-progress", (progress * 100).toFixed(1));
    processTicking = false;
  };

  window.addEventListener("scroll", () => {
    if (!processTicking) {
      requestAnimationFrame(updateProcessProgress);
      processTicking = true;
    }
  }, { passive: true });

  updateProcessProgress();

}

/* NAVEGAÇÃO — estado "premium" do header ao rolar (vidro dourado
   sutil, ver .header.is-scrolled em style.css). Mesmo padrão
   passivo + rAF-throttle usado acima. */
const header = document.querySelector(".header");

if (header) {

  let headerTicking = false;

  const updateHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
    headerTicking = false;
  };

  window.addEventListener("scroll", () => {
    if (!headerTicking) {
      requestAnimationFrame(updateHeaderState);
      headerTicking = true;
    }
  }, { passive: true });

  updateHeaderState();

}

/* NAVEGAÇÃO — indicador dourado do item ativo, acompanhando a
   seção visível durante o scroll (para cima ou para baixo). O
   clique continua sendo um link comum (#id): o scroll suave até
   a seção vem do "scroll-behavior: smooth" em style.css.

   Por que não IntersectionObserver aqui: as seções têm
   translateZ/scale enquanto não estão "active" (perspective no
   body), então a caixa VISUAL que o observer mede fica deslocada
   da posição real — era isso que acendia "Diferenciais" ainda em
   "Serviços". Aqui a decisão usa a posição de LAYOUT (offsetTop,
   imune a transform) comparada a uma linha de leitura logo abaixo
   do cabeçalho fixo. Cada item vale do início da sua seção até o
   início da próxima seção do menu (ex.: "Projetos" cobre também
   Depoimentos e Processo, que ficam entre Projetos e Planos); depois do fim
   de "Planos" nenhum item fica aceso. O painel do menu sanduíche
   (#mobile-menu) acende o mesmo item. */
const navLinks = Array.from(document.querySelectorAll(".nav a[href^='#']"));
const mobileMenuLinks = Array.from(document.querySelectorAll(".mobile-menu-nav a[href^='#']"));

if (navLinks.length) {

  const navItems = navLinks
    .map(link => ({ link, section: document.getElementById(link.getAttribute("href").slice(1)) }))
    .filter(item => item.section);

  let navTicking = false;
  let lastActiveLink = null;

  const updateActiveLink = () => {
    navTicking = false;

    const headerH = header ? header.offsetHeight : 0;
    const readingLine = window.scrollY + headerH + window.innerHeight * 0.25;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    let active = null;

    navItems.forEach((item, index) => {
      const start = index === 0 ? 0 : layoutTop(item.section);
      const isLast = index === navItems.length - 1;
      const end = isLast
        ? layoutTop(item.section) + item.section.offsetHeight
        : layoutTop(navItems[index + 1].section);

      if (readingLine >= start && readingLine < end) active = item.link;
    });

    // Página rolada até o fim: a última seção do menu pode ser curta
    // demais para alcançar a linha de leitura.
    if (atBottom && !active) {
      const last = navItems[navItems.length - 1];
      if (last && layoutTop(last.section) + last.section.offsetHeight > window.scrollY) active = last.link;
    }

    // Na faixa do celular, o item ativo desliza para dentro da tela
    // (só a faixa rola, na horizontal; a página não se move).
    const strip = active && active.parentElement;
    if (active && active !== lastActiveLink && strip && strip.scrollWidth > strip.clientWidth + 2) {
      const offset = active.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft;
      strip.scrollTo({ left: offset - (strip.clientWidth - active.offsetWidth) / 2, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
    lastActiveLink = active;

    navLinks.forEach(link => {
      const isActive = link === active;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });

    const activeHref = active ? active.getAttribute("href") : null;
    mobileMenuLinks.forEach(link => {
      const isActive = link.getAttribute("href") === activeHref;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const requestNavUpdate = () => {
    if (!navTicking) {
      navTicking = true;
      requestAnimationFrame(updateActiveLink);
    }
  };

  window.addEventListener("scroll", requestNavUpdate, { passive: true });
  window.addEventListener("resize", requestNavUpdate);
  window.addEventListener("load", requestNavUpdate);

  updateActiveLink();

}

/* ROLAGEM ATÉ ÂNCORAS (#servicos, #planos...) — o navegador mede
   a seção de destino pela caixa VISUAL, e enquanto ela ainda não
   entrou na tela está deslocada pela animação de entrada
   (translateY/translateZ): a página parava centenas de pixels fora
   do lugar. Aqui o destino é calculado pela posição de layout,
   descontando o scroll-margin-top (altura do cabeçalho fixo). */
/* Rolagem até a seção (revista em 06/12/2026, BLOCO 25): a rolagem
   suave nativa levava ~1,5 s em qualquer distância (Início → Contato
   são 16–21 mil px) e ainda precisava de uma correção no fim, porque
   o cabeçalho encolhe 16 px ao sair do topo. Agora a animação é
   própria, de 0,35 a 0,75 s conforme a distância, e o destino é
   relido a cada quadro: se o cabeçalho encolher no caminho, a conta
   já acompanha e a seção para no lugar certo, sem ajuste depois.
   Rodinha do mouse, toque ou tecla cancelam a animação na hora. */
let anchorScrollFrame = 0;

const cancelAnchorScroll = () => {
  if (!anchorScrollFrame) return;
  cancelAnimationFrame(anchorScrollFrame);
  anchorScrollFrame = 0;
  document.documentElement.style.scrollBehavior = "";
};

["wheel", "touchstart", "keydown"].forEach(type => {
  window.addEventListener(type, cancelAnchorScroll, { passive: true });
});

const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const scrollToSection = (target, behavior) => {
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  // O Hero é sticky: o offsetTop dele acompanha a rolagem, então a
  // posição de referência é a do bloco que o contém.
  const anchor = getComputedStyle(target).position === "sticky" ? target.parentElement : target;
  const destination = () => Math.max(0, layoutTop(anchor) - margin);
  const jumpTo = (y) => window.scrollTo({ top: y, behavior: "instant" });

  cancelAnchorScroll();
  // Sem isto, o "scroll-behavior: smooth" do CSS deixaria cada passo
  // suave de novo (navegadores sem o valor "instant").
  document.documentElement.style.scrollBehavior = "auto";

  if (behavior !== "smooth") {
    jumpTo(destination());
    // O cabeçalho encolhe logo depois do salto (a classe muda no
    // quadro seguinte e a altura tem transição de 0,3 s): confere logo
    // depois e de novo quando a transição termina.
    const recheck = () => {
      if (Math.abs(window.scrollY - destination()) > 1) jumpTo(destination());
    };
    requestAnimationFrame(() => requestAnimationFrame(recheck));
    setTimeout(() => {
      recheck();
      document.documentElement.style.scrollBehavior = "";
    }, 400);
    return;
  }

  const startY = window.scrollY;
  const duration = Math.min(750, 350 + Math.abs(destination() - startY) * 0.04);
  const startedAt = performance.now();

  const step = (now) => {
    const t = Math.min((now - startedAt) / duration, 1);
    jumpTo(startY + (destination() - startY) * easeInOutCubic(t));
    if (t < 1) {
      anchorScrollFrame = requestAnimationFrame(step);
    } else {
      anchorScrollFrame = requestAnimationFrame(() => {
        if (Math.abs(window.scrollY - destination()) > 1) jumpTo(destination());
        anchorScrollFrame = 0;
        document.documentElement.style.scrollBehavior = "";
      });
    }
  };

  anchorScrollFrame = requestAnimationFrame(step);
};

/* MENU SANDUÍCHE (BLOCO 26.1) — até 900px os links da barra somem e
   o botão de 3 linhas abre um painel em tela cheia (#mobile-menu).
   - Abre/fecha pelo botão; as linhas viram X (CSS, 0,3 s).
   - Fecha ao clicar num link, com Esc ou ao tocar fora dos links.
   - Enquanto aberto, a página não rola por trás (body.menu-open).
   - O foco vai para o 1º link ao abrir, fica preso entre o botão e
     os links (Tab) e volta ao botão ao fechar.
   - Os rótulos do botão acompanham o idioma (PT/EN).
   - "Serviços" é um botão de acordeão (.mobile-menu-acc): abre e
     fecha a lista de serviços e segmentos, sempre começa fechado e
     troca o aria-expanded (o CSS anima a abertura, paginas.css P.2).
     Os links da lista fechada ficam fora do Tab. */
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

if (menuToggle && mobileMenu) {

  const menuQuery = window.matchMedia("(max-width: 900px)");
  const menuLinks = Array.from(mobileMenu.querySelectorAll("a"));
  const accButtons = Array.from(mobileMenu.querySelectorAll(".mobile-menu-acc"));

  // Links e botões que dá para focar agora (os da lista fechada não)
  const menuFocusables = () => Array.from(mobileMenu.querySelectorAll("a, button")).filter(el =>
    el.getClientRects().length && getComputedStyle(el).visibility !== "hidden");

  const setAccordion = (button, open) => {
    button.setAttribute("aria-expanded", open ? "true" : "false");
  };

  accButtons.forEach(button => {
    button.addEventListener("click", () => {
      setAccordion(button, button.getAttribute("aria-expanded") !== "true");
    });
  });
  const MENU_LABELS = {
    pt: { open: "Abrir menu", close: "Fechar menu" },
    en: { open: "Open menu", close: "Close menu" }
  };
  let menuOpen = false;
  let hideTimer = null;

  const menuLabel = (key) => {
    const lang = document.documentElement.lang === "en" ? "en" : "pt";
    return MENU_LABELS[lang][key];
  };

  const setMenu = (open, { returnFocus = false } = {}) => {
    if (open === menuOpen) return;
    menuOpen = open;

    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", menuLabel(open ? "close" : "open"));
    document.body.classList.toggle("menu-open", open);
    clearTimeout(hideTimer);

    if (open) {
      accButtons.forEach(button => setAccordion(button, false));
      mobileMenu.hidden = false;
      // Um quadro com o painel visível (ainda transparente) antes da
      // classe que anima a entrada.
      void mobileMenu.offsetHeight;
      mobileMenu.classList.add("is-open");
      if (menuLinks[0]) menuLinks[0].focus({ preventScroll: true });
    } else {
      mobileMenu.classList.remove("is-open");
      hideTimer = setTimeout(() => { mobileMenu.hidden = true; }, prefersReducedMotion ? 0 : 300);
      if (returnFocus) menuToggle.focus({ preventScroll: true });
    }
  };

  menuToggle.addEventListener("click", () => setMenu(!menuOpen));

  // Fase de captura: o menu fecha (e a página volta a rolar) antes de
  // o clique do link iniciar a rolagem até a seção.
  menuLinks.forEach(link => {
    link.addEventListener("click", () => setMenu(false), { capture: true });
  });

  // Toque fora dos links (na área vazia do painel)
  mobileMenu.addEventListener("click", (event) => {
    if (!event.target.closest("a, button")) setMenu(false, { returnFocus: true });
  });

  document.addEventListener("keydown", (event) => {
    if (!menuOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      setMenu(false, { returnFocus: true });
      return;
    }

    if (event.key === "Tab") {
      const focusables = [menuToggle, ...menuFocusables()];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!focusables.includes(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Voltou para o desktop com o menu aberto: fecha sem animação.
  const onMenuQueryChange = () => {
    if (!menuQuery.matches && menuOpen) {
      setMenu(false);
      mobileMenu.hidden = true;
    }
  };
  if (menuQuery.addEventListener) menuQuery.addEventListener("change", onMenuQueryChange);
  else if (menuQuery.addListener) menuQuery.addListener(onMenuQueryChange);

  document.addEventListener("nws:langchange", () => {
    menuToggle.setAttribute("aria-label", menuLabel(menuOpen ? "close" : "open"));
  });
}

/* MENU NO TABLET (BLOCO 24.4) — de 901 a 1024px os links ficam
   escritos direto na barra, numa faixa que rola de lado. As bordas
   esmaecem só do lado em que ainda há links escondidos. */
const siteNav = document.getElementById("site-nav");

const updateNavFades = () => {
  if (!siteNav) return;
  const max = siteNav.scrollWidth - siteNav.clientWidth;
  siteNav.classList.toggle("fade-left", siteNav.scrollLeft > 2);
  siteNav.classList.toggle("fade-right", max > 2 && siteNav.scrollLeft < max - 2);
};

if (siteNav) {
  siteNav.addEventListener("scroll", updateNavFades, { passive: true });
  window.addEventListener("resize", updateNavFades);
  window.addEventListener("load", updateNavFades);
  updateNavFades();
}

// Links internos da própria página (menu, rodapé, botões).
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", (event) => {
    const id = decodeURIComponent(link.getAttribute("href").slice(1));
    const target = id && document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    scrollToSection(target, prefersReducedMotion ? "auto" : "smooth");
    if (window.location.hash !== "#" + id) history.pushState(null, "", "#" + id);
  });
});

/* Chegando de outra página (ex.: index.html#servicos vindo de
   "Como funciona") ou voltando pelo histórico: o navegador pula
   para a âncora antes de fontes/animações ajustarem a altura das
   seções acima. Depois do carregamento completo, reposiciona. */
/* Ids antigos (antes de 06/12/2026) continuam levando à seção certa
   para quem tiver um link salvo ou compartilhado. */
const LEGACY_IDS = { home: "inicio", about: "sobre", services: "servicos", pricing: "planos", portfolio: "projetos", orcamento: "contato" };

const realignToHash = (hash) => {
  const value = typeof hash === "string" ? hash : window.location.hash;
  if (value.length < 2) return;
  const id = decodeURIComponent(value.slice(1));
  const target = document.getElementById(id) || document.getElementById(LEGACY_IDS[id] || "");
  if (target) scrollToSection(target, "instant");
};

if (window.location.hash.length > 1) {
  // O Chrome continua re-rolando sozinho até a âncora (pela caixa
  // visual, deslocada) enquanto a página carrega. Tirar o #hash da
  // URL durante o carregamento interrompe isso; ele volta à URL,
  // sem rolar, assim que a posição correta é aplicada abaixo.
  const initialHash = window.location.hash;
  history.replaceState(history.state, "", window.location.pathname + window.location.search);

  const restoreHash = () => history.replaceState(history.state, "", initialHash);
  const realignInitial = () => realignToHash(initialHash);

  // Posiciona já (sem esperar fontes/imagens) e refina depois.
  realignInitial();

  window.addEventListener("load", () => {
    realignInitial();
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fontsReady.then(() => requestAnimationFrame(() => {
      realignInitial();
      // Segunda checagem curta: imagens/fontes que terminam por
      // último ainda podem mexer alguns pixels nas seções acima.
      const settledY = window.scrollY;
      setTimeout(() => {
        if (window.scrollY === settledY) realignInitial();
        restoreHash();
      }, 700);
    }));
  });
}

window.addEventListener("popstate", realignToHash);

/* VOLTANDO PELO HISTÓRICO (ex.: do WhatsApp ou de "Como funciona"
   com o botão Voltar): a página pode ser restaurada do cache do
   navegador já rolada, sem disparar "scroll". Força o recálculo do
   menu ativo, do empilhamento do Hero e do cabeçalho. */
window.addEventListener("pageshow", (event) => {
  if (event.persisted) window.dispatchEvent(new Event("scroll"));
});

/* ORÇAMENTO EM ETAPAS (BLOCO 22.6) — 3 perguntas, todas opcionais,
   uma por vez. Clicar numa opção (mouse/toque) já avança; pelo
   teclado, as setas só trocam a opção e o avanço é pelo "Próximo".
   No fim, as respostas viram uma mensagem em português que abre no
   WhatsApp — nada é enviado a servidor. */
const quoteForm = document.getElementById("quote-form");

if (quoteForm) {

  const QUOTE_PHONE = "5579998365235";
  const steps = Array.from(quoteForm.querySelectorAll(".quote-step"));
  const bars = Array.from(quoteForm.querySelectorAll(".quote-progress span"));
  const backBtn = quoteForm.querySelector(".quote-back");
  const nextBtn = quoteForm.querySelector(".quote-next");
  const submitBtn = quoteForm.querySelector(".quote-submit");
  let current = 0;

  quoteForm.classList.add("is-enhanced");

  const showStep = (index, moveFocus) => {
    current = Math.max(0, Math.min(index, steps.length - 1));
    const isLast = current === steps.length - 1;

    steps.forEach((step, i) => step.classList.toggle("is-current", i === current));
    bars.forEach((bar, i) => bar.classList.toggle("is-done", i <= current));

    backBtn.hidden = current === 0;
    nextBtn.hidden = isLast;
    submitBtn.hidden = !isLast;

    if (moveFocus) {
      const legend = steps[current].querySelector("legend");
      legend.setAttribute("tabindex", "-1");
      legend.focus({ preventScroll: true });
    }
  };

  nextBtn.addEventListener("click", () => showStep(current + 1, true));
  backBtn.addEventListener("click", () => showStep(current - 1, true));

  // Só avança sozinho quando a escolha veio de mouse/toque: o clique
  // que o <label> repassa ao rádio não distingue isso (detail 0, como
  // no teclado), então o ponteiro é marcado no pointerdown.
  let choseWithPointer = false;
  quoteForm.addEventListener("pointerdown", (event) => {
    choseWithPointer = Boolean(event.target.closest(".quote-option"));
  });
  quoteForm.addEventListener("keydown", () => { choseWithPointer = false; });

  quoteForm.addEventListener("change", (event) => {
    const input = event.target;
    if (input.type !== "radio" || !choseWithPointer) return;
    choseWithPointer = false;
    const stepIndex = steps.indexOf(input.closest(".quote-step"));
    if (stepIndex === current && stepIndex < steps.length - 1) {
      setTimeout(() => showStep(current + 1, false), 220);
    }
  });

  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(quoteForm);
    const lines = ["Olá! Gostaria de solicitar um orçamento."];
    const add = (label, key) => {
      const value = (data.get(key) || "").toString().trim();
      if (value) lines.push(`• ${label}: ${value}`);
    };

    add("Solução", "solucao");
    add("Segmento", "segmento");
    add("Já tem domínio", "dominio");
    add("Detalhes", "detalhes");

    const url = `https://wa.me/${QUOTE_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  });

  showStep(0, false);
}

/* WHATSAPP FLUTUANTE (BLOCO 22.7) — aparece depois que o visitante
   passa do Hero e some quando o orçamento (que já tem os próprios
   botões) ou o rodapé chegam à tela. Posição de layout (layoutTop),
   pelo mesmo motivo do menu: as seções têm translateZ. */
const whatsappFloat = document.querySelector(".whatsapp-float");
const quoteSection = document.getElementById("contato");

if (whatsappFloat) {

  let floatTicking = false;

  const updateFloat = () => {
    floatTicking = false;
    const viewportH = window.innerHeight;
    const pastHero = window.scrollY > viewportH * 0.9;
    const nearEnd = quoteSection
      ? window.scrollY + viewportH > layoutTop(quoteSection) + 120
      : false;
    whatsappFloat.classList.toggle("is-visible", pastHero && !nearEnd);
  };

  window.addEventListener("scroll", () => {
    if (!floatTicking) {
      floatTicking = true;
      requestAnimationFrame(updateFloat);
    }
  }, { passive: true });
  window.addEventListener("resize", updateFloat);

  updateFloat();
}

/* CONTADORES (BLOCO 23.1) — todo .results-value[data-target] da
   página (Sobre mim e Clientes) conta de 0 até data-target em ~2 s
   (easeOutExpo) quando o seu bloco aparece na tela, uma vez só; o
   sufixo ("+") aparece no fim. O bloco é o [data-results] em volta
   (que também comanda a entrada escalonada do Sobre mim) ou, sem
   ele, o próprio elemento do número. O HTML já traz o valor final,
   que é o que fica sem JS ou com prefers-reduced-motion. */
const counterEls = Array.from(document.querySelectorAll(".results-value[data-target]"));
const resultsBlocks = Array.from(document.querySelectorAll("[data-results]"));

if (counterEls.length || resultsBlocks.length) {

  const easeOutExpo = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const COUNT_MS = 2000;
  const suffixOf = el => el.parentElement.querySelector(".results-suffix");

  const runCounter = (el) => {
    const target = parseInt(el.dataset.target, 10) || 0;
    const suffix = suffixOf(el);
    let start = null;

    const step = (now) => {
      if (start === null) start = now;
      const t = Math.min((now - start) / COUNT_MS, 1);
      el.textContent = Math.round(target * easeOutExpo(t));
      if (t < 1) requestAnimationFrame(step);
      else {
        if (suffix) suffix.classList.remove("is-pending");
        el.style.display = el.style.minWidth = el.style.textAlign = "";
      }
    };

    requestAnimationFrame(step);
  };

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    resultsBlocks.forEach(block => block.classList.add("is-inview"));
  } else {
    // Agrupa cada número pelo bloco que dispara a contagem.
    const groups = new Map();
    resultsBlocks.forEach(block => groups.set(block, []));
    counterEls.forEach(el => {
      const trigger = el.closest("[data-results]") || el.parentElement;
      if (!groups.has(trigger)) groups.set(trigger, []);
      groups.get(trigger).push(el);
    });

    // Prepara o estado inicial (0, sem "+") só quando a animação vai rodar.
    resultsBlocks.forEach(block => block.classList.add("is-armed"));
    // Reserva a largura do valor final enquanto conta, para o texto
    // ao lado (ex.: "projetos entregues") não tremer.
    counterEls.forEach(el => {
      el.style.display = "inline-block";
      el.style.minWidth = el.getBoundingClientRect().width + "px";
      el.style.textAlign = "right";
      el.textContent = "0";
      const suffix = suffixOf(el);
      if (suffix) suffix.classList.add("is-pending");
    });

    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        obs.unobserve(entry.target);
        if (entry.target.matches("[data-results]")) entry.target.classList.add("is-inview");
        (groups.get(entry.target) || []).forEach(runCounter);
      });
    }, { threshold: 0.25 });

    groups.forEach((els, trigger) => counterObserver.observe(trigger));
  }
}

/* SERVIÇOS EMPILHANDO NO CELULAR (BLOCO 26.3) — até 768px os cards
   ficam presos (sticky, só CSS) e o próximo sobe por cima. Aqui só se
   calcula quanto cada card já foi coberto pelo seguinte (0 a 1) e
   isso vai para --stack-p, que o CSS usa para diminuir (até 95%) e
   escurecer o card de baixo. Rolagem passiva + requestAnimationFrame;
   fora do celular ou com movimento reduzido, nada roda. */
const stackCards = Array.from(document.querySelectorAll(".services-grid .service-card"));

if (stackCards.length > 1) {

  const stackQuery = window.matchMedia("(max-width: 768px) and (prefers-reduced-motion: no-preference)");
  let stackTicking = false;
  let stackActive = false;

  const updateStack = () => {
    stackTicking = false;
    stackCards.forEach((card, index) => {
      const next = stackCards[index + 1];
      if (!next) return;
      const height = card.offsetHeight || 1;
      const stickTop = parseFloat(getComputedStyle(card).top) || 0;
      const overlap = stickTop + height - next.getBoundingClientRect().top;
      const progress = Math.min(Math.max(overlap / height, 0), 1);
      card.style.setProperty("--stack-p", progress.toFixed(3));
    });
  };

  const requestStack = () => {
    if (!stackTicking) {
      stackTicking = true;
      requestAnimationFrame(updateStack);
    }
  };

  const syncStack = () => {
    if (stackQuery.matches && !stackActive) {
      stackActive = true;
      window.addEventListener("scroll", requestStack, { passive: true });
      window.addEventListener("resize", requestStack);
      requestStack();
    } else if (!stackQuery.matches && stackActive) {
      stackActive = false;
      window.removeEventListener("scroll", requestStack);
      window.removeEventListener("resize", requestStack);
      stackCards.forEach(card => card.style.removeProperty("--stack-p"));
    }
  };

  if (stackQuery.addEventListener) stackQuery.addEventListener("change", syncStack);
  else if (stackQuery.addListener) stackQuery.addListener(syncStack);
  syncStack();
}
