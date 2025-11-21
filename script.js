// subtle parallax for hero background
const hero = document.querySelector(".hero-banner");
if (hero) {
  window.addEventListener("scroll", () => {
    const offset = window.scrollY * 0.1;
    hero.style.backgroundPosition = `center ${-offset}px`;
  });
}

// profile gate logic
const gate = document.getElementById("profile-gate");
const app = document.getElementById("portfolio-app");
const profileButtons = document.querySelectorAll(
  ".profile-card, .manage-btn"
);

const enterPortfolio = () => {
  gate?.classList.add("hidden");
  app?.classList.add("active");
  setTimeout(() => {
    gate?.remove();
  }, 400);
};

profileButtons.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    enterPortfolio();
  });
});

// horizontal scroll controls
document.querySelectorAll(".scroll-btn").forEach((btn) => {
  const targetId = btn.dataset.target;
  const track = document.getElementById(targetId);
  if (!track) return;

  btn.addEventListener("click", () => {
    const direction = btn.classList.contains("next") ? 1 : -1;
    const amount = track.clientWidth * 0.8 * direction;
    track.scrollBy({ left: amount, behavior: "smooth" });
  });
});

// modal handling for cards
const cards = document.querySelectorAll(".info-card");
const modal = document.getElementById("info-modal");
const modalMatch = document.getElementById("modal-match");
const modalYear = document.getElementById("modal-year");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalDescription = document.getElementById("modal-description");
const modalTags = document.getElementById("modal-tags");
const modalLinks = document.getElementById("modal-links");
const closeBtn = modal?.querySelector(".close-modal");

const buildLink = (href, label, cssClass = "secondary") => {
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.textContent = label;
  anchor.classList.add(cssClass);
  anchor.target = "_blank";
  return anchor;
};

cards.forEach((card) => {
  card.addEventListener("click", () => {
    if (!modal) return;

    modalMatch.textContent = card.dataset.match || "";
    modalYear.textContent = card.dataset.year || "";
    modalBadge.textContent = card.dataset.badge || "";
    modalTitle.textContent = card.dataset.title || card.querySelector("h3")?.textContent || "";
    modalMeta.textContent = card.dataset.meta || "";
    modalDescription.textContent = card.dataset.description || "";

    modalTags.innerHTML = "";
    const tags = (card.dataset.stack || "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalLinks.innerHTML = "";
    if (card.dataset.link) {
      modalLinks.appendChild(buildLink(card.dataset.link, "View Project", "primary"));
    }
    if (card.dataset.github) {
      modalLinks.appendChild(buildLink(card.dataset.github, "GitHub"));
    }
    if (card.dataset.linkedin) {
      modalLinks.appendChild(buildLink(card.dataset.linkedin, "LinkedIn", "tertiary"));
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
};

closeBtn?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("open")) {
    closeModal();
  }
});

