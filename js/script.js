document.addEventListener('DOMContentLoaded', () => {
  /* ---- Tahun otomatis di footer ---- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Mobile menu toggle ---- */
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.remove("open"));
    });
  }

  /* ---- Navbar berubah saat scroll ---- */
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    });
  }

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    /* ---- Highlight nav-link aktif sesuai section yang terlihat ---- */
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + entry.target.id,
              );
            });
          }
        });
      },
      { threshold: 0.5 },
    );
    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    // fallback: langsung tampilkan semua kalau browser tidak dukung IntersectionObserver
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---- GPA ring animation on scroll ---- */
  const gpaRing = document.querySelector(".gpa-ring");
  if (gpaRing) {
    const gpaPct = gpaRing.dataset.gpa || 0;
    gpaRing.style.setProperty("--gpa-pct", gpaPct);
    if ("IntersectionObserver" in window) {
      const gpaObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              gpaObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 },
      );
      gpaObserver.observe(gpaRing);
    } else {
      gpaRing.classList.add("in-view");
    }
  }

  /* ---- Flip certification cards (click + keyboard) ---- */
  document.querySelectorAll(".cert-card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.classList.toggle("flipped");
      }
    });
  });
});
