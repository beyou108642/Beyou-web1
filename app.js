import { initRevealObserver, initCounters } from "./animations.js";
import { initParticles } from "./particles.js";
import { saveContactSubmission, saveNewsletter, validateEmail } from "./supabase.js";

const newsItems = [
  {
    title: "BE YOU Launches Advanced SmileScan Program",
    date: "May 2026",
    excerpt: "New AI-assisted screening helps detect cavities and gum risks earlier during routine visits."
  },
  {
    title: "Digital Dentistry Protocol Expanded",
    date: "Apr 2026",
    excerpt: "3D imaging and precision planning now integrated across restorative and orthodontic services."
  },
  {
    title: "Patient Dashboard Experience Updated",
    date: "Mar 2026",
    excerpt: "Clear treatment visuals and progress tracking improve communication and confidence."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  // Give the interface a small boot sequence before revealing the page.
  setTimeout(() => {
    document.getElementById("loader")?.classList.add("hidden");
  }, 900);

  initRevealObserver();
  initCounters();
  initParticles(document.getElementById("particleCanvas"));
  initParallax();
  initCursorGlow();
  initNavbar();
  initNewsCards();
  initForms();
  initTestimonials();
  setYear();
});

function initNavbar() {
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  const nav = document.getElementById("siteNav");
  const menuBtn = document.getElementById("mobileMenuBtn");

  menuBtn?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!nav || !menuBtn) return;
    if (!nav.contains(event.target) && !menuBtn.contains(event.target)) {
      nav.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === id));
      });
    },
    { threshold: 0.6 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initParallax() {
  const scene = document.getElementById("parallaxScene");
  if (!scene) return;

  window.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 12;
    const y = (event.clientY / window.innerHeight - 0.5) * 12;
    scene.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
}

function initCursorGlow() {
  const cursor = document.getElementById("cursorGlow");
  if (!cursor) return;

  window.addEventListener("mousemove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
}

function initNewsCards() {
  const newsGrid = document.getElementById("newsGrid");
  if (!newsGrid) return;

  newsGrid.innerHTML = newsItems
    .map(
      (item) => `
      <article class="news-card glass reveal">
        <p class="news-meta">${item.date}</p>
        <h3>${item.title}</h3>
        <p>${item.excerpt}</p>
      </article>
    `
    )
    .join("");

  // News cards are generated at runtime, so we reveal them immediately.
  document.querySelectorAll("#newsGrid .reveal").forEach((card) => {
    card.classList.add("in-view");
  });
}

function initForms() {
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterMessage = document.getElementById("newsletterMessage");
  const contactForm = document.getElementById("contactForm");
  const contactMessage = document.getElementById("contactMessage");

  newsletterForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    newsletterMessage.classList.remove("error");
    const formData = new FormData(newsletterForm);
    const email = String(formData.get("email") || "").trim();

    if (!validateEmail(email)) {
      newsletterMessage.textContent = "Please enter a valid email address.";
      newsletterMessage.classList.add("error");
      return;
    }

    try {
      // Persists subscriber data into Supabase table: newsletter_subscribers.
      await saveNewsletter(email);
      newsletterForm.reset();
      newsletterMessage.textContent = "Subscribed successfully.";
    } catch (error) {
      newsletterMessage.textContent = error.message;
      newsletterMessage.classList.add("error");
    }
  });

  contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    contactMessage.classList.remove("error");
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !message || !validateEmail(email)) {
      contactMessage.textContent = "Please complete all fields with valid information.";
      contactMessage.classList.add("error");
      return;
    }

    try {
      // Persists contact inquiry into Supabase table: contacts.
      await saveContactSubmission({ name, email, message });
      contactForm.reset();
      contactMessage.textContent = "Message sent successfully.";
    } catch (error) {
      contactMessage.textContent = error.message;
      contactMessage.classList.add("error");
    }
  });
}

function initTestimonials() {
  const cards = [...document.querySelectorAll(".testimonial")];
  if (!cards.length) return;
  let current = 0;

  setInterval(() => {
    cards[current].classList.remove("active");
    current = (current + 1) % cards.length;
    cards[current].classList.add("active");
  }, 3800);
}

function setYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}
