(() => {
  const $ = sel => document.querySelector(sel);
  const mesh = $('#mesh');
  // Grille en perspective qui suit les courbes du vignoble.
  const transform = (u, v) => {
    const x = 525 + u * (1 + v / 1150) - v * .72;
    const y = 235 + v * .69 + v * v / 2300 - u * .125 + 26 * Math.sin(x / 160 + v / 370);
    return x.toFixed(1) + ',' + y.toFixed(1);
  };
  let path = '';
  for (let u = -950; u < 1050; u += 43) {
    for (let v = -480; v <= 530; v += 10) path += (v === -480 ? 'M' : 'L') + transform(u, v);
  }
  for (let v = -480; v <= 530; v += 46) {
    for (let u = -950; u < 1050; u += 14) path += (u === -950 ? 'M' : 'L') + transform(u, v);
  }
  const lines = document.createElementNS(mesh.namespaceURI, 'path');
  lines.setAttribute('d', path);
  mesh.append(lines);

  const spots = [
    ['water', 'Stress hydrique', 'Parcelle 04 · Rangs 12–16'],
    ['pest', 'Ravageurs', 'Parcelle 02 · Rangs 5–8'],
    ['fungus', 'Risque fongique', 'Parcelle 07 · Rangs 18–21']
  ];
  let slide = 0;
  const pins = document.querySelectorAll('.pin');
  function select(index) {
    slide = (index + spots.length) % spots.length;
    const [key, name, location] = spots[slide];
    pins.forEach((pin,i) => {
      pin.classList.toggle('current', i === slide);
      pin.setAttribute('aria-pressed', String(i === slide));
    });
    $('.value strong').textContent = name;
    $('.value small').textContent = location;
    $('.reading').dataset.open = key;
    $('.reading-symbol use').setAttribute('href', '#' + key);
    $('.counter span').textContent = '0' + (slide + 1);
    $('.counter').style.setProperty('--progress', (slide + 1) / spots.length * 100 + '%');
  }
  pins.forEach((pin,i) => pin.onclick = () => select(i));
  $('.next').onclick = () => select(slide + 1);
  $('.prev').onclick = () => select(slide - 1);
  document.querySelectorAll('[data-open]').forEach(button => {
    button.onclick = () => window.openTwin(button.dataset.open || spots[slide][0]);
  });
})();

(() => {
  const menu = document.getElementById('navigation');
  const trigger = document.querySelector('.nav-trigger');
  function toggleMenu(open) {
    menu.classList.toggle('shown',open);
    trigger.setAttribute('aria-expanded',String(open));
    trigger.setAttribute('aria-label',open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  trigger.onclick = () => toggleMenu(!menu.classList.contains('shown'));
  document.addEventListener('click', e => {
    if (!trigger.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('shown')) {
      toggleMenu(false);
      trigger.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!menu.contains(e.target) && !trigger.contains(e.target)) toggleMenu(false);
  });
  const guide = document.querySelector('.guide');
  const steps = [...guide.querySelectorAll('.step')];
  const titles = ['Plan de vol','Carte des parcelles','Contrôle sur place'];
  const play = guide.querySelector('.play');
  let phase = 0, timer;
  function showStep(index) {
    phase = index;
    guide.dataset.phase = index;
    steps.forEach((s,i) => s.setAttribute('aria-pressed',String(i===index)));
    guide.querySelector('figcaption span').textContent = titles[index];
    guide.querySelector('.phase-indicator').textContent = '0'+(index+1)+' / 03';
  }
  function stop(){
    clearInterval(timer);
    timer = null;
    play.classList.remove('running');
    play.setAttribute('aria-label',phase === 2 ? 'Revoir les trois étapes' : 'Lire les étapes');
  }
  function start(reset = false){
    stop();
    if (reset || phase === 2) showStep(0);
    play.classList.add('running');
    play.setAttribute('aria-label','Mettre en pause');
    timer = setInterval(() => {
      showStep(phase + 1);
      if (phase === 2) stop();
    }, 6500);
  }
  play.onclick = () => timer ? stop() : start();
  steps.forEach((step,i) => step.onclick = () => {showStep(i); stop()});
  document.querySelector('.how-link').onclick = () => start(true);
  document.addEventListener('visibilitychange', () => {if (document.hidden) stop()});
  new IntersectionObserver(entries=>{
    if (!entries[0].isIntersecting) stop();
  }).observe(guide);
})();
