document.addEventListener("DOMContentLoaded", () => {
  // ========== MOT DE PASSE ==========
  const passwordScreen = document.getElementById("password-screen");
  const passwordForm = document.getElementById("passwordForm");
  const passwordInput = document.getElementById("passwordInput");
  const passwordError = document.getElementById("passwordError");

  // Focus automatique sur le champ
  passwordInput.focus();

  passwordForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const saisie = passwordInput.value.trim();

    if (saisie === CONFIG.motDePasse) {
      // Mot de passe correct
      passwordScreen.classList.add("hidden");

      // On peut aussi supprimer complètement l'écran après l'animation
      setTimeout(() => {
        passwordScreen.remove();
      }, 700);
    } else {
      // Mot de passe incorrect
      passwordError.classList.add("show");
      passwordInput.value = "";
      passwordInput.focus();

      // Cache le message d'erreur après 2,5 secondes
      setTimeout(() => {
        passwordError.classList.remove("show");
      }, 2500);
    }
  });

  // Injection config
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (key === "title") {
      document.title = `Joyeux Anniversaire ${CONFIG.prenom} ✨`;
    } else if (CONFIG[key]) {
      el.textContent = CONFIG[key];
    }
  });

  // Galerie (images + vidéos)
  const galerieEl = document.getElementById("galerie");
  if (galerieEl) {
    galerieEl.innerHTML = CONFIG.galerie
      .map((item) => {
        if (item.type === "video") {
          return `
            <video
              class="g-media reveal"
              src="${item.src}"
              ${item.poster ? `poster="${item.poster}"` : ""}
              controls
              playsinline
              preload="metadata" 
              aria-label="${item.alt || "Vidéo"}"
            ></video>
          `;
        }
        // Image par défaut
        return `
          <img
            class="g-media reveal"
            src="${item.src}"
            alt="${item.alt || "Souvenir"}"
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800'"
          />
        `;
      })
      .join("");
  }

  // Pastilles tenue
  const dotsEl = document.getElementById("dots");
  if (dotsEl) {
    dotsEl.innerHTML = CONFIG.couleursTenue
      .map(
        (c) =>
          `<span class="dot" style="background:${c.code}" title="${c.nom}"></span>`,
      )
      .join("");
  }

  // Étoiles
  const starsBox = document.getElementById("stars");
  if (starsBox) {
    const emojis = ["✦", "⭐", "★", "✧", "✧", "★", "⭐", "✦"];
    for (let i = 0; i < 30; i++) {
      const s = document.createElement("span");
      s.className = "star";
      s.textContent = emojis[i % emojis.length];
      s.style.left = Math.random() * 92 + "%";
      s.style.top = Math.random() * 80 + "%";
      s.style.fontSize = 0.8 + Math.random() * 1.2 + "rem";
      starsBox.appendChild(s);
    }
  }

  // Ouverture enveloppe
  const envWrap = document.getElementById("envWrap");
  const envScreen = document.getElementById("envelope-screen");
  const openBtn = document.getElementById("openBtn");

  if (openBtn && envWrap && envScreen) {
    openBtn.addEventListener("click", () => {
      envWrap.classList.add("open");
      if (starsBox) starsBox.classList.add("show");

      setTimeout(() => {
        envScreen.classList.add("out");
        document.getElementById("hero")?.classList.add("visible");
      }, 1500);
    });
  }

  // Typewriter
  const typeEl = document.getElementById("typewriter");
  if (typeEl && CONFIG.texteMachine) {
    const texte = CONFIG.texteMachine;
    let i = 0;
    function ecrire() {
      if (i < texte.length) {
        typeEl.textContent += texte[i];
        i++;
        setTimeout(ecrire, 400);
      }
    }
    setTimeout(ecrire, 2000);
  }

  // Reveal + animation des mots
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");

        if (e.target.classList.contains("words") && !e.target.dataset.done) {
          e.target.dataset.done = "1";
          const words = e.target.textContent.split(" ");
          e.target.innerHTML = words
            .map(
              (w, idx) =>
                `<span style="transition-delay:${idx * 0.07}s">${w}&nbsp;</span>`,
            )
            .join("");
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
