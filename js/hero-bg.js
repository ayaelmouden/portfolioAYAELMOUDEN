/**
 * Fond spécial interactif pour la section Accueil (Home).
 * Combinaison d'un terrain topographique 3D en perspective,
 * de rubans lumineux et d'un champ magnétique réactif au curseur.
 */
window.initHeroBackground = function initHeroBackground() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroSection = document.getElementById("accueil");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let animId = null;
  let isVisible = true;

  // Coordonnées normalisées de la souris (-1..1) + position pixels lissée
  const pointer = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    px: -9999,
    py: -9999,
    active: false,
  };

  // Étoiles / particules d'ambiance en arrière-plan
  const ambientStars = [];
  const STAR_COUNT = 55;

  function seedStars() {
    ambientStars.length = 0;
    for (let i = 0; i < STAR_COUNT; i++) {
      ambientStars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.72,
        r: Math.random() * 1.4 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.9,
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = heroSection ? heroSection.clientWidth : window.innerWidth;
    height = heroSection ? heroSection.clientHeight : window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedStars();
  }

  function handlePointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;

    pointer.px = lx;
    pointer.py = ly;
    pointer.targetX = (lx / Math.max(width, 1)) * 2 - 1;
    pointer.targetY = (ly / Math.max(height, 1)) * 2 - 1;
    pointer.active = true;
  }

  function handlePointerLeave() {
    pointer.active = false;
    pointer.targetX = 0;
    pointer.targetY = 0;
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("mousemove", handlePointerMove, { passive: true });
  window.addEventListener("touchmove", handlePointerMove, { passive: true });
  document.addEventListener("mouseleave", handlePointerLeave);

  // Observer la visibilité du Hero pour économiser le CPU hors-écran
  if ("IntersectionObserver" in window && heroSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(heroSection);
  }

  function renderFrame(now) {
    if (!isVisible) {
      animId = requestAnimationFrame(renderFrame);
      return;
    }

    const time = reducedMotion ? 0 : now * 0.00075;

    // Lissage fluide de la position souris
    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;

    ctx.clearRect(0, 0, width, height);

    // 1. Halo subtil qui suit le curseur dans le fond
    if (pointer.active) {
      const glow = ctx.createRadialGradient(pointer.px, pointer.py, 0, pointer.px, pointer.py, 260);
      glow.addColorStop(0, "rgba(167, 139, 250, 0.14)");
      glow.addColorStop(0.45, "rgba(251, 113, 133, 0.06)");
      glow.addColorStop(1, "rgba(7, 6, 11, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    }

    // 2. Micro-étoiles scintillantes en partie haute
    for (let i = 0; i < ambientStars.length; i++) {
      const s = ambientStars[i];
      const alpha = 0.16 + 0.28 * Math.sin(time * s.speed * 2 + s.phase);
      ctx.fillStyle = `rgba(237, 230, 255, ${Math.max(0.05, alpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Grille topographique 3D en perspective
    const cols = width < 640 ? 22 : 38;
    const rows = width < 640 ? 18 : 26;
    const fov = 420;
    const horizonY = height * 0.44 + pointer.y * 18;
    const cameraX = pointer.x * 95;
    const gridWidth = 1750;
    const gridDepth = 1350;

    const projected = [];

    for (let r = 0; r < rows; r++) {
      const rowArr = [];
      const zNorm = r / (rows - 1);
      // Plus dense près de l'horizon, étiré vers l'avant
      const z = 140 + (1 - zNorm) * gridDepth;

      for (let c = 0; c < cols; c++) {
        const xNorm = c / (cols - 1) - 0.5;
        const worldX = xNorm * gridWidth - cameraX;

        // Onde organique à 2 octaves
        const wave1 = Math.sin(xNorm * 6.5 + time * 1.15 + zNorm * 4.2) * 34;
        const wave2 = Math.cos(xNorm * 11 - time * 0.9 + zNorm * 7.5) * 16;
        let worldY = 175 + wave1 + wave2;

        // Projection 3D -> 2D
        const scale = fov / (fov + z);
        const screenX = width * 0.5 + worldX * scale;
        let screenY = horizonY + worldY * scale;

        // Déformation magnétique douce autour du curseur
        let proximity = 0;
        if (pointer.active) {
          const dx = screenX - pointer.px;
          const dy = screenY - pointer.py;
          const dist = Math.hypot(dx, dy);
          if (dist < 200) {
            proximity = 1 - dist / 200;
            screenY -= proximity * proximity * 28;
          }
        }

        rowArr.push({
          x: screenX,
          y: screenY,
          zNorm,
          scale,
          proximity,
        });
      }
      projected.push(rowArr);
    }

    // Dessiner les courbes horizontales (rubans topographiques)
    for (let r = 0; r < rows; r++) {
      const row = projected[r];
      const depthAlpha = 0.04 + row[0].zNorm * 0.22;

      ctx.beginPath();
      for (let c = 0; c < cols; c++) {
        const pt = row[c];
        if (c === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }

      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, `rgba(167, 139, 250, ${(depthAlpha * 0.18).toFixed(3)})`);
      grad.addColorStop(0.35, `rgba(167, 139, 250, ${depthAlpha.toFixed(3)})`);
      grad.addColorStop(0.68, `rgba(251, 113, 133, ${depthAlpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(245, 158, 11, ${(depthAlpha * 0.22).toFixed(3)})`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = r % 4 === 0 ? 1.25 : 0.75;
      ctx.stroke();
    }

    // Dessiner les méridiens subtils et nœuds lumineux
    for (let c = 0; c < cols; c += 2) {
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        const pt = projected[r][c];
        if (r === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = "rgba(167, 139, 250, 0.065)";
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }

    // Points lumineux sur les intersections clés + réaction au curseur
    for (let r = 0; r < rows; r += 2) {
      for (let c = 0; c < cols; c += 2) {
        const pt = projected[r][c];
        const baseAlpha = 0.14 + pt.zNorm * 0.28;
        const boost = pt.proximity;

        if (boost > 0.05) {
          ctx.fillStyle = `rgba(251, 113, 133, ${(0.38 + boost * 0.62).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5 + boost * 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (r % 4 === 0 && c % 4 === 0) {
          ctx.fillStyle = `rgba(167, 139, 250, ${baseAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    if (!reducedMotion) {
      animId = requestAnimationFrame(renderFrame);
    }
  }

  resize();
  animId = requestAnimationFrame(renderFrame);

  return () => {
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("mousemove", handlePointerMove);
    window.removeEventListener("touchmove", handlePointerMove);
    document.removeEventListener("mouseleave", handlePointerLeave);
  };
}
