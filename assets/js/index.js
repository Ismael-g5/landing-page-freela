const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const heroVideo = document.querySelector(".hero-media");

if (heroVideo && motion.matches) {
  heroVideo.removeAttribute("autoplay");
  heroVideo.pause();
}
const blocks = document.querySelectorAll(".reveal");

if (motion.matches || !("IntersectionObserver" in window)) {
  blocks.forEach((block) => block.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });

  blocks.forEach((block) => observer.observe(block));
}

const banner = document.querySelector(".parallax-banner");
const bannerBg = document.querySelector(".parallax-banner-bg");
const bannerGlow = document.querySelector(".parallax-banner-glow");

if (banner && bannerBg && !motion.matches) {
  let frame = 0;

  const paintBanner = () => {
    const rect = banner.getBoundingClientRect();
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const shift = (progress - 0.5) * 110;
    bannerBg.style.transform = `translate3d(0, ${shift}px, 0)`;
    if (bannerGlow) {
      bannerGlow.style.transform = `translate3d(0, ${shift * 0.4}px, 0)`;
    }
    frame = 0;
  };

  const onScroll = () => {
    if (frame) {
      return;
    }
    frame = requestAnimationFrame(paintBanner);
  };

  paintBanner();
  window.addEventListener("scroll", onScroll, { passive: true });
}

const form = document.querySelector(".contact-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const nome = String(data.get("nome") || "").trim();
    const whatsapp = String(data.get("whatsapp") || "").trim();
    const mensagem = String(data.get("mensagem") || "").trim();
    const texto = [
      "Olá, vi a página da DevScience e quero um orçamento.",
      `Nome: ${nome}`,
      `WhatsApp: ${whatsapp}`,
      "",
      mensagem,
    ].join("\n");
    const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener");

    const status = form.querySelector(".form-status");
    if (status) {
      status.hidden = false;
      status.textContent = "Abri o WhatsApp com a sua mensagem.";
    }
  });
}
