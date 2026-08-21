// typing effect for role
const roleWords = ["Разработчик — автоматизация бизнес-процессов", "Frontend + backend + база данных", "AI-ассистированная разработка"];
const roleEl = document.getElementById('roleText');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if(reduceMotion){
  roleEl.textContent = roleWords[0];
} else {
  let wIdx = 0, cIdx = 0, deleting = false;
  function typeLoop(){
    const word = roleWords[wIdx];
    if(!deleting){
      cIdx++;
      roleEl.textContent = word.slice(0, cIdx);
      if(cIdx === word.length){ deleting = true; setTimeout(typeLoop, 1800); return; }
    } else {
      cIdx--;
      roleEl.textContent = word.slice(0, cIdx);
      if(cIdx === 0){ deleting = false; wIdx = (wIdx+1) % roleWords.length; }
    }
    setTimeout(typeLoop, deleting ? 28 : 45);
  }
  typeLoop();
}

// scroll flow line
const fill = document.getElementById('flowFill');
const dot = document.getElementById('flowDot');
function updateFlow(){
  const h = document.documentElement;
  const scrolled = h.scrollTop;
  const max = h.scrollHeight - h.clientHeight;
  const pct = max > 0 ? (scrolled / max) * 100 : 0;
  fill.style.height = pct + '%';
  dot.style.top = pct + '%';
}
document.addEventListener('scroll', updateFlow, {passive:true});
updateFlow();

// reveal on scroll
const items = document.querySelectorAll('.project');
if('IntersectionObserver' in window && !reduceMotion){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); } });
  }, {threshold:0.15});
  items.forEach(i=>io.observe(i));
} else {
  items.forEach(i=>i.classList.add('in-view'));
}

// clickable project cards -> open demo in a new tab
document.querySelectorAll('.project[data-demo]').forEach(card => {
  card.addEventListener('click', () => {
    window.open(card.dataset.demo, '_blank', 'noopener');
  });
  card.querySelectorAll('.p-demo-btn, .p-repo').forEach(link => {
    link.addEventListener('click', (e) => e.stopPropagation());
  });
});
