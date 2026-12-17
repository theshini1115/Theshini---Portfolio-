/* =========================================================
   EDITABLE CONTENT
   Update the lists below; the page renders them for you.
   ========================================================= */

// Skills: level is 1 to 5 (placeholder values, set your own).
const SKILLS = [
  { name: "HTML",                icon: "fa-brands fa-html5",    level: 4 },
  { name: "CSS",                 icon: "fa-brands fa-css3-alt", level: 4 },
  { name: "JavaScript",          icon: "fa-brands fa-js",       level: 3 },
  { name: "C#",                  icon: "fa-solid fa-hashtag",   level: 3 },
  { name: "SQL",                 icon: "fa-solid fa-database",  level: 3 },
  { name: "Database Management", icon: "fa-solid fa-server",    level: 3 },
  { name: "UI/UX Design",        icon: "fa-solid fa-pen-ruler", level: 3 },
  { name: "Figma",               icon: "fa-brands fa-figma",    level: 3 },
  { name: "Git and GitHub",      icon: "fa-brands fa-github",   level: 3 },
];

// Projects: add "image" (e.g. "images/expense-tracker.png") to show a real screenshot.
// Leave "github" or "demo" empty ("") to hide that button.
const PROJECTS = [
  {
    name: "Expense Tracker Website",
    description: "Log income and spending in one place and see where your money goes with simple category summaries.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "images/moneyTracker.png",
    github: "https://github.com/theshini1115/Bloom-Expense-Tracker",
    demo: "https://github.com/theshini1115/Bloom-Expense-Tracker",
  },
  {
    name: "Shopping Cart Website",
    description: "An online storefront with product listings, a working cart and an order summary.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "images/Techzone.png",
    github: "https://github.com/theshini1115/TechZone",
    demo: "https://github.com/theshini1115/TechZone",
  },
  {
    name: "Mini Supermarket POS",
    description: "A simple and user-friendly web-based POS system designed to manage supermarket operations efficiently. It helps handle product management, stock monitoring, sales transactions, billing, and sales reports through a clean and responsive interface. Developed using HTML, CSS, and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "images/Pos.png",
    github: "https://github.com/theshini1115/Mini-supermarket-pos-frontend",
    demo: "https://github.com/theshini1115/Mini-supermarket-pos-frontend",
  },
  {
    name: "More projects coming soon",
    description: "I'm always building something new. Check my GitHub for what I'm working on.",
    tech: [],
    image: "images/Unifix.png",
    github: "https://github.com/theshini1115",
    demo: "",
    soon: true,
  },
];

/* =========================================================
   RENDERING
   ========================================================= */
document.documentElement.classList.add("js");

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

$("#skill-grid").innerHTML = SKILLS.map((s) => `
  <article class="skill reveal">
    <i class="${esc(s.icon)}" aria-hidden="true"></i>
    <h3>${esc(s.name)}</h3>
    <div class="dots" role="img" aria-label="Proficiency ${s.level} of 5">
      ${[1, 2, 3, 4, 5].map((n) => `<span class="${n <= s.level ? "on" : ""}" style="--i:${n}"></span>`).join("")}
    </div>
  </article>`).join("");

$("#project-grid").innerHTML = PROJECTS.map((p) => `
  <article class="project reveal${p.soon ? " soon" : ""}">
    <div class="shot">${p.image
      ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}" loading="lazy">`
      : `<i class="fa-regular fa-image" aria-hidden="true"></i><span>Project screenshot</span>`}</div>
    <div class="pbody">
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.description)}</p>
      ${p.tech.length ? `<ul class="chips">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      <div class="plinks">
        ${p.github ? `<a class="btn btn-ghost btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>` : ""}
        ${p.demo ? `<a class="btn btn-primary btn-sm" href="${esc(p.demo)}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo</a>` : ""}
      </div>
    </div>
  </article>`).join("");

/* =========================================================
   NAVIGATION
   ========================================================= */
const header = $(".site-header");
const nav = $("#nav");
const menuBtn = $(".menu-btn");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("#nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Highlight the nav link of the section in view
const links = $$("#nav a[href^='#']:not(.btn)");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach((s) => sectionObserver.observe(s));

/* =========================================================
   SCROLL REVEAL + SKILL METERS
   ========================================================= */
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    $$(".dots span.on", en.target).forEach((d) => d.classList.add("go"));
    obs.unobserve(en.target);
  });
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => revealObserver.observe(el));

/* =========================================================
   CONTACT FORM
   Opens the visitor's email app with the message filled in.
   (Swap this for Formspree, EmailJS or your own backend later.)
   ========================================================= */
const form = $("#contact-form");
const status = $("#form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let firstBad = null;
  $$("input, textarea", form).forEach((f) => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle("invalid", bad);
    f.setAttribute("aria-invalid", String(bad));
    if (bad && !firstBad) firstBad = f;
  });
  if (firstBad) {
    status.textContent = "Please fill in every field with a valid email address.";
    firstBad.focus();
    return;
  }
  const d = new FormData(form);
  const body = `${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`;
  window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(body)}`;
  status.textContent = "Opening your email app. Press send there to finish.";
  form.reset();
});

$("#year").textContent = new Date().getFullYear();







const snowContainer = document.getElementById("snow-container");

function createSnowflake() {
    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");
    snowflake.innerHTML = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = Math.random() * 12 + 8 + "px";
    snowflake.style.animationDuration = Math.random() * 5 + 5 + "s";

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 10000);
}

setInterval(createSnowflake, 200);
