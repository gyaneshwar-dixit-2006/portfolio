document.getElementById("year").textContent = new Date().getFullYear();

// Typing role effect
const roles = ["Full-Stack Engineer", "AI/ML Builder", "HackIndia Participant", "Problem Solver"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const typedEl = document.getElementById("typed-role");

function typeLoop() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1500);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 75);
}
typeLoop();

// Interactive Terminal
const termForm = document.getElementById("term-form");
const termInput = document.getElementById("term-input");
const termOutput = document.getElementById("term-output");

const commands = {
  help: "Available: whoami, skills, projects, socials, clear",
  whoami: "Gyaneshwar Dixit — B.Tech CSE/AI @ NIET, Delhi/NCR",
  skills: "Python, JavaScript, TypeScript, C++, React, Node.js, FastAPI, ML",
  projects: "Scrolling to #projects...",
  socials: "GitHub: github.com/gyaneshwar-dixit-2006 | LinkedIn: in/gyaneshwar-dixit-46a973244"
};

termForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = termInput.value.trim();
  if (!raw) return;
  const cmd = raw.toLowerCase();

  if (cmd === "clear") {
    termOutput.innerHTML = "";
    termInput.value = "";
    return;
  }

  const cmdLine = document.createElement("div");
  cmdLine.className = "term-line";
  cmdLine.innerHTML = `<span class="prompt">$</span> ${raw}`;
  termOutput.appendChild(cmdLine);

  const resLine = document.createElement("div");
  resLine.className = "term-res";
  resLine.textContent = commands[cmd] || `command not found: ${cmd} (try 'help')`;
  termOutput.appendChild(resLine);

  if (cmd === "projects") {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  }

  termOutput.scrollTop = termOutput.scrollHeight;
  termInput.value = "";
});

// Mouse-tracking spotlight on cards
document.addEventListener("mousemove", (e) => {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Live GitHub Repositories with graceful fallback
const GITHUB_USER = "gyaneshwar-dixit-2006";
const projectsGrid = document.getElementById("projects-grid");
const ghStatus = document.getElementById("gh-status");

const fallbackProjects = [
  {
    name: "HackIndia AI Prototype",
    description: "Rapidly built AI-assisted web application developed during HackIndia.",
    language: "Python / JS",
    stargazers_count: 1,
    html_url: `https://github.com/${GITHUB_USER}`
  },
  {
    name: "Systems & Portfolio Engine",
    description: "Interactive technical portfolio with live GitHub sync, terminal & command palette.",
    language: "HTML / CSS / JS",
    stargazers_count: 1,
    html_url: `https://github.com/${GITHUB_USER}`
  },
  {
    name: "CS & AI Experiments",
    description: "Collection of algorithms, REST APIs, and machine learning mini-projects.",
    language: "Python",
    stargazers_count: 1,
    html_url: `https://github.com/${GITHUB_USER}`
  }
];

function renderProjects(repos) {
  projectsGrid.innerHTML = repos
    .map(
      (repo) => `
      <article class="project-card spotlight-card">
        <div>
          <a class="project-title" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
            ${repo.name} ↗
          </a>
          <p class="project-desc">${repo.description || "Open-source project on GitHub."}</p>
        </div>
        <div class="project-meta">
          <span class="lang-badge">${repo.language || "Code"}</span>
          <span>★ ${repo.stargazers_count ?? 0}</span>
        </div>
      </article>
    `
    )
    .join("");
}

async function loadGitHubRepos() {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`);
    if (!res.ok) throw new Error("GitHub API unavailable");
    const data = await res.json();
    const filtered = Array.isArray(data) ? data.filter((r) => !r.fork).slice(0, 6) : [];
    if (filtered.length > 0) {
      renderProjects(filtered);
      ghStatus.textContent = `Synced @${GITHUB_USER}`;
    } else {
      renderProjects(fallbackProjects);
      ghStatus.textContent = "Featured Showcase";
    }
  } catch {
    renderProjects(fallbackProjects);
    ghStatus.textContent = "Featured Showcase";
  }
}
loadGitHubRepos();

// Command Palette (Ctrl+K)
const cmdModal = document.getElementById("cmd-modal");
const cmdTrigger = document.getElementById("cmd-trigger");
const cmdInput = document.getElementById("cmd-input");
const cmdItems = Array.from(document.querySelectorAll("#cmd-list li"));

function openCmd() {
  cmdModal.hidden = false;
  cmdInput.value = "";
  cmdItems.forEach((li) => (li.style.display = "block"));
  cmdInput.focus();
}
function closeCmd() {
  cmdModal.hidden = true;
}
cmdTrigger.addEventListener("click", openCmd);
document.querySelector(".cmd-backdrop").addEventListener("click", closeCmd);
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmdModal.hidden ? openCmd() : closeCmd();
  } else if (e.key === "Escape" && !cmdModal.hidden) {
    closeCmd();
  }
});
cmdInput.addEventListener("input", () => {
  const q = cmdInput.value.toLowerCase();
  cmdItems.forEach((li) => {
    li.style.display = li.textContent.toLowerCase().includes(q) ? "block" : "none";
  });
});
cmdItems.forEach((li) => {
  li.addEventListener("click", () => {
    const action = li.dataset.action;
    const target = li.dataset.target;
    closeCmd();
    if (action === "scroll") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    } else if (action === "link") {
      window.open(target, "_blank", "noopener,noreferrer");
    }
  });
});

// Animated Constellation Canvas
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

for (let i = 0; i < 50; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 1.6 + 0.6
  });
}

function animateBg() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(34, 211, 238, 0.55)";
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dist = Math.hypot(p.x - q.x, p.y - q.y);
      if (dist < 135) {
        ctx.strokeStyle = `rgba(99, 102, 241, ${0.14 * (1 - dist / 135)})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateBg);
}
animateBg();
