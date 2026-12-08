// Configure o número no formato internacional: código do país + DDD + número, sem espaços.
const WHATSAPP_NUMBER = "5500000000000";

const DECKS = {
  amor: {
    name: "Arcanos do Amor",
    cards: [
      {
        id: "afrodite",
        numeral: "VI",
        arcana: "VI · Os Enamorados",
        icon: "a-lovers",
        title: "Templo de Afrodite",
        price: "R$ 97,00",
        desc: "Leitura profunda para enxergar os pensamentos, sentimentos, expectativas mútuas e o possível futuro dentro da relação.",
        points: [
          "Pensamentos de ambos",
          "Sentimentos de ambos",
          "O que ambos esperam da relação",
          "Possível futuro",
          "Obstáculos",
          "Conselho"
        ]
      },
      {
        id: "taca",
        numeral: "II",
        arcana: "II · Vínculo Afetivo",
        icon: "a-chalice",
        title: "Taça do Amor",
        price: "R$ 97,00",
        desc: "Um mergulho na energia atual do casal: como cada um se sente na relação, o que favorece, o que trava e o que precisa ser trabalhado.",
        points: [
          "Energia do relacionamento",
          "Como você se sente na relação",
          "Como ele(a) se sente na relação",
          "O que favorece a relação",
          "O que não favorece",
          "Maiores obstáculos na relação",
          "Principais pontos a serem trabalhados",
          "Possível futuro",
          "Conselho"
        ]
      },
      {
        id: "reconciliacao",
        numeral: "XIV",
        arcana: "XIV · Recomeço",
        icon: "a-reunion",
        title: "Reconciliação",
        price: "R$ 97,00",
        desc: "Investiga os motivos da separação, influências externas, sentimentos atuais e se há caminho real de volta.",
        points: [
          "Energia atual",
          "Se haverá reconciliação",
          "Motivo da separação",
          "Sentimentos atuais",
          "Influências externas",
          "Como fica a relação daqui em diante?",
          "Vale a pena insistir?",
          "Conselho"
        ]
      },
      {
        id: "procurando",
        numeral: "XVII",
        arcana: "XVII · A Estrela",
        icon: "a-star",
        title: "Procurando um Amor",
        price: "R$ 97,00",
        desc: "Revela obstáculos internos e externos, padrões repetidos, quando uma nova pessoa deve surgir e a tendência das próximas relações.",
        points: [
          "Situação amorosa atual",
          "Influência do passado",
          "Obstáculos internos",
          "Obstáculos externos",
          "Quando essa pessoa vai aparecer",
          "O que preciso trabalhar para entrar numa relação",
          "Padrões que repito nas relações",
          "Tendência das próximas relações",
          "Conselho"
        ]
      }
    ]
  },
  sombras: {
    name: "Sombras & Verdades",
    cards: [
      {
        id: "diabo",
        numeral: "XV",
        arcana: "XV · O Diabo",
        icon: "a-devil",
        title: "Templo do Diabo",
        price: "R$ 97,00",
        desc: "Leitura direta e sem rodeios para investigar mentiras, intenção de traição, conversas pelas costas, sentimentos reais e terceiros.",
        points: [
          "Já me traiu?",
          "Teve a intenção ou pensou em trair?",
          "Falou mal de mim pelas costas?",
          "Pensou em terminar?",
          "Mente pra mim?",
          "Sentimentos",
          "Tem outra pessoa na vida delx? Se sim, tem sentimento ou é apenas sexual?",
          "Conselho"
        ]
      },
      {
        id: "ex",
        numeral: "XVIII",
        arcana: "XVIII · A Lua",
        icon: "a-moon",
        title: "Tiragem do Ex",
        price: "R$ 107,00",
        desc: "Mostra se ainda pensa em você, se está com outra pessoa, se mudou as atitudes e como agir caso exista retorno.",
        points: [
          "Ainda pensa em mim?",
          "O que sente por mim no momento?",
          "Está com outra pessoa?",
          "Mudou as atitudes?",
          "Tem intenção de voltar?",
          "Caso volte, como agir para não repetir padrões?",
          "Possível futuro",
          "Conselho"
        ]
      },
      {
        id: "venus",
        numeral: "III",
        arcana: "III · Triângulo Amoroso",
        icon: "a-venus",
        title: "Triângulo de Vênus",
        price: "R$ 107,00",
        desc: "Análise completa da dinâmica de um triângulo amoroso: o que ele pensa e sente pela esposa e pela amante, e o futuro de cada vínculo.",
        points: [
          "Por que sou amante?",
          "Por que ele tem uma amante?",
          "O que ele pensa da esposa?",
          "O que ele sente pela esposa?",
          "O que ele pensa da amante?",
          "O que ele sente pela amante?",
          "Futuro dele com a esposa",
          "Futuro com a amante",
          "O que esperar dessa relação",
          "Conselho para a amante"
        ]
      }
    ]
  },
  caminhos: {
    name: "Caminhos & Destino",
    cards: [
      {
        id: "coruja",
        numeral: "XXI",
        arcana: "XXI · Jogo Geral",
        icon: "a-owl",
        title: "Olho da Coruja",
        price: "R$ 150,00",
        desc: "Leitura completa para compreender as energias que cercam sua vida no momento presente — tendências, desafios, oportunidades e caminhos.",
        points: [
          "Campo amoroso",
          "Campo familiar / ancestral",
          "Campo espiritual",
          "Campo profissional / financeiro",
          "Oportunidades e desafios",
          "Campo saúde",
          "+2 perguntas livres"
        ]
      },
      {
        id: "eremita",
        numeral: "IX",
        arcana: "IX · O Eremita",
        icon: "a-hermit",
        title: "Templo do Eremita",
        price: "R$ 150,00",
        desc: "Ilumina questões internas, padrões, bloqueios e potenciais muitas vezes ocultos — ideal para momentos de dúvida, transição ou busca por propósito.",
        points: [
          "Situação atual",
          "Bloqueios e desafios internos",
          "Forças e potenciais",
          "Identificação de padrões",
          "O que precisa ser compreendido",
          "Lições do momento",
          "Caminho mais favorável",
          "Direcionamento para evolução pessoal",
          "+1 pergunta livre",
          "Conselho"
        ]
      },
      {
        id: "louco",
        numeral: "0",
        arcana: "0 · Próximos 6 Meses",
        icon: "a-fool",
        title: "Jornada do Louco",
        price: "R$ 233,00",
        desc: "Explora os próximos 6 meses revelando oportunidades, desafios e movimentos importantes para destravar o que está parado e avançar com confiança.",
        points: [
          "Amoroso",
          "Familiar",
          "Espiritual",
          "Profissional / financeiro",
          "Saúde",
          "Desafios",
          "Oportunidades",
          "+2 perguntas avulsas",
          "Conselhos"
        ]
      },
      {
        id: "decisao",
        numeral: "XI",
        arcana: "XI · A Justiça",
        icon: "a-justice",
        title: "Tomada de Decisão",
        price: "R$ 33,00",
        desc: "Avalia os aspectos positivos e negativos da situação, trazendo uma visão clara das possibilidades e a orientação do Tarot para decidir.",
        points: [
          "Prós e contras da situação",
          "+ conselho do baralho"
        ]
      }
    ]
  }
};

// Elementos gerais e menu mobile
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const floatingButton = document.querySelector(".floating-whatsapp");
const mobileDock = document.querySelector(".mobile-dock");
const dockEyebrow = mobileDock?.querySelector(".dock-eyebrow");
const dockTitle = mobileDock?.querySelector(".dock-title");
const contactCard = document.querySelector(".contact-card");
const selectedBox = document.querySelector(".selected-reading");
const selectedName = document.querySelector(".selected-reading-name");
const selectedClear = document.querySelector(".selected-reading-clear");

let contactVisible = false;

function updateFloatingVisibility() {
  const pastHero = window.scrollY >= window.innerHeight * 0.5;
  const menuOpen = nav?.classList.contains("open");
  floatingButton?.classList.toggle("is-hidden", !pastHero);
  mobileDock?.classList.toggle("is-hidden", !pastHero || contactVisible || Boolean(menuOpen));
}

function closeMenu() {
  nav?.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Abrir menu");
  updateFloatingVisibility();
}

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  updateFloatingVisibility();
});

document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

// WhatsApp e seleção ativa
function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function setWhatsappMessage(message, readingName = "", price = "") {
  document.querySelectorAll(".whatsapp-link").forEach(link => {
    link.href = whatsappUrl(message);
  });

  if (dockEyebrow && dockTitle) {
    dockEyebrow.textContent = readingName ? (price ? `Selecionado · ${price}` : "Selecionado") : "Kali Moon · Tarô";
    dockTitle.textContent = readingName || "Abrir mesa de tiragens";
  }

  if (selectedBox && selectedName) {
    if (readingName) {
      selectedName.textContent = price ? `${readingName} (${price})` : readingName;
      selectedBox.hidden = false;
    } else {
      selectedName.textContent = "";
      selectedBox.hidden = true;
    }
  }
}

const DEFAULT_WHATSAPP_MSG = "Olá, Kali! Gostaria de saber mais sobre as tiragens e agendar uma leitura.";
setWhatsappMessage(DEFAULT_WHATSAPP_MSG);

function bindReadingSelection(el) {
  el.addEventListener("click", () => {
    const reading = el.dataset.reading || "";
    const price = el.dataset.price || "";
    const priceNote = price ? ` (${price})` : "";
    setWhatsappMessage(
      `Olá, Kali! Tenho interesse em "${reading}"${priceNote}. Como funciona para agendar?`,
      reading,
      price
    );
  });
}

document.querySelectorAll("[data-reading]").forEach(bindReadingSelection);
selectedClear?.addEventListener("click", () => setWhatsappMessage(DEFAULT_WHATSAPP_MSG));

if ("IntersectionObserver" in window && contactCard) {
  const contactObserver = new IntersectionObserver(entries => {
    contactVisible = entries[0]?.isIntersecting ?? false;
    updateFloatingVisibility();
  }, { threshold: 0.2 });
  contactObserver.observe(contactCard);
}
updateFloatingVisibility();
window.addEventListener("scroll", updateFloatingVisibility, { passive: true });

// Mesa de Tiragens: Baralhos, Leque e Palco
const deckTabs = Array.from(document.querySelectorAll(".deck-tab"));
const tarotFan = document.querySelector(".tarot-fan");
const stage = document.querySelector(".reading-stage");
const stageDeckName = stage?.querySelector(".stage-deck-name");
const stageArcana = stage?.querySelector(".stage-arcana");
const stageTitle = stage?.querySelector(".stage-title");
const stagePrice = stage?.querySelector(".stage-price");
const stageDesc = stage?.querySelector(".stage-desc");
const stageList = stage?.querySelector(".stage-list");
const stageCta = stage?.querySelector(".stage-cta");
const stageCounter = stage?.querySelector(".stage-counter");
const stepButtons = Array.from(document.querySelectorAll(".stage-step-btn"));

let activeDeckKey = "amor";
let activeCardIndex = 0;

function getFanLayout(count, index) {
  if (count === 3) {
    const rots = [-5.5, 0, 5.5];
    const lifts = [10, 0, 10];
    return { rot: rots[index], lift: lifts[index] };
  }
  const rots = [-7, -2.2, 2.2, 7];
  const lifts = [14, 0, 0, 14];
  return { rot: rots[index] ?? 0, lift: lifts[index] ?? 0 };
}

function updateStage(card, deckName, index, total) {
  if (!stage || !card) return;

  stage.classList.remove("is-switching");
  void stage.offsetWidth;
  stage.classList.add("is-switching");

  if (stageDeckName) stageDeckName.textContent = deckName;
  if (stageArcana) stageArcana.textContent = card.arcana;
  if (stageTitle) stageTitle.textContent = card.title;
  if (stagePrice) stagePrice.textContent = card.price;
  if (stageDesc) stageDesc.textContent = card.desc;
  if (stageCounter) stageCounter.textContent = `${index + 1} / ${total}`;

  if (stageCta) {
    stageCta.dataset.reading = card.title;
    stageCta.dataset.price = card.price;
  }

  if (stageList) {
    stageList.innerHTML = "";
    card.points.forEach(pt => {
      const li = document.createElement("li");
      li.textContent = pt;
      stageList.appendChild(li);
    });
  }
}

function selectCard(index, scrollIntoView = false) {
  const deck = DECKS[activeDeckKey];
  if (!deck) return;
  const total = deck.cards.length;
  activeCardIndex = ((index % total) + total) % total;

  const buttons = Array.from(tarotFan?.querySelectorAll(".tarot-card-btn") || []);
  buttons.forEach((btn, idx) => {
    const selected = idx === activeCardIndex;
    btn.classList.toggle("is-selected", selected);
    btn.setAttribute("aria-pressed", String(selected));
    if (selected && scrollIntoView && window.matchMedia("(max-width: 720px)").matches) {
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });

  updateStage(deck.cards[activeCardIndex], deck.name, activeCardIndex, total);
}

function createCardElement(card, index, total) {
  const btn = document.createElement("button");
  btn.className = "tarot-card-btn";
  btn.type = "button";
  btn.dataset.readingId = card.id;
  btn.setAttribute("aria-pressed", index === 0 ? "true" : "false");

  const { rot, lift } = getFanLayout(total, index);
  btn.style.setProperty("--rot", `${rot}deg`);
  btn.style.setProperty("--lift", `${lift}px`);
  btn.style.setProperty("--delay", `${index * 65}ms`);

  const svgNS = "http://www.w3.org/2000/svg";
  const inner = document.createElement("span");
  inner.className = "tcard-inner";

  const top = document.createElement("span");
  top.className = "tcard-top";
  const num = document.createElement("span");
  num.className = "tcard-num";
  num.textContent = card.numeral;
  const sparkSvg = document.createElementNS(svgNS, "svg");
  sparkSvg.setAttribute("class", "icon icon-fill");
  sparkSvg.setAttribute("aria-hidden", "true");
  const sparkUse = document.createElementNS(svgNS, "use");
  sparkUse.setAttribute("href", "#i-spark");
  sparkSvg.appendChild(sparkUse);
  top.append(num, sparkSvg);

  const art = document.createElement("span");
  art.className = "tcard-art";
  const artSvg = document.createElementNS(svgNS, "svg");
  artSvg.setAttribute("aria-hidden", "true");
  const artUse = document.createElementNS(svgNS, "use");
  artUse.setAttribute("href", `#${card.icon}`);
  artSvg.appendChild(artUse);
  art.appendChild(artSvg);

  const title = document.createElement("span");
  title.className = "tcard-title";
  title.textContent = card.title;

  const price = document.createElement("span");
  price.className = "tcard-price";
  price.textContent = card.price;

  inner.append(top, art, title, price);
  btn.appendChild(inner);

  btn.addEventListener("click", () => selectCard(index, true));
  return btn;
}

function renderDeck(deckKey) {
  const deck = DECKS[deckKey];
  if (!deck || !tarotFan) return;

  activeDeckKey = deckKey;
  tarotFan.innerHTML = "";
  deck.cards.forEach((card, idx) => {
    tarotFan.appendChild(createCardElement(card, idx, deck.cards.length));
  });

  selectCard(0, false);
}

// Vincula clique nas cartas pré-renderizadas da carga inicial
Array.from(tarotFan?.querySelectorAll(".tarot-card-btn") || []).forEach((btn, idx) => {
  btn.addEventListener("click", () => selectCard(idx, true));
});

deckTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.deck;
    if (!key || key === activeDeckKey) return;

    deckTabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    renderDeck(key);
  });
});

stepButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const delta = btn.dataset.dir === "prev" ? -1 : 1;
    selectCard(activeCardIndex + delta, true);
  });
});

tarotFan?.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") {
    event.preventDefault();
    selectCard(activeCardIndex + 1, true);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    selectCard(activeCardIndex - 1, true);
  }
});
