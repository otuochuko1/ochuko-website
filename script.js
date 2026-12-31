// ============================================================================
// Ochuko Portfolio — Interactions
// ============================================================================

const PROJECT_DETAILS = {
  kudipay: {
    tag: "Business Website",
    title: "KudiPay Business",
    description:
      "A clean, high-trust fintech marketing website inspired by modern African business platforms, designed to clarify product value in seconds.",
    highlights: [
      "Hero split layout with crisp visual metrics preview",
      "Fast-loading semantic HTML5 & modern CSS architecture",
      "Mobile-first responsive navigation and merchant onboarding CTA"
    ],
    stack: ["HTML5", "CSS3", "JavaScript"]
  },
  swiftledger: {
    tag: "Web App",
    title: "SwiftLedger Dashboard",
    description:
      "A responsive frontend dashboard built for small businesses to track invoices, cashflow summaries, and monthly activity clearly.",
    highlights: [
      "Modular sidebar layout that adapts smoothly on mobile",
      "Interactive category tabs and clean summary KPI cards",
      "Accessible color contrast and keyboard-friendly controls"
    ],
    stack: ["React", "CSS Grid", "REST API"]
  },
  zuri: {
    tag: "Landing Page",
    title: "Zuri Logistics",
    description:
      "A conversion-focused launch landing page for a fast delivery startup, built with punchy headlines, clean cards, and clear quote CTAs.",
    highlights: [
      "Clear value proposition above the fold on desktop and mobile",
      "Lightweight animations with zero heavy libraries",
      "Ready to deploy directly on GitHub Pages or Vercel"
    ],
    stack: ["HTML5", "Modern CSS", "JavaScript"]
  },
  naijacloud: {
    tag: "Business Website",
    title: "NaijaCloud Studio",
    description:
      "A sleek agency website showcasing services, process steps, and client enquiries in a crisp navy-and-blue visual system.",
    highlights: [
      "Strong dark/light section rhythm for easy scanning",
      "Reusable card system for services and case studies",
      "Validated contact form with instant user feedback"
    ],
    stack: ["HTML5", "Tailwind CSS", "JavaScript"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Update footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Sticky header elevation
  const header = document.getElementById("siteHeader");
  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // Project filter tabs
  const tabs = document.querySelectorAll(".filter-tab");
  const cards = document.querySelectorAll(".project-card");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Project details modal
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalDone = document.getElementById("modalDone");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalList = document.getElementById("modalList");
  const modalStack = document.getElementById("modalStack");

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.project;
      const data = PROJECT_DETAILS[key];
      if (!data || !modal) return;

      modalTag.textContent = data.tag;
      modalTitle.textContent = data.title;
      modalDescription.textContent = data.description;
      modalList.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
      modalStack.innerHTML = data.stack.map((tech) => `<span>${tech}</span>`).join("");

      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalDone) modalDone.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  // Copy email button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyHint = document.getElementById("copyHint");
  const emailAddress = "hello@ochuko.dev";

  if (copyEmailBtn && copyHint) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailAddress);
        copyHint.textContent = `Copied ${emailAddress} to your clipboard.`;
      } catch {
        copyHint.textContent = `Email: ${emailAddress}`;
      }
      setTimeout(() => {
        copyHint.textContent = "";
      }, 3500);
    });
  }

  // Contact form handling (client-side preview)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please fill in your name, email, and project details.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }

      formStatus.className = "form-status success";
      formStatus.textContent = `Thanks ${name}! Your message is ready — connect Formspree or mailto to receive live submissions.`;
      contactForm.reset();
    });
  }

  // Scroll reveal animation
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
});
