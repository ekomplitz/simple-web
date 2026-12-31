// Tahun footer otomatis mengikuti tahun saat ini.
document.getElementById("year").textContent = new Date().getFullYear();

// Tambahkan interaksi kecil saat kartu sosial diklik.
// Link akun masih berupa "#" sampai lu menggantinya dengan URL asli.
document.querySelectorAll(".social-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (card.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Link akun ini belum diisi. Edit URL-nya di file index.html dulu ya!");
    }
  });
});


/* =================================
   SCROLL REVEAL
================================= */

const revealElements = document.querySelectorAll(
  ".section, .interests-section, .social-card, .interest-card, .footer"
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}

/* =================================
   BACK TO TOP
================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 350);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* Refresh Lucide icons if the library is loaded */
if (window.lucide) {
  window.lucide.createIcons();
}

// SCROLL PROGRESS

const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? window.scrollY / scrollable
    : 0;

  scrollProgress.style.transform = `scaleX(${progress})`;
}

window.addEventListener("scroll", updateScrollProgress, {
  passive: true
});

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();

// CUSTOM CURSOR GLOW

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}

// MAGNETIC HOVER EFFECT

const magneticElements = document.querySelectorAll(
  ".primary-link, .social-card"
);

const canUseMagnetic =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canUseMagnetic) {
  magneticElements.forEach((element) => {
    element.addEventListener("mousemove", (e) => {
      const rect = element.getBoundingClientRect();

      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);

      element.style.translate =
        `${x * 0.10}px ${y * 0.10}px`;
    });

    element.addEventListener("mouseleave", () => {
      element.style.translate = "0 0";
    });
  });
}

// INTERACTIVE GLASS SPOTLIGHT

const glassPanels = document.querySelectorAll(".glass-panel");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

  glassPanels.forEach((panel) => {
    panel.addEventListener("mousemove", (e) => {
      const rect = panel.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      panel.style.setProperty("--mouse-x", `${x}px`);
      panel.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

// 3D TILT EFFECT

const tiltCards = document.querySelectorAll(
  ".experience-card, .interest-card"
);

const canTilt =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canTilt) {
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateX = (0.5 - y) * 8;
      const rotateY = (x - 0.5) * 8;

      card.style.transform =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      
      card.style.setProperty("--glare-x", `${x * 100}%`);
      card.style.setProperty("--glare-y", `${y * 100}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// COSMIC PARALLAX BACKGROUND

const starfield = document.querySelector(".starfield");
const ambientLayers = document.querySelectorAll(".ambient");

const canParallax =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canParallax) {
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);

    if (starfield) {
      starfield.style.transform =
        `translate(${x * -10}px, ${y * -10}px)`;
    }

    ambientLayers.forEach((layer, index) => {
      const depth = (index + 1) * 8;

      layer.style.transform =
        `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

  window.addEventListener("mouseleave", () => {
    if (starfield) starfield.style.transform = "";

    ambientLayers.forEach((layer) => {
      layer.style.transform = "";
    });
  });
}

// FLOATING COSMIC PARTICLES

const particleContainer = document.getElementById("floatingParticles");

const particleMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (particleContainer && !particleMotion) {
  const particleCount = 28;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");

    particle.className = "floating-particle";

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${12 + Math.random() * 18}s`;
    particle.style.animationDelay = `${-Math.random() * 25}s`;

    const size = 2 + Math.random() * 2;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particleContainer.appendChild(particle);
  }
}

// TYPING ROLE ANIMATION

const typingRole = document.getElementById("typingRole");

if (typingRole) {
  const roles = [
    "IT Support",
    "D3 Graduate",
    "Always Learning",
    "Gamer"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeRole() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
      typingRole.textContent =
        currentRole.substring(0, charIndex + 1);

      charIndex++;

      if (charIndex === currentRole.length) {
        deleting = true;
        setTimeout(typeRole, 1800);
        return;
      }
    } else {
      typingRole.textContent =
        currentRole.substring(0, charIndex - 1);

      charIndex--;

      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(typeRole, deleting ? 65 : 110);
  }

  typeRole();
}
