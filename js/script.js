/* =====================================================
   EDIT YOUR DATA HERE (sections 1-5). Replace SAMPLE items
   with your real achievements, projects and certificates.
   ===================================================== */

// ---- 1. Skills: [name, level 0-100]. Remove any you haven't learned ----
const skills = {
  "Programming Languages": [["C", 40], ["Python", 35], ["Java", 20], ["JavaScript", 30]],
  "Web Development": [["HTML", 55], ["CSS", 45], ["JavaScript (Web)", 30]],
  "CS Fundamentals": [["Data Structures & Algorithms", 15], ["Object-Oriented Programming", 20], ["DBMS", 15], ["Computer Networks", 10], ["Operating Systems", 10]],
  "Tools & Platforms": [["Git & GitHub", 25], ["VS Code", 60], ["MySQL", 15], ["Linux basics", 15]]
};

// ---- 2. Achievements (SAMPLES - replace with genuine ones) ----
const achievements = [
  { cat: "Academic", title: "Sample: Semester Result", desc: "Replace with a real result, topper rank or award.", date: "2026-27", link: "" },
  { cat: "Programming", title: "Sample: HackerRank Problems", desc: "Add how many problems you actually solved.", date: "2026-27", link: "https://www.hackerrank.com" },
  { cat: "Projects", title: "Sample: Personal Portfolio Website", desc: "This website. Describe what you learned.", date: "2026-27", link: "" },
  { cat: "Technical Events", title: "Sample: Workshop / Hackathon", desc: "Add an event you really attended.", date: "2026-27", link: "" },
  { cat: "Learning", title: "Sample: Online Course", desc: "Add an NPTEL or other course you completed.", date: "2026-27", link: "" },
  { cat: "Leadership", title: "Sample: Volunteering", desc: "Add a club or event where you helped.", date: "2026-27", link: "" }
];

// ---- 3. Projects (set github/demo to real URLs when ready) ----
const projects = [
  { title: "Personal Portfolio Website", desc: "A responsive portfolio with a cyberpunk theme.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" },
  { title: "Simple Calculator", desc: "Basic arithmetic calculator in the browser.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" },
  { title: "Student Record System", desc: "Add, view and delete student records.", tech: ["Python"], github: "#", demo: "#" },
  { title: "To-Do List App", desc: "Add, complete and remove daily tasks.", tech: ["JavaScript"], github: "#", demo: "#" },
  { title: "Library Management System", desc: "Track books and members with a database.", tech: ["Python", "MySQL"], github: "#", demo: "#" },
  { title: "Number Guessing Game", desc: "Guess the secret number in few tries.", tech: ["Python"], github: "#", demo: "#" },
  { title: "Tic-Tac-Toe Game", desc: "Two-player game on the web.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" }
];

// ---- 4. Certificates (SAMPLES) ----
const certs = [
  { title: "Sample: Programming Certificate", org: "Issuing organization", date: "Month Year" },
  { title: "Sample: Python Certificate", org: "Issuing organization", date: "Month Year" },
  { title: "Sample: Web Development Certificate", org: "Issuing organization", date: "Month Year" },
  { title: "Sample: Database Certificate", org: "Issuing organization", date: "Month Year" },
  { title: "Sample: Workshop Certificate", org: "Issuing organization", date: "Month Year" },
  { title: "Sample: Online Course Completion", org: "Issuing organization", date: "Month Year" }
];

// ---- 5. Activities timeline (SAMPLES) ----
const activities = [
  { date: "Month Year", title: "Sample: College Workshop", desc: "Describe what you did or learned." },
  { date: "Month Year", title: "Sample: Technical Seminar", desc: "Describe the topic." },
  { date: "Month Year", title: "Sample: Hackathon / Tech Fest", desc: "Describe your role." },
  { date: "Month Year", title: "Sample: Peer-Learning Session", desc: "Describe the session." }
];

// ---- Typing animation words ----
const roles = ["BCA Student", "Aspiring Developer", "Problem Solver", "Lifelong Learner"];

/* ================= HELPERS ================= */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const PH = (txt) => "https://placehold.co/400x220/171717/FF3131?text=" + encodeURIComponent(txt);

/* ============ POPUP ============ */
function openPopup(title, html) {
  const t = $("#modal-title");
  t.textContent = title; t.dataset.text = title;   // glitch text copy
  $("#modal-body").innerHTML = html;
  $("#modal").classList.add("open");
}
function closePopup() { $("#modal").classList.remove("open"); }
$("#modal-close").onclick = closePopup;
$("#modal").onclick = (e) => { if (e.target.id === "modal") closePopup(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePopup(); });

// Opens a link, or explains how to add one if it is still a placeholder
function goTo(url, label) {
  if (url && url !== "#") window.open(url, "_blank", "noopener");
  else openPopup(label, "<p>No link added yet. Open <b>js/script.js</b> and put your real URL here.</p>");
}

/* ============ BUILD SECTIONS FROM DATA ============ */
// Skills (with remove button)
function renderSkills() {
  const box = $("#skills-box");
  box.innerHTML = "";
  for (const group in skills) {
    if (skills[group].length === 0) continue;
    const div = document.createElement("div");
    div.className = "card skill-group";
    div.innerHTML = `<h3>${group}</h3>`;
    skills[group].forEach(([name, level], i) => {
      const row = document.createElement("div");
      row.className = "skill";
      row.innerHTML = `<div class="skill-head"><span>${name}</span><span>${level}% <button aria-label="Remove ${name}">&times;</button></span></div><div class="bar"><span data-w="${level}"></span></div>`;
      row.querySelector("button").onclick = () => { skills[group].splice(i, 1); renderSkills(); };
      div.appendChild(row);
    });
    box.appendChild(div);
  }
  setTimeout(() => $$(".bar span").forEach((b) => (b.style.width = b.dataset.w + "%")), 100);
}

// Achievements with category filter
function renderAchievements(filter = "All") {
  const cats = ["All", ...new Set(achievements.map((a) => a.cat))];
  $("#filters").innerHTML = cats.map((c) => `<button class="${c === filter ? "on" : ""}">${c}</button>`).join("");
  $$("#filters button").forEach((b) => (b.onclick = () => renderAchievements(b.textContent)));
  $("#ach-grid").innerHTML = "";
  achievements.filter((a) => filter === "All" || a.cat === filter).forEach((a) => {
    const c = document.createElement("article");
    c.className = "card";
    c.innerHTML = `<img src="${PH("Proof Image")}" alt="Proof placeholder for ${a.title}"><span class="meta">${a.cat} &bull; ${a.date}</span><h3>${a.title}</h3><p>${a.desc}</p><button class="btn small">View Details</button>${a.link ? '<button class="btn small" data-go>Link</button>' : ""}`;
    c.querySelector(".btn").onclick = () => openPopup(a.title, `<p class="meta">${a.cat} &bull; ${a.date}</p><p>${a.desc}</p><img src="${PH("Certificate / Proof")}" alt="Proof placeholder">`);
    const g = c.querySelector("[data-go]"); if (g) g.onclick = () => goTo(a.link, a.title);
    $("#ach-grid").appendChild(c);
  });
}

// Projects
function renderProjects() {
  projects.forEach((p) => {
    const c = document.createElement("article");
    c.className = "card";
    c.innerHTML = `<img src="${PH(p.title)}" alt="${p.title} preview placeholder"><h3>${p.title}</h3><p>${p.desc}</p>${p.tech.map((t) => `<span class="chip">${t}</span>`).join("")}<div><button class="btn small">GitHub</button><button class="btn small">Live Demo</button></div>`;
    const [g, d] = c.querySelectorAll("button");
    g.onclick = () => goTo(p.github, p.title + " - GitHub");
    d.onclick = () => goTo(p.demo, p.title + " - Live Demo");
    $("#proj-grid").appendChild(c);
  });
}

// Certificates (preview popup)
function renderCerts() {
  certs.forEach((s) => {
    const c = document.createElement("article");
    c.className = "card";
    c.innerHTML = `<img src="${PH("Certificate")}" alt="Certificate placeholder"><h3>${s.title}</h3><p class="muted">${s.org} &bull; ${s.date}</p><button class="btn small">View Certificate</button>`;
    c.querySelector("button").onclick = () => openPopup(s.title, `<p class="muted">${s.org} &bull; ${s.date}</p><img src="${PH("Your Certificate Here")}" alt="Certificate preview placeholder">`);
    $("#cert-grid").appendChild(c);
  });
}

// Activities timeline
function renderActivities() {
  $("#activity-line").innerHTML = activities.map((a) => `<li><span class="date">${a.date}</span><h3>${a.title}</h3><p>${a.desc}</p></li>`).join("");
}

renderSkills(); renderAchievements(); renderProjects(); renderCerts(); renderActivities();

/* ============ NAVBAR ============ */
$("#menu-btn").onclick = () => $("#menu").classList.toggle("open");
$$("#menu a").forEach((a) => (a.onclick = () => $("#menu").classList.remove("open")));

// Active link highlight + back-to-top button
const sections = $$("main section[id]");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  $$("#menu a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  $("#top-btn").classList.toggle("show", window.scrollY > 400);
});
$("#top-btn").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Dark / light mode
$("#theme-btn").onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
};

/* ============ SCROLL REVEAL ============ */
const observer = new IntersectionObserver((items) => items.forEach((i) => i.isIntersecting && i.target.classList.add("show")), { threshold: 0.1 });
$$(".reveal").forEach((el) => observer.observe(el));

/* ============ TYPING ANIMATION ============ */
let r = 0, ch = 0, del = false;
function type() {
  const word = roles[r];
  ch += del ? -1 : 1;
  $("#typed").textContent = word.slice(0, ch);
  let wait = del ? 50 : 100;
  if (!del && ch === word.length) { del = true; wait = 1400; }
  else if (del && ch === 0) { del = false; r = (r + 1) % roles.length; wait = 400; }
  setTimeout(type, wait);
}
type();

/* ============ HERO BUTTONS ============ */
$("#resume-btn").onclick = () => openPopup("Resume", "<p>Put your file <b>resume.pdf</b> in the project folder, then change this button to a link: <code>&lt;a href=\"resume.pdf\" download&gt;</code>.</p>");
$$("[data-link]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); goTo(GITHUB_LINKEDIN[a.dataset.link], a.dataset.link); }));
// Put your real profile URLs here:
const GITHUB_LINKEDIN = { GitHub: "#", LinkedIn: "#" };

/* ============ CUSTOM CURSOR + CLICK EFFECT ============ */
const dot = $("#cursor-dot"), ring = $("#cursor-ring");
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + "px"; dot.style.top = my + "px";
  ring.classList.toggle("big", !!e.target.closest("a, button, input, textarea, .card"));
});
(function follow() { // ring trails behind the dot smoothly
  rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
  ring.style.left = rx + "px"; ring.style.top = ry + "px";
  requestAnimationFrame(follow);
})();
document.addEventListener("click", (e) => {
  const s = document.createElement("div");
  s.className = "click-spark"; s.style.left = e.clientX - 5 + "px"; s.style.top = e.clientY - 5 + "px";
  document.body.appendChild(s); setTimeout(() => s.remove(), 600);
});

/* ============ CONTACT FORM VALIDATION ============ */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = [["#f-name", "Please enter your name."], ["#f-email", "Enter a valid email."], ["#f-subject", "Please add a subject."], ["#f-msg", "Message must be at least 10 characters."]];
  let ok = true;
  fields.forEach(([id, msg], i) => {
    const el = $(id), v = el.value.trim();
    let bad = !v;
    if (id === "#f-email") bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (id === "#f-msg") bad = v.length < 10;
    el.parentElement.nextElementSibling.textContent = bad ? msg : "";
    if (bad) ok = false;
  });
  if (ok) {
    openPopup("Form is valid", "<p>This site has no backend, so nothing was sent. To receive messages, connect a service like Formspree or use a mailto link.</p>");
    e.target.reset();
  }
});

// Welcome popup
setTimeout(() => openPopup("SYSTEM ONLINE", "<p>Welcome to my portfolio! Scroll down to explore.</p>"), 1200);
