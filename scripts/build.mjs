// Renders index.html from the JSON files in /data.
// Run `npm run build` after editing any data file, then commit index.html and assets/site.css.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const SITE_URL = "https://ahsin90.github.io";
// Cache-busting: the stylesheet URL changes whenever its content does, so browsers never use a stale copy.
const cssFile = new URL("../assets/site.css", import.meta.url);
const cssVersion = existsSync(cssFile) ? createHash("md5").update(readFileSync(cssFile)).digest("hex").slice(0, 8) : "dev";
const read = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"));

const skills = read("skills.json");
const experiences = read("experiences.json");
const projects = read("projects.json");
const certifications = read("certifications.json");
const education = read("education.json");

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const CAREER_START = 2012;
const yearsOfExperience = new Date().getFullYear() - CAREER_START;

// ---------- icons ----------
const icon = {
  mail: `<svg class="h-4 w-4" aria-hidden="true" fill="currentColor" viewBox="0 0 20 16"><path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z"/><path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z"/></svg>`,
  whatsapp: `<svg class="h-4 w-4" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 4a8 8 0 0 0-6.895 12.06l.569.718-.697 2.359 2.32-.648.379.243A8 8 0 1 0 12 4ZM2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.96 9.96 0 0 1-5.016-1.347l-4.948 1.382 1.426-4.829-.006-.007-.033-.055A9.958 9.958 0 0 1 2 12Z" clip-rule="evenodd"/><path d="M16.735 13.492c-.038-.018-1.497-.736-1.756-.83a1.008 1.008 0 0 0-.34-.075c-.196 0-.362.098-.49.291-.146.217-.587.732-.723.886-.018.02-.042.045-.057.045-.013 0-.239-.093-.307-.123-1.564-.68-2.751-2.313-2.914-2.589-.023-.04-.024-.057-.024-.057.005-.021.058-.074.085-.101.08-.079.166-.182.249-.283l.117-.14c.121-.14.175-.25.237-.375l.033-.066a.68.68 0 0 0-.02-.64c-.034-.069-.65-1.555-.715-1.711-.158-.377-.366-.552-.655-.552-.027 0 0 0-.112.005-.137.005-.883.104-1.213.311-.35.22-.94.924-.94 2.16 0 1.112.705 2.162 1.008 2.561l.041.06c1.161 1.695 2.608 2.951 4.074 3.537 1.412.564 2.081.63 2.461.63.16 0 .288-.013.4-.024l.072-.007c.488-.043 1.56-.599 1.804-1.276.192-.534.243-1.117.115-1.329-.088-.144-.239-.216-.43-.308Z"/></svg>`,
  github: `<svg class="h-4 w-4" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z" clip-rule="evenodd"/></svg>`,
  linkedin: `<svg class="h-4 w-4" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  calendar: `<svg class="h-3 w-3 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
  chevron: `<svg class="mt-1 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>`,
  external: `<svg class="h-3 w-3" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5h5v5M19 5l-9 9M17 14v5H5V7h5"/></svg>`,
};

const contact = {
  email: "ahsin.and@gmail.com",
  whatsapp: "https://wa.me/6285277808378",
  github: "https://github.com/ahsin90",
  linkedin: "https://www.linkedin.com/in/muhammad-ahsin/",
};

const contactButtons = `
  <div class="flex flex-wrap gap-2">
    <a href="mailto:${contact.email}" class="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-dark">${icon.mail} Email</a>
    <a href="${contact.whatsapp}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-[#1f9d55] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#18804a]">${icon.whatsapp} WhatsApp</a>
    <a href="${contact.linkedin}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-[#0a66c2] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#004182]">${icon.linkedin} LinkedIn</a>
    <a href="${contact.github}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-gray-500 hover:bg-gray-50">${icon.github} GitHub</a>
  </div>`;

// ---------- duration ----------
// Durations for "Present" roles are recomputed in the browser so they never go stale.
const parseDate = (val, isEnd) => {
  if (!val || val === "Present") {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  }
  const parts = String(val).split("/");
  if (parts.length === 2) return { year: +parts[1], month: +parts[0] };
  return { year: +parts[0], month: isEnd ? 12 : 1 };
};
const formatDuration = (start, end) => {
  const s = parseDate(start, false);
  const e = parseDate(end, true);
  const total = Math.max(1, (e.year - s.year) * 12 + (e.month - s.month) + 1);
  const y = Math.floor(total / 12);
  const m = total % 12;
  const out = [];
  if (y) out.push(`${y} ${y === 1 ? "yr" : "yrs"}`);
  if (m) out.push(`${m} ${m === 1 ? "mo" : "mos"}`);
  return out.join(" ");
};

// ---------- sections ----------
const sectionTitle = (bold, thin = "") =>
  `<h2 class="text-center text-3xl text-ink-soft md:text-4xl"><span class="font-bold">${bold}</span>${thin ? ` <span class="font-light">${thin}</span>` : ""}</h2>`;

const currentRoles = experiences.filter((e) => e.periodEnd === "Present");

const headerHtml = `
<section class="grid grid-cols-1 items-center gap-8 pt-28 md:grid-cols-3 md:gap-12 md:pt-32">
  <div class="mx-auto w-56 md:w-full">
    <img src="./images/me.webp" alt="Portrait of Muhammad Ahsin" width="640" height="624" fetchpriority="high" class="h-auto w-full" />
  </div>
  <div class="md:col-span-2">
    <h1 class="text-4xl font-light text-ink-soft md:text-5xl">Muhammad <span class="font-bold">Ahsin</span></h1>
    <p class="mt-2 text-lg font-semibold text-primary">Full-Stack Engineer · ${yearsOfExperience}+ years</p>
    <a href="#contact" class="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800 transition hover:bg-emerald-100">
      <span class="relative flex h-2.5 w-2.5" aria-hidden="true"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span></span>
      Open to full-time remote roles
    </a>
    <p class="mt-4 leading-relaxed text-ink-muted">
      Full-stack engineer building web applications since ${CAREER_START}. I design databases, build
      modern front-ends, implement core business logic and ship secure, scalable systems, with work
      spanning government, enterprise, nonprofit and education, from national e-signature integrations
      to a COVID-19 vaccine registration platform used by tens of thousands of people.
    </p>
    <p class="mt-3 leading-relaxed text-ink-muted">
      Currently working remotely as ${currentRoles
        .map((e) => {
          const freelance = /freelance/i.test(e.title);
          const role = (freelance ? "freelance " : "") + e.title.replace(/\s*\(.*\)/, "").toLowerCase();
          return `${/^[aeiou]/.test(role) ? "an" : "a"} ${esc(role)} at <strong class="text-ink">${esc(e.company)}</strong> (${esc(e.location)})`;
        })
        .join(" and ")}, and open to a full-time remote role as a senior full-stack or front-end engineer.
    </p>
    <p class="mt-4 text-sm text-ink-muted"><span class="font-semibold text-ink">Banda Aceh, Indonesia</span> · UTC+7</p>
    <div class="mt-5">${contactButtons}</div>
  </div>
</section>`;

const skillsHtml = `
<section id="skills" class="pt-20">
  ${sectionTitle("Technical", "Skills")}
  <p class="mt-2 text-center text-ink-muted">Technologies I use in production, chosen to fit each client's needs.</p>
  <div class="mt-8 divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white shadow-sm">
    ${skills
      .map(
        (group) => `
    <div class="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
      <h3 class="shrink-0 text-xs font-semibold uppercase tracking-wider text-ink-muted sm:w-32">${esc(group.category)}</h3>
      <ul class="flex flex-wrap gap-2">
        ${group.items
          .map(
            (s) => `<li class="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-sm text-ink"><img src="${esc(s.image)}" alt="" width="18" height="18" loading="lazy" class="h-[18px] w-[18px]" />${esc(s.name)}</li>`
          )
          .join("\n        ")}
      </ul>
    </div>`
      )
      .join("")}
  </div>
</section>`;

// Work arrangement badge: Remote / Hybrid / Onsite
const workTypes = {
  remote: {
    cls: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    // globe
    path: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2.5 3.5-5.5 3.5-9S14.5 5.5 12 3m0 18c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3M3.5 9h17M3.5 15h17",
  },
  hybrid: {
    cls: "bg-amber-50 text-amber-700 ring-amber-600/20",
    // arrows left-right
    path: "M7 7h13m0 0-4-4m4 4-4 4M17 17H4m0 0 4 4m-4-4 4-4",
  },
  onsite: {
    cls: "bg-sky-50 text-sky-700 ring-sky-600/20",
    // building
    path: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16m0 0h4V11a2 2 0 0 0-2-2h-2M4 21h12M8 7h4m-4 4h4m-4 4h4",
  },
};
const workTypeBadge = (type) => {
  const t = workTypes[String(type || "").toLowerCase().replace(/[^a-z]/g, "")];
  if (!t) return "";
  return `<span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${t.cls}"><svg class="h-3 w-3" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${t.path}"/></svg>${esc(type)}</span>`;
};

const experienceHtml = `
<section id="experience" class="pt-20">
  ${sectionTitle("Professional", "Experience")}
  <ol class="mt-8 flex flex-col gap-5">
    ${experiences
      .map((ex) => {
        const current = ex.periodEnd === "Present";
        return `
    <li class="rounded-xl border border-l-4 border-gray-200 ${current ? "border-l-primary" : "border-l-gray-300"} bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      <div class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 class="text-lg font-bold text-gray-900 sm:text-xl">${esc(ex.title)}</h3>
            ${workTypeBadge(ex.jobType)}
          </div>
          <p class="mt-0.5 text-sm font-medium text-primary">${esc(ex.company)} <span class="font-normal text-ink-muted">· ${esc(ex.location)}</span></p>
        </div>
        <span class="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${current ? "bg-primary/10 text-primary-dark" : "bg-gray-100 text-gray-600"}">
          ${icon.calendar} ${esc(ex.periodStart)} – ${esc(ex.periodEnd)}
          <span class="opacity-75">· <span${current ? ` data-start="${esc(ex.periodStart)}"` : ""}>${formatDuration(ex.periodStart, ex.periodEnd)}</span></span>
        </span>
      </div>
      <h4 class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Key Responsibilities</h4>
      <ul class="flex flex-col gap-1.5 text-sm text-gray-700">
        ${ex.duties.map((d) => `<li class="flex items-start gap-2">${icon.chevron}<span>${esc(d)}</span></li>`).join("\n        ")}
      </ul>
      <ul class="mt-4 flex flex-wrap gap-1.5 border-t border-gray-100 pt-3" aria-label="Tech stack">
        ${ex.stacks.map((s) => `<li class="rounded-md border border-gray-200 bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">${esc(s)}</li>`).join("")}
      </ul>
    </li>`;
      })
      .join("")}
  </ol>
</section>`;

const visitLink = (p) =>
  p.url
    ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-xs font-medium text-primary-dark hover:underline">Visit ${icon.external}<span class="sr-only"> ${esc(p.title)}</span></a>`
    : "";

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);
// Timeline periods, matching career phases so there are no empty gap years.
// A project lands in the period containing its start `year`; periods without projects are skipped.
const PERIODS = [
  { from: 2022, to: null },
  { from: 2019, to: 2021 },
  { from: 2015, to: 2018 },
  { from: 2012, to: 2014 },
];
const othersByPeriod = PERIODS.map((period) => ({
  label: `${period.from} – ${period.to ?? "Present"}`,
  list: others
    .filter((p) => p.year >= period.from && (period.to == null || p.year <= period.to))
    .sort((a, b) => b.year - a.year),
})).filter((g) => g.list.length);
const unplaced = others.filter((p) => !othersByPeriod.some((g) => g.list.includes(p)));
if (unplaced.length) throw new Error(`Projects outside every PERIOD: ${unplaced.map((p) => p.title).join(", ")}`);

// "2013" or, with an optional `yearEnd` in projects.json, "2012–2014".
const projectYears = (p) => (p.yearEnd && p.yearEnd !== p.year ? `${p.year}–${p.yearEnd}` : `${p.year}`);
const yearSpan = Math.min(...others.map((p) => p.year));

// Client monogram: initials + a stable colour per client.
const monogramColors = [
  "bg-cyan-100 text-cyan-800",
  "bg-violet-100 text-violet-800",
  "bg-amber-100 text-amber-800",
  "bg-rose-100 text-rose-800",
  "bg-emerald-100 text-emerald-800",
  "bg-indigo-100 text-indigo-800",
  "bg-orange-100 text-orange-800",
];
const clientOrder = [...new Set(projects.map((p) => p.client))];
const monogram = (client) => {
  const words = client.replace(/[^\p{L}\p{N}\s]/gu, "").split(/\s+/).filter((w) => w && !/^(and|of|the|for)$/i.test(w));
  const initials = words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2);
  const color = monogramColors[clientOrder.indexOf(client) % monogramColors.length];
  return `<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold uppercase ${color}" aria-hidden="true">${esc(initials)}</div>`;
};

const projectCard = (p) => `
        <article class="group flex flex-col rounded-xl border sm:[&:last-child:nth-child(odd)]:col-span-2 border-gray-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg">
          <div class="flex items-start gap-3">
            ${monogram(p.client)}
            <div class="min-w-0 flex-1">
              <h5 class="font-semibold leading-snug text-gray-900 transition-colors group-hover:text-primary-dark">${esc(p.title)}</h5>
              <p class="mt-0.5 flex min-w-0 items-center gap-1.5 text-xs text-ink-muted"><span class="shrink-0 rounded bg-gray-100 px-1.5 py-px font-medium text-gray-600">${projectYears(p)}</span><span class="truncate">${esc(p.client)} · ${esc(p.location)}</span></p>
            </div>
            ${
              p.url
                ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${esc(p.title)}" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 text-ink-muted transition hover:border-primary hover:bg-primary hover:text-white">${icon.external}</a>`
                : ""
            }
          </div>
              <p class="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-muted" data-clamp>${esc(p.description)}</p>
          <button type="button" class="mt-1 hidden self-start text-xs font-medium text-primary-dark hover:underline" aria-expanded="false">Read more</button>
        </article>`;

const projectsHtml = `
<section id="projects" class="pt-20">
  ${sectionTitle("Projects")}
  <p class="mt-2 text-center text-ink-muted">${projects.length} projects delivered for clients in ${new Set(projects.map((p) => p.location.split(",").pop().trim())).size} countries.</p>

  <h3 class="mt-8 text-xs font-semibold uppercase tracking-wider text-ink-muted">Featured</h3>
  <div class="mt-3 grid gap-4 md:grid-cols-2">
    ${featured
      .map(
        (p) => `
    <article class="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div class="flex items-start justify-between gap-3">
        <h4 class="font-bold text-gray-900">${esc(p.title)}</h4>
        <span class="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">${projectYears(p)}</span>
      </div>
      <p class="mt-1 text-sm font-medium text-primary-dark">${esc(p.client)} · ${esc(p.location)}</p>
      <p class="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">${esc(p.description)}</p>
      ${p.url ? `<div class="mt-4">${visitLink(p)}</div>` : ""}
    </article>`
      )
      .join("")}
  </div>

  <div class="mt-12 flex items-end justify-between gap-4">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-ink-muted">More projects</h3>
    <span class="text-xs text-ink-muted">${others.length} projects since ${yearSpan}</span>
  </div>
  <div class="relative mt-5">
    <div class="absolute bottom-4 left-[7px] top-2 w-px bg-gradient-to-b from-primary/60 via-gray-200 to-transparent" aria-hidden="true"></div>
    ${othersByPeriod
      .map(
        ({ label, list }) => `
    <div class="relative pb-10 pl-8 last:pb-0">
      <span class="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] border-white bg-primary shadow ring-1 ring-primary/30" aria-hidden="true"></span>
      <div class="mb-4 flex items-baseline gap-2">
        <h4 class="text-xl font-bold text-ink-soft">${label}</h4>
        <span class="text-xs text-ink-muted">${list.length} ${list.length === 1 ? "project" : "projects"}</span>
      </div>
      <div class="grid gap-3 sm:grid-cols-2">
        ${list.map(projectCard).join("")}
      </div>
    </div>`
      )
      .join("")}
  </div>
</section>`;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const formatMonth = (val) => {
  const [m, y] = String(val).split("/");
  return y ? `${MONTHS[+m - 1]} ${y}` : m;
};

const educationCards = education
  .map(
    (e) => `
    <article class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div class="flex items-start gap-4">
        <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-primary ring-1 ring-gray-200">
          <svg class="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>
        </div>
        <div class="min-w-0 flex-1">
          <h3 class="font-bold leading-snug text-gray-900">${esc(e.degree)}</h3>
          <p class="mt-1 text-sm text-ink-muted"><span class="font-medium text-primary-dark">${esc(e.school)}</span> · ${esc(e.location)}</p>
          ${e.field ? `<p class="mt-2 text-sm text-ink-muted">${esc(e.field)}</p>` : ""}
        </div>
      </div>
    </article>`
  )
  .join("");

const certificationsHtml = certifications.length || education.length
  ? `
<section id="certifications" class="pt-20">
  ${sectionTitle("Education &amp;", "Certifications")}
  <div class="mt-8 flex flex-col gap-4">
    ${educationCards}
    ${certifications
      .map(
        (c) => `
    <article class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      <div class="flex items-start gap-4">
        <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-50 ring-1 ring-gray-200">
          <img src="${esc(c.image)}" alt="" width="28" height="28" loading="lazy" class="h-7 w-7" />
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 class="font-bold leading-snug text-gray-900">${esc(c.title)}</h3>
              <p class="mt-1 text-sm text-ink-muted"><span class="font-medium text-primary-dark">${esc(c.issuer)}</span> · ${esc(c.platform)}${c.type ? ` ${esc(c.type)}` : ""} · ${formatMonth(c.date)}</p>
            </div>
            ${
              c.url
                ? `<a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-ink transition hover:border-primary hover:bg-primary hover:text-white"><svg class="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.6-4.1A12 12 0 0 1 12 3a12 12 0 0 1-8.6 2.9A12 12 0 0 0 12 21a12 12 0 0 0 8.6-15.1Z"/></svg>Verify credential<span class="sr-only"> for ${esc(c.title)}</span></a>`
                : ""
            }
          </div>
          ${
            c.courses?.length
              ? `<p class="mt-4 text-xs font-semibold uppercase tracking-wider text-gray-500">${c.courses.length} courses completed</p>
          <ul class="mt-2 flex flex-wrap gap-1.5">
            ${c.courses.map((name) => `<li class="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs text-gray-700">${esc(name)}</li>`).join("")}
          </ul>`
              : ""
          }
        </div>
      </div>
    </article>`
      )
      .join("")}
  </div>
</section>`
  : "";

const contactHtml = `
<section id="contact" class="mt-20 rounded-2xl bg-gray-50 px-6 py-10 text-center">
  ${sectionTitle("Let's", "work together")}
  <p class="mx-auto mt-3 max-w-xl text-ink-muted">Have a project or a role in mind? I'd love to hear about it.</p>
  <div class="mt-6 flex justify-center">${contactButtons}</div>
</section>`;

// ---------- page ----------
const description = `Muhammad Ahsin: full-stack engineer with ${yearsOfExperience}+ years building secure, scalable web applications with TypeScript, Node.js, Vue/Nuxt, Angular and React. Based in Banda Aceh, Indonesia (UTC+7) and open to full-time remote roles.`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Ahsin",
  jobTitle: "Full-Stack Engineer",
  url: SITE_URL,
  image: `${SITE_URL}/images/og-photo.png`,
  sameAs: [contact.linkedin, contact.github],
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  address: { "@type": "PostalAddress", addressLocality: "Banda Aceh", addressCountry: "ID" },
  worksFor: currentRoles.map((e) => ({ "@type": "Organization", name: e.company })),
  knowsAbout: skills.flatMap((g) => g.items.map((i) => i.name)),
  hasCredential: certifications.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.title,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: c.issuer },
    url: c.url,
  })),
};

const html = `<!DOCTYPE html>
<!-- Generated by scripts/build.mjs from /data. Do not edit by hand; run \`npm run build\`. -->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Muhammad Ahsin · Full-Stack Engineer</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${SITE_URL}/" />
  <link rel="icon" type="image/x-icon" href="/images/favicon.ico" />

  <meta property="og:type" content="profile" />
  <meta property="og:title" content="Muhammad Ahsin · Full-Stack Engineer" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${SITE_URL}/" />
  <meta property="og:image" content="${SITE_URL}/images/og-photo.png" />
  <meta name="twitter:card" content="summary" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <link href="./assets/site.css?v=${cssVersion}" rel="stylesheet" />
  <link rel="preload" as="image" href="./images/me.webp" type="image/webp" />

  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body class="relative bg-white font-sans text-ink antialiased">
  <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
  <div class="header-shape" aria-hidden="true"></div>

  <header class="fixed inset-x-0 top-0 z-40 border-b border-gray-200/70 bg-white/80 backdrop-blur">
    <nav class="mx-auto flex max-w-screen-lg items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
      <a href="#" class="font-bold text-ink">M. <span class="font-light">Ahsin</span></a>
      <ul class="flex gap-4 text-sm font-medium text-ink-muted sm:gap-6">
        <li><a href="#skills" class="hover:text-primary">Skills</a></li>
        <li><a href="#experience" class="hover:text-primary">Experience</a></li>
        <li><a href="#projects" class="hover:text-primary">Projects</a></li>
        <li><a href="#contact" class="hover:text-primary">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main id="main" class="mx-auto max-w-screen-lg px-4 sm:px-6">
    ${headerHtml}
    ${skillsHtml}
    ${experienceHtml}
    ${certificationsHtml}
    ${projectsHtml}
    ${contactHtml}
  </main>

  <footer class="mx-auto max-w-screen-lg px-4 py-8 text-center text-xs text-ink-muted sm:px-6">
    © <span id="year">${new Date().getFullYear()}</span> Muhammad Ahsin
  </footer>

  <script>
    // Keep "Present" durations and the footer year current without rebuilding.
    (function () {
      ${parseDate.toString().replace(/^/, "var parseDate = ")};
      ${formatDuration.toString().replace(/^/, "var formatDuration = ")};
      document.querySelectorAll("[data-start]").forEach(function (el) {
        el.textContent = formatDuration(el.getAttribute("data-start"), "Present");
      });
      document.getElementById("year").textContent = new Date().getFullYear();
      // "Read more" only appears when a description is actually clamped.
      document.querySelectorAll("[data-clamp]").forEach(function (p) {
        var btn = p.nextElementSibling;
        if (p.scrollHeight <= p.clientHeight + 1) return;
        btn.classList.remove("hidden");
        btn.addEventListener("click", function () {
          var open = !p.classList.toggle("line-clamp-3");
          btn.textContent = open ? "Show less" : "Read more";
          btn.setAttribute("aria-expanded", String(open));
        });
      });
    })();
  </script>
</body>
</html>
`;

writeFileSync(new URL("../index.html", import.meta.url), html);
console.log("index.html written");
