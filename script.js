/* ──────────────────────────────────────────────────────────
   Roof Installations Ltd — motion + interaction layer
   ────────────────────────────────────────────────────────── */

(() => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ── Year stamp ─────────────────────────────────────── */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Sticky nav background on scroll ────────────────── */
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (nav) nav.classList.toggle("is-stuck", window.scrollY > 32);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ── Rain layer (hero) ──────────────────────────────── */
  const rain = document.getElementById("rain");
  if (rain && !prefersReducedMotion) {
    const drops = 60;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < drops; i++) {
      const d = document.createElement("span");
      d.className = "rain__drop";
      const left = Math.random() * 100;
      const delay = Math.random() * 6;
      const duration = 1.6 + Math.random() * 2.2;
      const len = 30 + Math.random() * 60;
      const opacity = 0.25 + Math.random() * 0.5;
      d.style.left = left + "%";
      d.style.height = len + "px";
      d.style.opacity = opacity.toFixed(2);
      d.style.animationDelay = "-" + delay + "s";
      d.style.animationDuration = duration + "s";
      frag.appendChild(d);
    }
    rain.appendChild(frag);
  }

  /* ── Reveal on scroll (mirrors Remotion fadeIn + slideUp) */
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((el) => {
    const delay = parseInt(el.dataset.delay || "0", 10);
    el.style.setProperty("--reveal-delay", delay + "ms");
  });

  if (prefersReducedMotion) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.dataset.count) animateCount(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    reveals.forEach((el) => io.observe(el));

    // Stat numbers count up
    document.querySelectorAll("[data-count]").forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ── Hero reveals fire immediately on load ──────────── */
  requestAnimationFrame(() => {
    document.querySelectorAll(".hero .reveal").forEach((el) => {
      el.classList.add("is-visible");
    });
  });

  /* ── Count-up animation for stats ───────────────────── */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3); // ease-out cubic

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const value = Math.round(target * ease(t));
      el.textContent = value + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ── Card mouse-glow follow ─────────────────────────── */
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", mx + "%");
      card.style.setProperty("--my", my + "%");
    });
  });

  /* ── Subtle parallax on hero glow ───────────────────── */
  const heroGlow = document.querySelector(".hero__glow");
  if (heroGlow && !prefersReducedMotion) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            const y = window.scrollY;
            heroGlow.style.transform = `translateX(-50%) translateY(${y * 0.15}px)`;
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ── Form submit ────────────────────────────────────── */
  const form = document.getElementById("estimate-form");
  if (!form) return;
  const status = form.querySelector(".form__status");
  const submitText = form.querySelector(".form__submit-text");
  const originalText = submitText ? submitText.textContent : "";

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form));
    const required = ["name", "phone", "email"];
    const missing = required.filter((k) => !data[k]?.trim());

    if (missing.length) {
      status.dataset.state = "error";
      status.textContent = `Missing: ${missing.join(", ")}.`;
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      status.dataset.state = "error";
      status.textContent = "Please enter a valid email address.";
      return;
    }

    // Simulate async submission
    if (submitText) submitText.textContent = "Sending…";
    status.dataset.state = "";
    status.textContent = "";

    setTimeout(() => {
      if (submitText) submitText.textContent = originalText;
      status.dataset.state = "success";
      const firstName = data.name.split(" ")[0];
      status.textContent = `Thanks, ${firstName} — a senior estimator will respond within one working day.`;
      form.reset();
    }, 700);
  });
})();
