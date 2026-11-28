const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* 1. PANEL SWITCHING */
const panels = $$('.panel'), btns = $$('.side button');
function show(id) {
  panels.forEach(p => p.classList.toggle('on', p.id === id));
  btns.forEach(b => b.classList.toggle('on', b.dataset.go === id));
  $('.socials').style.display = id === 'home' ? '' : 'none';
  if (id === 'about') countUp();
}
$$('[data-go]').forEach(el => el.addEventListener('click', e => {
  e.preventDefault(); show(el.dataset.go);
}));

/* 2. TYPING EFFECT */
const words = ['Computer Science Student', 'Frontend Learner', 'Problem Solver', 'Future Developer'];
let w = 0, c = 0, del = false;
function type() {
  const el = $('#typing'), word = words[w];
  el.textContent = word.slice(0, del ? --c : ++c);
  let wait = del ? 40 : 90;
  if (!del && c === word.length) { del = true; wait = 1400; }
  else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
  setTimeout(type, wait);
}
type();

/* 3. 3D TILT */
$$('.tilt').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  el.addEventListener('mouseleave', () => el.style.transform = '');
});

/* 4. MOUSE GLOW */
const glow = $('#glow');
window.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
}, { passive: true });

/* 5. COUNT UP */
function countUp() {
  $$('.count').forEach(el => {
    const to = +el.dataset.to; let n = 0;
    el.textContent = 0;
    const t = setInterval(() => {
      el.textContent = ++n;
      if (n >= to) clearInterval(t);
    }, 120);
  });
}

/* 6. THEME TOGGLE */
const themeBtn = $('#themeBtn');
try { if (localStorage.getItem('niharika-theme') === 'dark') document.body.classList.add('dark'); } catch (e) {}
function themeIcon() { themeBtn.textContent = document.body.classList.contains('dark') ? '☾' : '☼'; }
themeIcon();
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  try { localStorage.setItem('niharika-theme', document.body.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
  themeIcon();
});

/* 7. CERTIFICATE FILTER + LIGHTBOX */
$$('.tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.tab').forEach(t => t.classList.toggle('on', t === tab));
  $$('.cert').forEach(c => {
    c.hidden = !(tab.dataset.f === 'all' || c.dataset.cat.includes(tab.dataset.f));
  });
}));
const lb = $('#lightbox');
$$('.cert').forEach(c => c.addEventListener('click', () => {
  if (!c.dataset.img) return;
  $('#lbImg').src = c.dataset.img;
  lb.hidden = false;
}));
$('#lbClose').addEventListener('click', () => lb.hidden = true);
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.hidden = true; });

/* 8. CONTACT FORM (opens email app) */
$('#mailForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#fName').value, msg = $('#fMsg').value;
  location.href = `mailto:YOUR_EMAIL@gmail.com?subject=${encodeURIComponent('Message from ' + name)}&body=${encodeURIComponent(msg)}`;
});
