/* Públic i Prestigi — Taula resum per dècades + gràfic de distribució */

const PIP_DEC_ES = document.documentElement.lang === 'es';
const pipDecT = (ca, es) => PIP_DEC_ES ? es : ca;

const COLORS_DECADES = {
  '60s':   { fons: '#f4f7fa', text: '#4a6070' },
  '70s':   { fons: '#edf2f7', text: '#3a5568' },
  '80s':   { fons: '#e4ecf4', text: '#2a4a60' },
  '90s':   { fons: '#dae6f0', text: '#1a3f58' },
  '2000s': { fons: '#cfe0ec', text: '#1a3850' },
  '2010s': { fons: '#c3d9e8', text: '#0a2f48' },
  '2020s': { fons: '#b6d2e4', text: '#0a2840' },
};



async function construirResumDecades() {
  const cont = document.getElementById('taula-decades-resum');
  if (!cont) return;

  let films, mercat;
  try {
    const [rf, rm] = await Promise.all([
      fetch(pipPath('data/films.json')),
      fetch(pipPath('data/market.json'))
    ]);
    if (!rf.ok || !rm.ok) throw new Error('No es poden carregar les sèries');
    [films, mercat] = await Promise.all([rf.json(), rm.json()]);
  } catch(e) {
    cont.innerHTML = `<p class="text-md-error">${pipDecT('Error carregant les dades.','Error al cargar los datos.')}</p>`;
    return;
  }

  const ordre = ['60s','70s','80s','90s','2000s','2010s','2020s'];
  const etiquetes = {
    '60s': '60s', '70s': '70s', '80s': '80s',
    '90s': '90s', '2000s': '2000s',
    '2010s': '2010s', '2020s': '2020s'
  };

  const top100 = films.filter(f => f.in_top100);
  const total  = top100.length;

  const grups = {};
  ordre.forEach(d => { grups[d] = []; });
  top100.forEach(f => { if (grups[f.decada]) grups[f.decada].push(f); });

  const fmt  = n => n == null ? '—' : n.toLocaleString(PIP_DEC_ES ? 'es-ES' : 'ca-ES');
  const fmtP = (n, e) => n == null ? '—' : n.toFixed(2) + '%' + (e ? '≈' : '');
  const fmtM = (n, e) => n == null ? '—' : Math.round(n) + 'M' + (e ? '≈' : '');
  const fmtI = n => n == null ? '—' : n.toFixed(2);

  const decadaMercat = any => any <= 1969 ? '60s' : any <= 1979 ? '70s' : any <= 1989 ? '80s' : any <= 1999 ? '90s' : any <= 2009 ? '2000s' : any <= 2019 ? '2010s' : '2020s';
  const files = ordre.map(decada => {
    const fs = grups[decada];
    if (!fs.length) return '';
    const lider = fs.reduce((a, b) => b.espectadors > a.espectadors ? b : a);
    // Mitjana anual real: una observació per any, no una per títol del Top 100.
    const anualitats = mercat.filter(m => decadaMercat(m.any) === decada);
    if (!anualitats.length) throw new Error('Falten anualitats de '+decada);
    const mercatMitja = anualitats.reduce((s, m) => s + m.entrades_M, 0) / anualitats.length;
    const mercatEst = anualitats.some(m => m.estimat);
    const col = COLORS_DECADES[decada] || { fons: '#f5f5f5', text: '#333' };

    return `<tr style="background:${col.fons};border-bottom:2px solid #fff">
      <td style="color:${col.text};font-weight:600">${etiquetes[decada]}</td>
      <td class="col-titol"><strong><em>${lider.titol}</em></strong></td>
      <td class="col-subtil">${lider.director}</td>
      <td class="col-num">${fmt(lider.espectadors)}</td>
      <td class="col-num col-gris">${fmtM(mercatMitja, mercatEst)}</td>
      <td class="col-num col-gris">${fmtP(lider.penetracio, lider.penetracio_estimat)}</td>
      <td class="col-num col-iic">${fmtI(lider.iic)}</td>
    </tr>`;
  }).join('');

  cont.innerHTML = `
    <table class="taula-films taula-decades-resum">
      <thead>
        <tr>
          <th>${pipDecT('Dècada','Década')}</th>
          <th>${pipDecT('Líder de la dècada','Líder de la década')}</th>
          <th class="col-subtil">${pipDecT('Director','Dirección')}</th>
          <th class="col-num">${pipDecT('Espectadors','Espectadores')}</th>
          <th class="col-num col-gris">${pipDecT('Mercat','Mercado')}</th>
          <th class="col-num col-gris">${pipDecT('Penetració','Penetración')}</th>
          <th class="col-num col-iic">IIC</th>
        </tr>
      </thead>
      <tbody>${files}</tbody>
    </table>`;

  const divIntermedi = document.querySelector('#seccio-decades .text-md-intermedi');
  if (divIntermedi && window.PiP_textos) {
    window.PiP_textos.renderitza(divIntermedi);
  }

  construirGraficDecades(grups, ordre, etiquetes, total);
  if (window.PiP_aplicaFade) window.PiP_aplicaFade();
}

function construirGraficDecades(grups, ordre, etiquetes, total) {
  const cont = document.getElementById('grafic-decades');
  if (!cont) return;

  const colors = ['#8aaec8','#7aa0be','#6a92b4','#5a84aa','#4a76a0','#3a6896','#2a5a8c'];
  const dades = ordre.map(d => {
    const n = grups[d].length;
    const sum = grups[d].reduce((s,f) => s + f.espectadors, 0);
    return {n, sum, mean:n ? sum/n : 0};
  });
  const locale = PIP_DEC_ES ? 'es-ES' : 'ca-ES';
  const int = n => n.toLocaleString(locale);
  const millions = (n,p) => (n/1e6).toLocaleString(locale,{minimumFractionDigits:p,maximumFractionDigits:p})+'M';
  const views = [
    {key:'films',label:pipDecT('Films','Películas'),value:d=>d.n,format:int,note:pipDecT('Nombre de films del Top 100 per dècada.','Número de películas del Top 100 por década.')},
    {key:'sum',label:pipDecT('Espectadors acumulats','Espectadores acumulados'),value:d=>d.sum,format:n=>millions(n,1),note:pipDecT('Espectadors acumulats pels films del Top 100 de cada dècada.','Espectadores acumulados por las películas del Top 100 de cada década.')},
    {key:'mean',label:pipDecT('Mitjana per film','Media por película'),value:d=>d.mean,format:n=>millions(n,2),note:pipDecT('Mitjana d’espectadors per film del Top 100 de cada dècada.','Media de espectadores por película del Top 100 de cada década.')}
  ];
  cont.innerHTML = `
    <p class="grafic-decades-titol" style="text-align:center;font-size:.82em;font-weight:700;color:#363737;margin:0 0 16px;font-family:Inter,-apple-system,'SF Pro Text',sans-serif">${pipDecT('Films, espectadors acumulats i mitjana per film del Top 100 per dècada (1965–2025)','Películas, espectadores acumulados y media por película del Top 100 por década (1965–2025)')}</p>
    <div class="pip-dec-switch" role="group" aria-label="${pipDecT('Lectura del gràfic','Lectura del gráfico')}">
      ${views.map((v,i)=>`<button type="button" class="pip-dec-toggle" data-dec-view="${v.key}" aria-pressed="${i===0}">${v.label}</button>`).join('')}
    </div>
    <div class="pip-dec-rows" aria-live="polite"></div>
    <p class="grafic-nota"></p>
    <p class="grafic-font">${pipDecT('Font: ICAA. Elaboració de Públic i Prestigi.','Fuente: ICAA. Elaboración de Públic i Prestigi.')}</p>`;
  const rows = cont.querySelector('.pip-dec-rows');
  const note = cont.querySelector('.grafic-nota');
  function render(view) {
    const max = Math.max(1,...dades.map(view.value));
    rows.innerHTML = dades.map((d,i)=>`
      <div class="pip-dec-row">
        <span>${etiquetes[ordre[i]]}</span>
        <div class="pip-dec-track" aria-hidden="true"><div class="pip-dec-fill" style="width:${100*view.value(d)/max}%;background:${colors[i]}"></div></div>
        <strong>${view.format(view.value(d))}</strong>
      </div>`).join('');
    note.textContent=view.note;
    cont.querySelectorAll('[data-dec-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.decView===view.key)));
  }
  cont.querySelectorAll('[data-dec-view]').forEach(button=>button.addEventListener('click',()=>render(views.find(v=>v.key===button.dataset.decView))));
  render(views[0]);
}

window.PiP_resümDecades = construirResumDecades;
document.addEventListener('DOMContentLoaded', construirResumDecades);
