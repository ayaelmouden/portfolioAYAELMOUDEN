
/**
 * Contrôleur principal du portfolio
 * - Intro cinématique
 * - Hydratation depuis PORTFOLIO_CONFIG
 * - Réseaux sociaux et WhatsApp
 * - Projets, filtres et modale
 * - Navigation et animations
 * - Contact direct et copie de l'adresse email
 */

(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG;

  if (!config) {
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    return;
  }

  /* ============================================================
     1. UTILITAIRES
  ============================================================ */

  const SOCIAL_ICONS = {
    github: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.79.55A11.51 11.51 0 0023.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,

    linkedin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.49 2.49 0 110 4.98 2.49 2.49 0 010-4.98zM2.8 9.7h4.36V21H2.8V9.7zm7.1 0h4.18v1.54h.06c.58-1.1 2-2.26 4.12-2.26 4.4 0 5.21 2.9 5.21 6.67V21h-4.35v-4.74c0-1.13-.02-2.59-1.58-2.59-1.58 0-1.82 1.23-1.82 2.51V21H9.9V9.7z"/></svg>`,

    x: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
  };

  const WHATSAPP_ICON = `
    <svg width="18" height="18" viewBox="0 0 24 24"
      fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0012.08 0C5.5 0 .14 5.36.14 11.94c0 2.1.55 4.15 1.6 5.96L.04 24l6.25-1.64a11.9 11.9 0 005.78 1.47h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.18-3.5-8.41zM12.08 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.85 9.85 0 01-1.51-5.25c0-5.44 4.43-9.87 9.87-9.87a9.8 9.8 0 016.98 2.9 9.8 9.8 0 012.89 6.98c0 5.44-4.43 9.85-9.88 9.85zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.48.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/>
    </svg>`;

  function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
  }

  function validExternalUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";

    try {
      const url = new URL(value.trim(), window.location.href);

      if (url.protocol === "https:" || url.protocol === "http:") {
        return url.href;
      }
    } catch {
      return "";
    }

    return "";
  }

  function validAssetUrl(value) {
    if (typeof value !== "string") return "";

    const trimmed = value.trim();
    if (!trimmed) return "";

    if (/^(https?:)?\/\//i.test(trimmed)) {
      return validExternalUrl(trimmed);
    }

    if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)) {
      return "";
    }

    return trimmed;
  }

  function getEmailUrl() {
    const email = String(config.email || "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "";
    }

    return `mailto:${email}`;
  }

  function getWhatsAppUrl(message = "") {
    if (config.whatsapp === false) return "";

    const rawUrl = String(config.whatsappUrl || "").trim();
    if (!rawUrl) return "";

    try {
      const url = new URL(rawUrl);

      if (
        url.protocol !== "https:" ||
        !["wa.me", "www.wa.me", "api.whatsapp.com"].includes(url.hostname)
      ) {
        return "";
      }

      if (message) {
        url.searchParams.set("text", message);
      }

      return url.href;
    } catch {
      return "";
    }
  }

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  async function copyEmail() {
    if (!config.email) return;

    try {
      await navigator.clipboard.writeText(config.email);
      showToast(`Email copié : ${config.email}`);
    } catch {
      const temp = document.createElement("input");
      temp.value = config.email;
      document.body.appendChild(temp);
      temp.select();

      const copied = document.execCommand("copy");
      document.body.removeChild(temp);

      if (copied) {
        showToast(`Email copié : ${config.email}`);
      } else {
        showToast("Impossible de copier l'email.");
      }
    }
  }

  /* ============================================================
     2. INTRO CINÉMATIQUE
  ============================================================ */

  function startIntroCodeCanvas() {
    const canvas = document.getElementById("intro-canvas");

    if (!canvas) return () => {};

    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};

    let width = window.innerWidth;
    let height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const snippets = [
      "const app = createApp({ mode: 'production' });",
      "import { Architecture, API } from '@aya/core';",
      "await db.transaction(async (tx) => tx.commit());",
      "export default function AyaDevPortfolio() {",
      "SELECT id, latency_ms FROM services WHERE status = 'OK';",
      "docker compose up --build -d api-gateway",
      "GET /api/v2/projects 200 OK — 14ms",
      "type FullStack = Frontend & Backend & Cloud;",
      "return NextResponse.json({ ready: true });",
      "const [state, dispatch] = useReducer(core, init);",
      "ws.broadcast('sync:frame', { fps: 60 });",
      "git push origin main --follow-tags"
    ];

    const colTokens = [
      "</>", "{ }", "=>", "async", "await", "const",
      "0xA7", "200", "TS", "API", "SQL", "fn()"
    ];

    const colCount = Math.max(12, Math.floor(width / 82));

    const streams = Array.from({ length: colCount }, (_, i) => ({
      x: i * (width / colCount) + 12,
      y: Math.random() * height,
      speed: 2.2 + Math.random() * 2.8,
      token: colTokens[i % colTokens.length],
      accent:
        i % 3 === 0
          ? "rgba(251, 113, 133, 0.34)"
          : i % 3 === 1
            ? "rgba(167, 139, 250, 0.38)"
            : "rgba(245, 158, 11, 0.28)"
    }));

    const lineCount = Math.min(
      18,
      Math.max(10, Math.floor(height / 44))
    );

    const editorLines = Array.from({ length: lineCount }, (_, i) => ({
      num: String(i + 1).padStart(2, "0"),
      text: snippets[i % snippets.length],
      y: 36 + i * (height / lineCount),
      x: (i % 2 === 0 ? 0.04 : 0.56) * width +
        (Math.random() * 40 - 20),
      alpha: 0.09 + Math.random() * 0.14,
      drift: (Math.random() - 0.5) * 0.35
    }));

    let active = true;
    let rafId = null;

    function draw() {
      if (!active) return;

      ctx.clearRect(0, 0, width, height);
      ctx.font = '12px "JetBrains Mono", monospace';

      for (const line of editorLines) {
        line.x += line.drift;

        ctx.fillStyle = `rgba(167, 139, 250, ${(line.alpha * 0.65).toFixed(3)})`;
        ctx.fillText(line.num, line.x - 24, line.y);

        ctx.fillStyle = `rgba(226, 220, 255, ${line.alpha.toFixed(3)})`;
        ctx.fillText(line.text, line.x, line.y);
      }

      ctx.font = '600 11px "JetBrains Mono", monospace';

      for (const stream of streams) {
        stream.y += stream.speed;

        if (stream.y > height + 24) {
          stream.y = -18;
          stream.token = colTokens[
            (Math.random() * colTokens.length) | 0
          ];
        }

        ctx.fillStyle = stream.accent;
        ctx.fillText(stream.token, stream.x, stream.y);
      }

      rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);

    return () => {
      active = false;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }

  function runIntroSequence() {
    const overlay = document.getElementById("intro-overlay");
    const bar = document.getElementById("intro-progress-bar");
    const percentEl = document.getElementById("intro-percent");
    const introBrand = document.getElementById("intro-brand");

    if (introBrand && config.brandName) {
      introBrand.textContent = config.brandName.toUpperCase();
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!overlay || reducedMotion) {
      if (overlay) overlay.classList.add("is-done");

      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
      return;
    }

    const stopIntroCanvas = startIntroCodeCanvas();

    const FILL_DURATION = 1050;
    const CURTAIN_DURATION = 450;
    const startTime = performance.now();

    let finished = false;

    function finishIntro() {
      if (finished) return;
      finished = true;

      overlay.classList.add("is-exiting");
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");

      setTimeout(() => {
        stopIntroCanvas();
        overlay.classList.add("is-done");
      }, CURTAIN_DURATION);
    }

    function step(now) {
      if (finished) return;

      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / FILL_DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);

      if (bar) bar.style.width = `${pct}%`;

      if (percentEl) {
        percentEl.textContent = `${String(pct).padStart(2, "0")}%`;
      }

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        finishIntro();
      }
    }

    requestAnimationFrame(step);

    setTimeout(() => {
      if (document.body.classList.contains("is-loading")) {
        finishIntro();
      }
    }, 2000);
  }

  /* ============================================================
     3. HYDRATATION DES DONNÉES
  ============================================================ */

  function hydrateContent() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");

      if (key && config[key] !== undefined) {
        el.textContent = config[key];
      }
    });

    const yearEl = document.getElementById("current-year");

    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    // Métriques
    const metricsRow = document.getElementById("metrics-row");

    if (metricsRow && Array.isArray(config.metrics)) {
      metricsRow.innerHTML = config.metrics
        .map((metric) => `
          <div class="metric-item">
            <span class="metric-value">${escapeHTML(metric.value)}</span>
            <span class="metric-label">${escapeHTML(metric.label)}</span>
          </div>
        `)
        .join("");
    }

    // Réseaux sociaux
    const socials = Array.isArray(config.socials)
      ? config.socials
      : [];

    const socialMarkup = socials
      .filter((social) => validExternalUrl(social.url))
      .map((social) => `
        <a
          class="social-btn"
          href="${escapeHTML(validExternalUrl(social.url))}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeHTML(social.name)}"
          title="${escapeHTML(social.name)}"
        >
          ${SOCIAL_ICONS[social.icon] || escapeHTML(social.name?.[0] || "")}
        </a>
      `)
      .join("");

    const heroSocials = document.getElementById("hero-socials");
    const contactSocials = document.getElementById("contact-socials");

    if (heroSocials) {
      heroSocials.innerHTML = socialMarkup;
    }

    if (contactSocials) {
      let contactMarkup = socialMarkup;

      // WhatsApp : affiché uniquement dans Contact
      const whatsappUrl = getWhatsAppUrl();

      if (whatsappUrl) {
        contactMarkup += `
          <a
            class="social-btn whatsapp-btn"
            href="${escapeHTML(whatsappUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Me contacter sur WhatsApp"
            title="Me contacter sur WhatsApp"
          >
            ${WHATSAPP_ICON}
          </a>
        `;
      }

      contactSocials.innerHTML = contactMarkup;
    }

    // Stack technique
    const stackBento = document.getElementById("stack-bento");

    if (stackBento && Array.isArray(config.stackCategories)) {
      stackBento.innerHTML = config.stackCategories
        .map((category) => `
          <article class="stack-card reveal" data-accent="${escapeHTML(category.accent)}">
            <div class="stack-card-top">
              <span class="stack-num">${escapeHTML(category.badge)} / STACK</span>
            </div>

            <h3 class="stack-title">${escapeHTML(category.title)}</h3>
            <p class="stack-subtitle">${escapeHTML(category.subtitle)}</p>

            <div class="stack-list">
              ${(category.items || [])
                .map((item) => `
                  <div class="stack-item">
                    <span class="stack-item-name">${escapeHTML(item.name)}</span>
                    <span class="stack-item-level">${escapeHTML(item.level)}</span>
                  </div>
                `)
                .join("")}
            </div>
          </article>
        `)
        .join("");
    }

    // Timelines (Parcours académique & Expériences)
    function renderTimeline(containerId, items) {
      const container = document.getElementById(containerId);
      if (!container || !Array.isArray(items)) return;

      container.innerHTML = items
        .map((item) => `
          <article class="timeline-item reveal">
            <div class="timeline-head">
              <h3 class="timeline-role">${escapeHTML(item.role)}</h3>
              <span class="timeline-period">${escapeHTML(item.period)}</span>
            </div>

            <span class="timeline-company">${escapeHTML(item.company)}</span>
            <p class="timeline-desc">${escapeHTML(item.description)}</p>

            <div class="timeline-highlights">
              ${(item.highlights || [])
                .map((highlight) => `<span>${escapeHTML(highlight)}</span>`)
                .join("")}
            </div>
          </article>
        `)
        .join("");
    }

    renderTimeline("academic-timeline", config.academicPath);
    renderTimeline("experience-timeline", config.experiences);
  }

  /* ============================================================
     4. PROJETS ET FILTRES
  ============================================================ */

  function renderProjects(filter = "all") {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const projects = Array.isArray(config.projects)
      ? config.projects
      : [];

    const list = filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

    if (!list.length) {
      grid.innerHTML = `
        <p class="projects-empty">
          Aucun projet disponible dans cette catégorie.
        </p>
      `;
      return;
    }

    grid.innerHTML = list
      .map((project) => {
        const coverUrl = validAssetUrl(project.image);

        return `
        <article class="project-card reveal is-visible">
          <div class="project-visual project-visual--${escapeHTML(project.theme)}${coverUrl ? " has-cover" : ""}">
            ${coverUrl ? `<img class="project-cover" src="${escapeHTML(coverUrl)}" alt="${escapeHTML(project.title)}" loading="lazy" />` : ""}

            <div class="project-visual-top">
              <span class="project-cat-badge">
                ${escapeHTML(project.categoryLabel)}
              </span>

              <span class="project-year">
                ${escapeHTML(project.year)}
              </span>
            </div>

            <div class="project-mockup" aria-hidden="true"${coverUrl ? " hidden" : ""}>
              <div class="mockup-bar">
                <span></span><span></span><span></span>
              </div>

              <div class="mockup-lines">
                <div class="mockup-block"></div>
                <div class="mockup-block"></div>
              </div>
            </div>
          </div>

          <div class="project-body">
            <h3 class="project-title">${escapeHTML(project.title)}</h3>

            <p class="project-summary">
              ${escapeHTML(project.summary)}
            </p>

            <div class="project-tags">
              ${(project.tags || [])
                .map((tag) => `
                  <span class="project-tag">${escapeHTML(tag)}</span>
                `)
                .join("")}
            </div>

            <div class="project-actions">
              <span class="project-metric-preview">
                ${escapeHTML(project.metrics?.[0] || "")}
              </span>

              <button
                class="btn-case-study"
                type="button"
                data-project-id="${escapeHTML(project.id)}"
              >
                <span>Étude de cas</span>

                <svg width="15" height="15" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M5 12h14M13 6l6 6-6 6"
                    stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll(".project-cover").forEach((img) => {
      img.addEventListener("error", () => {
        const visual = img.closest(".project-visual");
        const mockup = visual?.querySelector(".project-mockup");

        img.remove();
        if (visual) visual.classList.remove("has-cover");
        if (mockup) mockup.hidden = false;
      });
    });
  }

  /* ============================================================
     5. MODALE ÉTUDE DE CAS
  ============================================================ */

  function initProjectFiltersAndModal() {
    const pills = document.querySelectorAll(".filter-pill");

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((item) => {
          item.classList.remove("active");
          item.setAttribute("aria-selected", "false");
        });

        pill.classList.add("active");
        pill.setAttribute("aria-selected", "true");

        renderProjects(pill.getAttribute("data-filter") || "all");
      });
    });

    const modal = document.getElementById("project-modal");
    const modalBody = document.getElementById("modal-body");
    const modalClose = document.getElementById("modal-close");
    const projectsGrid = document.getElementById("projects-grid");

    function closeModal() {
      if (!modal) return;

      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }

    function openProjectModal(projectId) {
      const projects = Array.isArray(config.projects)
        ? config.projects
        : [];

      const project = projects.find(
        (item) => String(item.id) === String(projectId)
      );

      if (!project || !modal || !modalBody) return;

      const demoUrl = validExternalUrl(project.demoUrl);
      const repoUrl = validExternalUrl(project.repoUrl);

      const contactUrl = getWhatsAppUrl(
        `Bonjour, je souhaite discuter d'un projet similaire à ${project.title}.`
      );

      let footerLinks = "";

      if (contactUrl) {
        footerLinks += `
          <a
            href="${escapeHTML(contactUrl)}"
            class="btn btn-primary btn-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Discuter sur WhatsApp
          </a>
        `;
      }

      if (demoUrl) {
        footerLinks += `
          <a
            href="${escapeHTML(demoUrl)}"
            class="btn btn-outline btn-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir le projet
          </a>
        `;
      }

      if (repoUrl) {
        footerLinks += `
          <a
            href="${escapeHTML(repoUrl)}"
            class="btn btn-outline btn-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Code &amp; GitHub
          </a>
        `;
      }

      modalBody.innerHTML = `
        <span class="modal-eyebrow">
          ${escapeHTML(project.categoryLabel)} • ${escapeHTML(project.year)}
        </span>

        <h3 class="modal-title" id="modal-title">
          ${escapeHTML(project.title)}
        </h3>

        <div class="modal-metrics">
          ${(project.metrics || [])
            .map((metric) => `<span>${escapeHTML(metric)}</span>`)
            .join("")}
        </div>

        <div class="modal-section">
          <h4>Contexte &amp; Défi</h4>
          <p>${escapeHTML(project.challenge)}</p>
        </div>

        <div class="modal-section">
          <h4>Architecture &amp; Solution</h4>
          <p>${escapeHTML(project.solution)}</p>
        </div>

        <div class="modal-section">
          <h4>Stack utilisée</h4>

          <div class="project-tags"
            style="margin-top:0.5rem; margin-bottom:0;">
            ${(project.tags || [])
              .map((tag) => `
                <span class="project-tag">${escapeHTML(tag)}</span>
              `)
              .join("")}
          </div>
        </div>

        ${
          footerLinks
            ? `<div class="modal-footer-links">${footerLinks}</div>`
            : ""
        }
      `;

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }

    if (projectsGrid) {
      projectsGrid.addEventListener("click", (event) => {
        const button = event.target.closest("[data-project-id]");

        if (button) {
          openProjectModal(button.getAttribute("data-project-id"));
        }
      });
    }

    if (modalClose) {
      modalClose.addEventListener("click", closeModal);
    }

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModal();
    });
  }

  /* ============================================================
     6. NAVIGATION ET SCROLL
  ============================================================ */

  function initNavigationAndScroll() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");

    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    function onScroll() {
      const y = window.scrollY;

      if (header) {
        header.classList.toggle("is-scrolled", y > 24);
      }

      let currentId = "accueil";

      sections.forEach((section) => {
        const top = section.offsetTop - 160;

        if (y >= top) currentId = section.id;
      });

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${currentId}`
        );
      });
    }

    window.addEventListener("scroll", onScroll, {
      passive: true
    });

    onScroll();

    // Menu mobile
    if (menuToggle && mobileDrawer) {
      const toggleDrawer = (forceClose = false) => {
        const isOpen = forceClose
          ? false
          : !mobileDrawer.classList.contains("is-open");

        mobileDrawer.classList.toggle("is-open", isOpen);
        menuToggle.classList.toggle("is-open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
      };

      menuToggle.addEventListener("click", () => {
        toggleDrawer();
      });

      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          toggleDrawer(true);
        });
      });
    }

    // Scroll reveal
    const revealEls = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -30px 0px"
        }
      );

      revealEls.forEach((element) => {
        observer.observe(element);
      });
    } else {
      revealEls.forEach((element) => {
        element.classList.add("is-visible");
      });
    }
  }

  /* ============================================================
     7. CURSEUR ET BOUTONS MAGNÉTIQUES
  ============================================================ */

  function initCursorAndMagnetic() {
    const glow = document.getElementById("cursor-glow");

    if (
      glow &&
      window.matchMedia("(hover: hover)").matches
    ) {
      window.addEventListener(
        "mousemove",
        (event) => {
          glow.style.opacity = "1";
          glow.style.left = `${event.clientX}px`;
          glow.style.top = `${event.clientY}px`;
        },
        { passive: true }
      );
    }

    document.querySelectorAll(".magnetic").forEach((button) => {
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();

        const dx =
          (event.clientX - (rect.left + rect.width / 2)) * 0.18;

        const dy =
          (event.clientY - (rect.top + rect.height / 2)) * 0.18;

        button.style.transform = `translate(${dx}px, ${dy}px)`;
      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  }

  /* ============================================================
     8. HORLOGE
  ============================================================ */

  function initLiveClock() {
    const clockEl = document.getElementById("live-clock");
    if (!clockEl) return;

    function updateClock() {
      const now = new Date();

      clockEl.textContent = now.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    }

    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ============================================================
     9. CONTACT ET COPIE EMAIL
  ============================================================ */

  function initContactAndCopy() {
    const copyHero = document.getElementById("copy-email-hero");
    const copyContact = document.getElementById("copy-email-contact");

    if (copyHero) {
      copyHero.addEventListener("click", copyEmail);
    }

    if (copyContact) {
      copyContact.addEventListener("click", copyEmail);
    }
  }

  /* ============================================================
     10. INITIALISATION
  ============================================================ */

  hydrateContent();

  renderProjects("all");

  initProjectFiltersAndModal();

  initNavigationAndScroll();

  initCursorAndMagnetic();

  initLiveClock();

  initContactAndCopy();

  if (typeof window.initHeroBackground === "function") {
    window.initHeroBackground();
  }

  runIntroSequence();

})();
