// Configure o número no formato internacional: código do país + DDD + número, sem espaços.
const WHATSAPP_NUMBER = "5500000000000";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const floatingButton = document.querySelector(".floating-whatsapp");
const mobileDock = document.querySelector(".mobile-dock");
const dockEyebrow = mobileDock?.querySelector(".dock-eyebrow");
const dockTitle = mobileDock?.querySelector(".dock-title");
const contactCard = document.querySelector(".contact-card");

let contactVisible = false;

function updateFloatingVisibility() {
  const pastHero = window.scrollY >= window.innerHeight * 0.55;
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
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

// WhatsApp e contexto da barra mobile
function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

  function setWhatsappMessage(message, readingName = "") {
    document.querySelectorAll(".whatsapp-link").forEach(link => { link.href = whatsappUrl(message); });
    if (dockEyebrow && dockTitle) {
      dockEyebrow.textContent = readingName ? "Tiragem escolhida" : "Tarot & Oráculos";
      dockTitle.textContent = readingName || "Escolher tiragem";
    }
  }

  setWhatsappMessage("Olá, Kali! Gostaria de saber mais sobre as tiragens.");

  document.querySelectorAll("[data-reading]").forEach(link => {
    link.addEventListener("click", () => {
      const reading = link.dataset.reading;
      setWhatsappMessage(
        `Olá, Kali! Tenho interesse na tiragem "${reading}". Pode me passar mais informações?`,
        reading
      );
    });
  });

    // Visibilidade inteligente do botão flutuante / dock mobile
    if ("IntersectionObserver" in window && contactCard) {
      const contactObserver = new IntersectionObserver(entries => {
        contactVisible = entries[0]?.isIntersecting ?? false;
        updateFloatingVisibility();
      }, { threshold: 0.25 });
      contactObserver.observe(contactCard);
    }
    updateFloatingVisibility();
    window.addEventListener("scroll", updateFloatingVisibility, { passive: true });

    // Animação de entrada sutil ao rolar a página
    const revealTargets = document.querySelectorAll(".intro-copy, .reading-card, .step, .ethics h2, .testimonial, .faq-list, .contact-card");
    revealTargets.forEach(el => el.classList.add("reveal"));

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealTargets.forEach(el => observer.observe(el));
    } else {
      revealTargets.forEach(el => el.classList.add("visible"));
    }

    // Carrossel tátil de tiragens no celular (sincroniza carta ativa, pontos e contador)
    const readingGrid = document.querySelector(".reading-grid");
    const readingCards = Array.from(document.querySelectorAll(".reading-card"));
    const deckDots = Array.from(document.querySelectorAll(".deck-dot"));
    const deckIndex = document.querySelector(".deck-index");

    function centerDeckCard(card, smooth = true) {
      if (!readingGrid || !card) return;
      const targetLeft = card.offsetLeft - (readingGrid.clientWidth - card.offsetWidth) / 2;
      readingGrid.scrollTo({ left: Math.max(0, targetLeft), behavior: smooth ? "smooth" : "auto" });
    }

    function setActiveDeckCard(index) {
      readingCards.forEach((card, idx) => card.classList.toggle("is-active", idx === index));
      deckDots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === index));
      if (deckIndex) deckIndex.textContent = String(index + 1).padStart(2, "0");
    }

    setActiveDeckCard(0);

    readingGrid?.addEventListener("scroll", () => {
      const center = readingGrid.scrollLeft + readingGrid.clientWidth / 2;
      let closest = 0;
      let minDistance = Infinity;
      readingCards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(center - cardCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closest = idx;
        }
      });
      setActiveDeckCard(closest);
    }, { passive: true });

    deckDots.forEach(dot => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slide);
        setActiveDeckCard(idx);
        centerDeckCard(readingCards[idx]);
      });
    });

    // Indicador de progresso dos depoimentos no celular
    const testimonialGrid = document.querySelector(".testimonial-grid");
    const testimonials = Array.from(document.querySelectorAll(".testimonial"));
    const testimonialDots = Array.from(document.querySelectorAll(".testimonial-dots span"));

    testimonialGrid?.addEventListener("scroll", () => {
      const left = testimonialGrid.scrollLeft;
      let closest = 0;
      let minDistance = Infinity;
      testimonials.forEach((item, idx) => {
        const distance = Math.abs(item.offsetLeft - testimonialGrid.offsetLeft - left);
        if (distance < minDistance) {
          minDistance = distance;
          closest = idx;
        }
      });
      testimonialDots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === closest));
    }, { passive: true });

    // Seletor de tema: destaca a tiragem recomendada, desliza o baralho e prepara o WhatsApp
    const recommendations = {
      amor: { title: "Templo de Afrodite", description: "uma leitura sobre sentimentos, relações e possibilidades afetivas." },
      carreira: { title: "Caminho Certo", description: "uma leitura para refletir sobre caminhos profissionais e financeiros." },
      decisoes: { title: "Tomada de decisão", description: "uma leitura para observar possibilidades diante de uma escolha." },
      autoconhecimento: { title: "Caminho Certo", description: "uma leitura para refletir sobre seu momento e as possibilidades à frente." }
    };

    const finderButtons = document.querySelectorAll(".finder-option");
    const finderResult = document.querySelector(".finder-result");
    const finderText = finderResult?.querySelector("p");
    const finderCta = finderResult?.querySelector(".finder-cta");

    finderButtons.forEach(button => {
      button.addEventListener("click", () => {
        const wasPressed = button.getAttribute("aria-pressed") === "true";
        finderButtons.forEach(option => option.setAttribute("aria-pressed", "false"));
        readingCards.forEach(card => card.classList.remove("is-match"));

        // Clicar de novo no mesmo tema limpa a seleção
        if (wasPressed) {
          readingGrid?.classList.remove("has-match");
          if (finderResult) finderResult.hidden = true;
          setWhatsappMessage("Olá, Kali! Gostaria de saber mais sobre as tiragens.");
          return;
        }

        button.setAttribute("aria-pressed", "true");
        const item = recommendations[button.dataset.topic];
        const card = document.querySelector(`[data-reading-card="${item.title}"]`);
        const cardIdx = readingCards.indexOf(card);

        readingGrid?.classList.add("has-match");
        card?.classList.add("is-match");
        if (cardIdx >= 0) setActiveDeckCard(cardIdx);

        if (finderText && finderResult) {
          finderText.innerHTML = "";
          const strong = document.createElement("strong");
          strong.textContent = item.title;
          finderText.append("Sugestão para você: ", strong, ` — ${item.description}`);
          finderResult.hidden = false;
        }

        const message = `Olá, Kali! Escolhi o tema ${button.textContent.trim()} e gostaria de saber mais sobre a tiragem ${item.title}.`;
        setWhatsappMessage(message, item.title);
        if (finderCta) finderCta.onclick = () => setWhatsappMessage(message, item.title);

        // No celular, desliza o baralho horizontalmente até a carta recomendada
        if (card && window.matchMedia("(max-width: 720px)").matches) {
          centerDeckCard(card);
        }
      });
    });
