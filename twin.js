(() => {
  const blocks = [
    {
      id: 'water', number: '04', name: 'Stress hydrique', rows: '12–16',
      x: 38, y: 73, tone: '#ffd576',
      areas: [0.09, 0.13, 0.11, 0.22, 0.28, 0.36],
      note: 'Les vignes perdent en vigueur sur le coteau. Vérifiez l’humidité du sol et le débit des goutteurs.'
    },
    {
      id: 'pest', number: '02', name: 'Ravageurs', rows: '5–8',
      x: 18, y: 35, tone: '#ff9d81',
      areas: [0.05, 0.06, 0.15, 0.12, 0.11, 0.18],
      note: 'Le feuillage se dégarnit par endroits. Recherchez des insectes ou des parasites sous les feuilles et sur les jeunes pousses.'
    },
    {
      id: 'fungus', number: '07', name: 'Risque fongique', rows: '18–21',
      x: 78, y: 30, tone: '#c6b1ff',
      areas: [0.02, 0.04, 0.09, 0.19, 0.25, 0.21],
      note: 'Des taches persistent dans le feuillage dense. Examinez les deux faces des feuilles et les grappes pour repérer des signes de mildiou.'
    }
  ];

  const shapes = {
    water: '<path d="M12 2C10 6 5 10 5 14.5a7 7 0 1 0 14 0C19 10 14 6 12 2Z"/><path d="M8.5 15a3.5 3.5 0 0 0 2.5 3"/>',
    pest: '<path d="M7 11a5 5 0 0 1 10 0v5a5 5 0 0 1-10 0zM9 7 7 3m8 4 2-4m-5 9v9m-5-9h10M7 10 4 9 3 6m14 4 3-1 1-3M7 14H2m15 0h5M7 17l-3 1-1 3m14-4 3 1 1 3"/>',
    fungus: '<path d="M20 3C17 6 7 3 4 11c-2 7 5 11 11 8 5-2 6-10 5-16ZM3 21 14 10"/><circle cx="10" cy="10" r=".7"/><circle cx="14" cy="15" r=".7"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    undo: '<path d="M4 5v6h6M4 11a8 8 0 1 1 2 7"/>',
    close: '<path d="M6 6 18 18M6 18 18 6"/>',
    next: '<path d="m9 6 6 6-6 6"/>',
    layers: '<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    aerial: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.5"/><path d="m4 18 4-4 3 3 5-6 5 5"/>',
    flight: '<path d="m6 6 12 12M6 18 18 6"/><circle cx="6" cy="6" r="3.5"/><circle cx="6" cy="18" r="3.5"/><circle cx="18" cy="6" r="3.5"/><circle cx="18" cy="18" r="3.5"/>'
  };
  const icon = name => `<svg class="at-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
  const inspected = new Set();
  const hectares = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format;
  let current = blocks[0];
  let dialog;

  function chart({areas, number, rows, note}) {
    const last = areas.length - 1;
    const delta = areas[last] - areas[last - 1];
    const points = areas.map((a, i) => [5 + 60 * i, 73 - a * 176]);
    const line = points.map(([x, y], i) => i
      ? `C${x - 34},${points[i-1][1]} ${x - 26},${y} ${x},${y}`
      : `M${x},${y}`).join(' ');
    return `
      <div class="at-subhead">Surface signalée · Parcelle ${number}</div>
      <div class="at-value">${hectares(areas[last])} ha
        <span>${delta > 0 ? '+' : '−'}${hectares(Math.abs(delta))} ha depuis le dernier vol</span>
      </div>
      <svg class="at-chart" viewBox="0 0 310 78" preserveAspectRatio="none" role="img"
        aria-label="Surface signalée au fil des six vols, en hectares : ${areas.map(hectares).join(' ; ')}">
        <defs>
          <linearGradient id="at-chart-fill" x1="0" x2="0" y1="0" y2="1">
            <stop stop-color="currentColor" stop-opacity=".33"/>
            <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="M5 12H305M5 42H305M5 72H305" stroke="white" opacity=".16" stroke-dasharray="3 4"/>
        <path d="${line}V78H5Z" fill="url(#at-chart-fill)"/>
        <path d="${line}" stroke="currentColor" stroke-width="2" fill="none"/>
        ${points.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === last ? 4 : 2.6}" fill="${i === last ? 'currentColor' : '#1a261f'}" stroke="currentColor" stroke-width="1.5"/>`).join('')}
      </svg>
      <div class="at-axis"><span>14 mai</span><span>18 juin</span></div>
      <div class="at-subhead at-field">Parcelle ${number} · Rangs ${rows}</div>
      <p class="at-note">${note}</p>`;
  }

  function update() {
    dialog.querySelectorAll('[data-at-key]').forEach(button => {
      const block = blocks.find(b => b.id === button.dataset.atKey);
      const done = inspected.has(block.id);
      button.setAttribute('aria-pressed', block === current);
      button.setAttribute('aria-label', `Parcelle ${block.number}, ${block.name}, ${done ? 'inspectée' : 'à inspecter'}`);
      button.classList.toggle('at-done', done);
      button.querySelector('.at-status').innerHTML = icon(done ? 'check' : button.classList.contains('at-marker') ? block.id : 'next');
    });
    const n = inspected.size;
    dialog.querySelectorAll('.at-count').forEach(el => { el.textContent = `Inspections ${n}/3`; });
    dialog.style.setProperty('--at-coverage', `${n / 3 * 100}%`);
    dialog.querySelector('.at-detail').innerHTML = chart(current);
    const action = dialog.querySelector('.at-action');
    const done = inspected.has(current.id);
    action.classList.toggle('at-done', done);
    action.innerHTML = done ? `Parcelle inspectée · Annuler ${icon('undo')}` : `${icon('check')} Valider l’inspection`;
  }

  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'at-twin';
    dialog.setAttribute('aria-labelledby', 'at-title');
    dialog.innerHTML = `
      <div class="at-layout">
        <div class="at-bar">
          ${icon('layers')}<span id="at-title">Jumeau numérique</span>
          <span class="at-sample">Données simulées</span>
          <span class="at-progress"><span class="at-meter"></span><span class="at-count" role="status"></span></span>
          <button type="button" class="at-close" aria-label="Fermer le jumeau numérique" autofocus>${icon('close')}</button>
        </div>
        <div class="at-body">
          <div class="at-map" role="group" aria-label="Carte du vignoble">
            <div class="at-flight">${icon('flight')} Vol 06 <span>18 juin</span></div>
            <div class="at-compass" aria-hidden="true">N<svg width="16" height="20" viewBox="0 0 16 20"><path d="M8 1 1 19l7-4z" fill="#fff"/><path d="M8 1 15 19l-7-4z" fill="#fff" opacity=".55"/></svg></div>
            ${blocks.map(b => `
              <button type="button" class="at-marker" data-at-key="${b.id}" style="--at-tone:${b.tone};left:${b.x}%;--at-y:${b.y}%">
                <span class="at-zone"></span>
                <span class="at-bubble"><span class="at-status"></span>Parcelle ${b.number}</span>
                <span class="at-dot"></span>
              </button>`).join('')}
            <div class="at-layers" role="group" aria-label="Affichage de la carte">
              <button type="button" data-at-layer="aerial" aria-pressed="false">${icon('aerial')} Vue aérienne</button>
              <button type="button" data-at-layer="risk" aria-pressed="true">${icon('layers')} Zones à risque</button>
            </div>
          </div>
          <div class="at-panel">
            <div class="at-heading">Parcelles
              <span class="at-progress"><span class="at-meter"></span><span class="at-count" role="status"></span></span>
            </div>
            <div class="at-queue" role="group" aria-label="Choisir une parcelle">
              ${blocks.map(b => `
                <button type="button" class="at-row" data-at-key="${b.id}" style="--at-tone:${b.tone}">
                  ${icon(b.id)} <span>Parcelle ${b.number}</span> <span class="at-name">${b.name}</span><span class="at-status"></span>
                </button>`).join('')}
            </div>
            <div class="at-detail" aria-live="polite" aria-atomic="true"></div>
            <button type="button" class="at-action"></button>
          </div>
        </div>
      </div>`;
    document.body.append(dialog);
    dialog.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (event.target === dialog || button?.classList.contains('at-close')) {
        dialog.close();
      } else if (button?.dataset.atKey) {
        current = blocks.find(b => b.id === button.dataset.atKey);
        update();
      } else if (button?.dataset.atLayer) {
        dialog.querySelectorAll('[data-at-layer]').forEach(el => el.setAttribute('aria-pressed', el === button));
        dialog.querySelector('.at-map').classList.toggle('at-aerial', button.dataset.atLayer === 'aerial');
      } else if (button?.classList.contains('at-action')) {
        if (inspected.has(current.id)) inspected.delete(current.id);
        else inspected.add(current.id);
        update();
      }
    });
  }

  window.openTwin = (key = 'water') => {
    if (!dialog) build();
    current = blocks.find(b => b.id === key) || blocks[0];
    update();
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('.at-body').scrollTop = 0;
    dialog.querySelector('.at-panel').scrollTop = 0;
  };
})();
