(() => {
  "use strict";
  const ready = () => {
    const body = document.body;
    if (!body || body.dataset.siteEnhancements === "ready") return;
    body.dataset.siteEnhancements = "ready";

    const progress = document.createElement("div");
    progress.id = "site-progress";
    progress.setAttribute("aria-hidden", "true");
    body.prepend(progress);

    const top = document.createElement("button");
    top.id = "back-to-top";
    top.type = "button";
    top.textContent = "↑";
    top.setAttribute("aria-label", "Revenir en haut de page");
    body.append(top);
    top.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));

    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + "%";
      top.classList.toggle("visible", window.scrollY > 420);
    };
    window.addEventListener("scroll", updateScroll, {passive:true});
    window.addEventListener("resize", updateScroll);
    updateScroll();

    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".sommaire a[href], .lab-nav a[href]").forEach(link => {
      const target = link.getAttribute("href").split("#")[0].split("/").pop();
      if (target && target === current) {
        link.setAttribute("aria-current", "page");
      }
    });

    if (!body.querySelector(".site-footer")) {
      const footer = document.createElement("footer");
      footer.className = "site-footer";
      footer.innerHTML = '<div class="site-footer__inner"><div><strong>Catamaran — Aéro &amp; Hydro</strong><p>Comprendre les forces qui font avancer un multicoque.</p></div><p><a href="index.html">Accueil</a> · <a href="aero.html">Aéro</a> · <a href="hydro.html">Hydro</a> · <a href="meteo.html">Météo</a> · <a href="studio.html">Simulation</a></p></div>';
      body.append(footer);
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready, {once:true});
  else ready();
})();