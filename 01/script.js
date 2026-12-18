// บอก CSS ว่า JS ทำงานแล้ว (ถ้า JS พัง เนื้อหาจะยังแสดง ไม่ถูกซ่อน)
document.documentElement.classList.add('js');

/* ✏️ ข้อมูลส่วนตัว */
const CONFIG = {
  name: 'Onpriya Oumnat',
  nameTh: 'อรปรียา อำนาจ',
  email: 'aonppreeyaa@gmail.com',
  github: 'https://github.com/OnpriyaOumnat',
};

/* ✏️ ทักษะ */
const SKILLS = [
  { group: 'Frontend', desc: 'Responsive, accessible interfaces', items: [
    { name: 'HTML',            icon: 'devicon-html5-plain colored' },
    { name: 'CSS',             icon: 'devicon-css3-plain colored' },
    { name: 'JavaScript (JS)', icon: 'devicon-javascript-plain colored' },
  ] },
  { group: 'Programming Languages', desc: 'Problem solving, OOP & algorithms', items: [
    { name: 'Python', icon: 'devicon-python-plain colored' },
    { name: 'Java',   icon: 'devicon-java-plain colored' },
    { name: 'C',      icon: 'devicon-c-plain colored' },
  ] },
  { group: 'Backend & Database', desc: 'Server-side logic and data storage', items: [
    { name: 'PHP',   icon: 'devicon-php-plain colored' },
    { name: 'MySQL', icon: 'devicon-mysql-original colored' },
  ] },
  { group: 'Tools & Version Control', desc: 'Collaboration and clean workflows', items: [
    { name: 'Git',    icon: 'devicon-git-plain colored' },
    { name: 'GitHub', icon: 'devicon-github-original' },
  ] },
];

/* ✏️ ผลงาน (demo: ใส่ลิงก์ หรือ null ถ้าไม่มี) */
const PROJECTS = [
  {
    title: 'SuperUltraPoop — Squishy Shop',
    desc: 'A full-stack e-commerce website for selling squishy toys, with a customer storefront and an admin back office. Orders and bank-transfer payments are stored in a database, and customers can upload payment slips.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'XAMPP'],
    category: 'Web',
    icon: 'devicon-php-plain colored',
    github: 'https://github.com/OnpriyaOumnat/SuperUltraPoop',
    demo: 'https://superultrapoop.infinityfreeapp.com/SuperUltraPoop/index.php',
  },
  {
    title: 'HomeFit Suite',
    desc: 'A home workout web app that helps users exercise without a gym, with guided exercise routines, personal workout plans and progress tracking.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'Web',
    icon: 'devicon-javascript-plain colored',
    github: 'https://github.com/OnpriyaOumnat/HomeFit-Suite',
    demo: null,
  },
  {
    title: 'PlantDoctor AI',
    desc: 'An AI-powered tool that diagnoses plant diseases from leaf photos, then suggests possible causes and care tips to help keep plants healthy.',
    tech: ['Python', 'AI / ML', 'Image Classification'],
    category: 'AI',
    icon: 'devicon-python-plain colored',
    github: 'https://github.com/OnpriyaOumnat/plantdoctor-ai',
    demo: null,
  },
];

/* ---------- Toast ---------- */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove('opacity-0', 'translate-y-10');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('opacity-0', 'translate-y-10'), 3000);
}

/* ---------- แอนิเมชันตอนเลื่อน ---------- */
const revealObserver = ('IntersectionObserver' in window)
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 })
  : null;

function observeReveals(nodes) {
  nodes.forEach((el, i) => {
    if (!revealObserver) { el.classList.add('visible'); return; }
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    revealObserver.observe(el);
  });
}

/* ---------- สร้างการ์ดทักษะ ---------- */
document.getElementById('skillsGrid').innerHTML = SKILLS.map(group => `
  <div class="reveal rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
    <h3 class="text-lg font-bold text-slate-900 dark:text-white">${group.group}</h3>
    <p class="mt-1 text-sm text-slate-500">${group.desc}</p>
    <div class="mt-6 flex flex-wrap gap-3">
      ${group.items.map(s => `
        <span class="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:scale-105 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <i class="${s.icon} text-xl transition-transform group-hover:rotate-12"></i>${s.name}
        </span>`).join('')}
    </div>
  </div>`).join('');

/* ---------- สร้างการ์ดผลงาน ---------- */
const projectsGrid = document.getElementById('projectsGrid');
const filtersEl = document.getElementById('filters');
const categories = ['All', ...new Set(PROJECTS.map(p => p.category))];

function projectCard(p) {
  const demoBtn = p.demo ? `
    <a href="${p.demo}" target="_blank" rel="noopener"
      class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-500/10 dark:text-indigo-400">
      Live Demo ↗
    </a>` : '';
  const liveBadge = p.demo ? `
    <span class="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-semibold text-white">
      <span class="h-1.5 w-1.5 rounded-full bg-white"></span> Live
    </span>` : '';
  return `
    <article class="reveal group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:border-indigo-400 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900">
      <div class="relative grid h-40 place-items-center overflow-hidden bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-fuchsia-500/15">
        <i class="${p.icon} relative text-6xl transition duration-500 group-hover:scale-110 group-hover:-rotate-6"></i>
        ${liveBadge}
        <span class="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-900/80 dark:text-slate-200">${p.category}</span>
      </div>
      <div class="flex flex-1 flex-col p-6">
        <h3 class="text-xl font-bold text-slate-900 transition group-hover:text-indigo-500 dark:text-white">${p.title}</h3>
        <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">${p.desc}</p>
        <ul class="mt-5 flex flex-wrap gap-2">
          ${p.tech.map(t => `<li class="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">${t}</li>`).join('')}
        </ul>
        <div class="relative z-10 mt-6 flex items-center gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
          <a href="${p.github}" target="_blank" rel="noopener"
            class="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900">
            <i class="devicon-github-original text-base"></i> GitHub
          </a>
          ${demoBtn}
        </div>
      </div>
    </article>`;
}

function renderProjects(filter = 'All') {
  const list = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  projectsGrid.innerHTML = list.map(projectCard).join('');
  observeReveals(projectsGrid.querySelectorAll('.reveal'));
}

function renderFilters(active = 'All') {
  filtersEl.innerHTML = categories.map(c => `
    <button data-filter="${c}" role="tab" aria-selected="${c === active}"
      class="rounded-full px-4 py-2 text-sm font-medium transition ${
        c === active
          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
          : 'border border-slate-200 text-slate-600 hover:border-indigo-400 hover:text-indigo-500 dark:border-slate-700 dark:text-slate-300'
      }">${c}</button>`).join('');
}

filtersEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  renderFilters(btn.dataset.filter);
  renderProjects(btn.dataset.filter);
});

renderFilters();
renderProjects();
observeReveals(document.querySelectorAll('.reveal:not(#projectsGrid .reveal)'));

/* ---------- ใส่ข้อมูลส่วนตัว ---------- */
const initials = CONFIG.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
document.querySelectorAll('[data-name]').forEach(el => (el.textContent = CONFIG.name));
document.querySelectorAll('[data-name-th]').forEach(el => (el.textContent = CONFIG.nameTh));
document.querySelectorAll('[data-initials]').forEach(el => (el.textContent = initials));
document.querySelectorAll('[data-email-link]').forEach(el => (el.href = 'mailto:' + CONFIG.email));
document.querySelectorAll('[data-email-text]').forEach(el => (el.textContent = CONFIG.email));
document.querySelectorAll('[data-github-link]').forEach(el => (el.href = CONFIG.github));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('statProjects').textContent = PROJECTS.length;
document.getElementById('statTech').textContent = SKILLS.reduce((n, g) => n + g.items.length, 0);

/* ---------- โหมดมืด/สว่าง ---------- */
document.getElementById('themeToggle').addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ---------- เมนูมือถือ ---------- */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = document.getElementById('menuIcon');
function setMenu(open) {
  mobileMenu.classList.toggle('hidden', !open);
  menuBtn.setAttribute('aria-expanded', open);
  menuIcon.innerHTML = open
    ? '<path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>'
    : '<path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/>';
}
menuBtn.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => setMenu(false)));

/* ---------- Navbar + ปุ่มกลับขึ้นบน ---------- */
const navbar = document.getElementById('navbar');
const toTop = document.getElementById('toTop');
function onScroll() {
  const scrolled = window.scrollY > 20;
  ['bg-white/80', 'dark:bg-slate-950/80', 'backdrop-blur-lg', 'shadow-sm'].forEach(c => navbar.classList.toggle(c, scrolled));
  const showTop = window.scrollY > 600;
  ['opacity-0', 'translate-y-4', 'pointer-events-none'].forEach(c => toTop.classList.toggle(c, !showTop));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- เอฟเฟกต์พิมพ์ทีละตัว ---------- */
(function () {
  const el = document.getElementById('typed');
  const text = el.textContent.trim();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.textContent = '';
  let i = 0;
  const tick = () => { el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 35); };
  setTimeout(tick, 500);
})();

/* ---------- ไฮไลต์เมนูตามส่วนที่ดูอยู่ ---------- */
const navLinks = document.querySelectorAll('.nav-link');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.getAttribute('href') === '#' + entry.target.id;
        link.classList.toggle('active', active);
        link.classList.toggle('text-indigo-500', active);
      });
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => sectionObserver.observe(s));
}

/* ---------- คัดลอกอีเมล ---------- */
document.getElementById('copyEmail').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.email);
    showToast('✓ Email copied to clipboard');
  } catch (err) {
    showToast(CONFIG.email);
  }
});

/* ---------- ฟอร์มติดต่อ ---------- */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  const errorEl = document.getElementById('formError');
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const subject = form.elements.subject.value.trim() || 'Portfolio contact from ' + name;
  const message = form.elements.message.value.trim();

  let error = '';
  if (!name) error = 'Please enter your name.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error = 'Please enter a valid email address.';
  else if (message.length < 10) error = 'Message should be at least 10 characters.';

  errorEl.textContent = error;
  errorEl.classList.toggle('hidden', !error);
  if (error) return;

  const body = message + '\n\n— ' + name + ' (' + email + ')';
  window.location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  showToast('Opening your email app…');
  form.reset();
});

/* ---------- ลิงก์สำรอง ถ้าหน้าพรีวิวบล็อกแท็บใหม่ ---------- */
document.addEventListener('click', e => {
  const link = e.target.closest('a[target="_blank"]');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  const url = link.href;
  let win = null;
  try { win = window.open(url, '_blank'); if (win) win.opener = null; } catch (err) {}
  if (win) return;
  try { window.top.location.href = url; return; } catch (err) {}
  try { window.location.href = url; return; } catch (err) {}
  if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
  showToast('เปิดลิงก์ไม่ได้ในหน้าพรีวิวนี้ คัดลอกลิงก์ให้แล้ว');
});
