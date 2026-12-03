/* Públic i Prestigi — Part II: Prestigi */

let festivalsData = [];
let foraCompeticioData = [];

const PIP_ES = document.documentElement.lang === 'es';
const pipT = (ca, es) => PIP_ES ? es : ca;
const FEST_LABEL = { 'Cannes':'Cannes', 'Venècia':'Venecia', 'Berlín':'Berlín', 'Sant Sebastià':'San Sebastián' };
const festivalLabel = festival => PIP_ES ? (FEST_LABEL[festival] || festival) : festival;
const premiText = f => PIP_ES ? (f.premi_es || f.premi) : f.premi;
const decadaText = f => PIP_ES ? (f.decada_es || f.decada) : f.decada;


const FC = {
  'Cannes':       '#9B2335',
  'Berlín':       '#CC6977',
  'Venècia':      '#B84555',
  'Sant Sebastià':'#DA929A',
};

async function carregarFestivals() {
  try {
    const [rFestivals, rForaCompeticio] = await Promise.all([
      fetch(pipPath('data/festivals.json')),
      fetch(pipPath('data/fora-competicio.json')),
    ]);
    festivalsData = await rFestivals.json();
    foraCompeticioData = await rForaCompeticio.json();
    construirPremiades();
    construirIntroduccio();
    construirFestival('Cannes',       'taula-cannes');
    construirFestival('Venècia',      'taula-venezia');
    construirFestival('Berlín',       'taula-berlin');
    construirFestival('Sant Sebastià','taula-sansebastia');
    construirForaCompeticio('Cannes',        'fora-competicio-cannes');
    construirForaCompeticio('Venècia',       'fora-competicio-venezia');
    construirForaCompeticio('Berlín',        'fora-competicio-berlin');
    construirForaCompeticio('Sant Sebastià', 'fora-competicio-sansebastia');
    construirRànquingEspectadors();
    await construirRànquingDirectors();
    if (window.PiP_aplicaFade) window.PiP_aplicaFade();
  } catch(e) { console.error('Error:', e); }
}

const fmt = n => n == null ? '—' : n.toLocaleString(PIP_ES ? 'es-ES' : 'ca-ES');

function calcularMitjana(films) {
  const valors = films
    .map(f => f.espectadors)
    .filter(v => v != null && v > 0);
  if (!valors.length) return null;
  return Math.round(valors.reduce((a, b) => a + b, 0) / valors.length);
}

function titolFilm(f) {
  return `<strong><em>${f.titol}</em></strong> <span class="film-any">(${f.any})</span>`;
}

function nomFest(festival) {
  return `<strong style="color:${FC[festival]}">${festivalLabel(festival)}</strong>`;
}

function getDecada(any) {
  if (any <= 1969) return '60s';
  if (any <= 1979) return '70s';
  if (any <= 1989) return '80s';
  if (any <= 1999) return '90s';
  if (any <= 2009) return '2000s';
  if (any <= 2019) return '2010s';
  return '2020s';
}

/* ============================================================
   PREMIADES PER DÈCADA
   ============================================================ */
function construirPremiades() {
  const cont = document.getElementById('taula-premiades');
  if (!cont) return;

  const DEC_LABELS = {
    '60s':pipT('Anys 1965–1969','Años 1965–1969'),'70s':pipT('Anys 70','Años 70'),'80s':pipT('Anys 80','Años 80'),'90s':pipT('Anys 90','Años 90'),
    '2000s':pipT('Anys 2000–2009','Años 2000–2009'),'2010s':pipT('Anys 2010–2019','Años 2010–2019'),'2020s':pipT('Anys 2020–2025','Años 2020–2025')
  };

  const premiades = festivalsData.filter(f => f.premiat).sort((a,b) => a.any - b.any);

  let html = '';
  ['60s','70s','80s','90s','2000s','2010s','2020s'].forEach(dec => {
    const films = premiades.filter(f => getDecada(f.any) === dec);
    if (!films.length) return;
    html += `
      <h3 class="subtitol-ranking-gran" style="margin-top:28px">${DEC_LABELS[dec]}</h3>
      <table class="taula-festivals">
        <thead><tr>
          <th style="width:32%">${pipT('Títol','Título')}</th>
          <th class="col-subtil" style="width:18%">${pipT('Direcció','Dirección')}</th>
          <th style="width:100px">Festival</th>
          <th style="width:36%">${pipT('Premi','Premio')}</th>
        </tr></thead>
        <tbody>
          ${films.map((f,i) => `<tr style="background:${i%2===0?'#ffffff':'#f7f7f7'};border-bottom:2px solid #fff">
            <td>${titolFilm(f)}</td>
            <td class="col-subtil">${f.director}</td>
            <td>${nomFest(f.festival)}</td>
            <td class="col-subtil" style="font-size:0.82rem">${premiText(f) || '—'}</td>
          </tr>`).join('')}
        </tbody>
      </table>`;
  });
  cont.innerHTML = html;

  // ── Càlcul automàtic des de festivalsData ──
  const DECADES = ['60s','70s','80s','90s','2000s','2010s','2020s'];
  const FESTS   = ['Cannes','Venècia','Berlín','Sant Sebastià'];
  const COLORS  = { 'Cannes':'#9B2335','Berlín':'#CC6977','Venècia':'#B84555','Sant Sebastià':'#DA929A' };
  const HOVER = Object.fromEntries(Object.entries(COLORS).map(([fest, hex]) => { const r=parseInt(hex.slice(1,3),16), g=parseInt(hex.slice(3,5),16), b=parseInt(hex.slice(5,7),16); return [fest, `rgba(${r},${g},${b},0.6)`]; }));

  // Màxims guardons
  const MAXIMS2 = [
    { nom: pipT("Palma d'Or", "Palma de Oro"), color: '#9B2335', patro: /palma d.or/i },
    { nom: pipT("Lleó d'Or", "León de Oro"), color: '#B84555', patro: /lle[oó] d.or/i },
    { nom: pipT("Os d'Or", "Oso de Oro"), color: '#CC6977', patro: /os d.or/i },
    { nom: pipT("Conxa d'Or", "Concha de Oro"), color: '#DA929A', patro: /conxa d.or/i },
  ];

  const tPremiades = festivalsData.filter(f => f.premiat);

  // Comptadors per festival
  const perFest = {};
  FESTS.forEach(f => { perFest[f] = 0; });
  tPremiades.forEach(f => { if (perFest[f.festival] !== undefined) perFest[f.festival]++; });
  const totalPremiades = tPremiades.length;

  // Màxims guardons
  const comptMaxims = {};
  MAXIMS2.forEach(m => { comptMaxims[m.nom] = 0; });
  tPremiades.forEach(f => {
    MAXIMS2.forEach(m => { if (f.premi && m.patro.test(f.premi)) comptMaxims[m.nom]++; });
  });
  const totalMaxims = Object.values(comptMaxims).reduce((s,v) => s+v, 0);

  // Dades gràfic per dècada i festival
  const graficData = {};
  FESTS.forEach(fest => {
    graficData[fest] = DECADES.map(dec =>
      tPremiades.filter(f => f.festival === fest && getDecada(f.any) === dec).length
    );
  });

  // Generar cards festivals
  const cardsFest = FESTS.map(fest => `
    <div style="background:#f7f7f7;border-radius:6px;padding:12px 10px;text-align:center;">
      <div style="font-size:12px;color:${COLORS[fest]};font-weight:500;margin-bottom:4px;">${festivalLabel(fest)}</div>
      <div style="font-size:24px;font-weight:500;color:#363737;">${perFest[fest]}</div>
    </div>`).join('');

  // Generar cards màxims
  const cardsMaxims = MAXIMS2.map(m => `
    <div style="background:#fcefc0;border-radius:6px;padding:12px 10px;text-align:center;">
      <div style="font-size:12px;color:${m.color};font-weight:500;margin-bottom:4px">${m.nom}</div>
      <div style="font-size:24px;font-weight:500;color:#363737;">${comptMaxims[m.nom]}</div>
    </div>`).join('');

  const graficDiv = document.createElement('div');
  graficDiv.innerHTML = `
    <div style="margin-top:0;padding-top:0;border-top:none">
      <p style="text-align:center;font-size:.82em;font-weight:700;color:#363737;margin-bottom:16px;margin-top:0">${pipT('Evolució premiades per dècada (1965–2025)','Evolución de las premiadas por década (1965–2025)')}</p>
      <div style="display:flex;flex-wrap:wrap;gap:16px;margin-bottom:12px;font-size:11px;color:#555;">
        ${FESTS.map(f => `<span style="display:flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:2px;background:${COLORS[f]};display:inline-block;"></span>${festivalLabel(f)}</span>`).join('')}
      </div>
      <div style="position:relative;width:100%;height:260px;">
        <canvas id="grafic-premis-decades"></canvas>
      </div>
      <p style="text-align:center;font-size:14px;line-height:1.45;color:#666;font-style:italic;margin:14px 0 0">${pipT(
        'Nombre de films premiats per festival i dècada.',
        'Número de films premiados por festival y década.'
      )}</p>
      <p style="text-align:center;font-size:12px;line-height:1.45;color:#888;font-style:normal;margin:6px 0 0">${pipT(
        'Fonts: arxius oficials dels festivals i fonts complementàries; vegeu «Dades i criteri».',
        'Fuentes: archivos oficiales de los festivales y fuentes complementarias; véase «Datos y fuentes».'
      )}</p>

      <p style="text-align:center;font-size:.82em;font-weight:700;color:#363737;margin-bottom:16px;margin-top:36px;padding-top:28px;border-top:1px solid #e0e0e0">${pipT('Premiades per festival (1965–2025)','Premiadas por festival (1965–2025)')}</p>
      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-bottom:24px;">
        ${cardsFest}
        <div style="background:#f7f7f7;border-radius:6px;padding:12px 10px;text-align:center;border:1px solid #ddd;">
          <div style="font-size:12px;color:#888;font-weight:500;margin-bottom:4px;">Total</div>
          <div style="font-size:24px;font-weight:500;color:#363737;">${totalPremiades}</div>
        </div>
      </div>

      <p style="text-align:center;font-size:.82em;font-weight:700;color:#363737;margin-bottom:16px;margin-top:36px;padding-top:28px;border-top:1px solid #e0e0e0">${pipT('Màxims guardons (1965–2025)','Máximos galardones (1965–2025)')}</p>
      <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-bottom:8px;">
        ${cardsMaxims}
        <div style="background:#f7f7f7;border-radius:6px;padding:12px 10px;text-align:center;border:1px solid #ddd;">
          <div style="font-size:12px;color:#888;font-weight:500;margin-bottom:4px;">Total</div>
          <div style="font-size:24px;font-weight:500;color:#363737;">${totalMaxims}</div>
        </div>
      </div>
    </div>`;
  const resDiv = document.getElementById('taula-resum-premis');
  if (resDiv) resDiv.appendChild(graficDiv);
  else cont.appendChild(graficDiv);

  setTimeout(() => {
    const canvas = document.getElementById('grafic-premis-decades');
    if (!canvas || !window.Chart) return;
    new window.Chart(canvas, {
      type: 'bar',
      data: {
        labels: DECADES,
        datasets: FESTS.map(fest => ({
          label: festivalLabel(fest),
          data: graficData[fest],
          backgroundColor: COLORS[fest],
          hoverBackgroundColor: COLORS[fest],
          borderWidth: 0,
        }))
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(45,45,45,0.95)',
            cornerRadius: 6,
            padding: 8,
            titleFont: { size: 12, weight: '600', family: '"Inter", -apple-system, "SF Pro Text", sans-serif' },
            bodyFont: { size: 12, family: '"Inter", -apple-system, "SF Pro Text", sans-serif' },
            footerFont: { size: 12, family: '"Inter", -apple-system, "SF Pro Text", sans-serif' },
            filter: (item) => item.raw > 0,
            callbacks: {
              label: (item) => ` ${item.dataset.label}: ${item.raw}`,
              footer: (items) => {
                if (items.length <= 1) return '';
                return pipT('Total dècada: ','Total década: ') + items.reduce((s,i) => s+i.raw, 0);
              }
            }
          }
        },
        scales: {
          x: { stacked: true, grid: { display: false }, ticks: { color: '#666', font: { size: 11 } } },
          y: { stacked: true, beginAtZero: true,
               title: { display: false },
               ticks: { stepSize: 2, color: '#666', font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.06)' } }
        }
      }
    });
  }, 100);
}

/* ============================================================
   INTRODUCCIÓ — el text ve del sistema Markdown (textos.js)
   ============================================================ */
function construirIntroduccio() {
  // No fa res — el contingut el carrega textos.js des de part-ii/dades-i-criteri.md
}

/* ============================================================
   TAULES PER FESTIVAL
   ============================================================ */
function construirFestival(festival, seccioId) {
  const cont = document.getElementById(seccioId);
  if (!cont) return;

  const films   = festivalsData.filter(f => f.festival === festival).sort((a,b) => a.any - b.any);
  const color   = FC[festival];
  const total   = films.length;
  const nPremis = films.filter(f => f.premiat).length;

  const COLORS_FEST = {
    'Cannes':        'rgba(155, 35, 53, 0.07)',
    'Berlín':        '#FCF5F6',
    'Venècia':       '#FAF0F2',
    'Sant Sebastià': '#FEFAFB',
  };
  const bgFest = COLORS_FEST[festival] || '#fff';

  const files = films.map((f, i) => {
    const isTop  = !!f.top100_pos;
    const premiValor = premiText(f);
    const premi  = f.premiat ? `<span class="estrella">★</span> ${premiValor || ''}` : (premiValor || '—');
    const top100 = isTop ? `#${f.top100_pos}` : '—';
    const decadaValor = decadaText(f);
    const decada = (decadaValor && decadaValor !== '—') ? decadaValor : '—';
    return `<tr style="background:${bgFest};border-bottom:2px solid #fff">
      <td class="col-subtil col-pos">${i+1}</td>
      <td>${titolFilm(f)}</td>
      <td class="col-subtil">${f.director}</td>
      <td class="col-premi">${premi}</td>
      <td class="col-center col-subtil">${top100}</td>
      <td class="col-subtil col-decada">${decada}</td>
      <td class="col-num col-subtil">${fmt(f.espectadors)}</td>
    </tr>`;
  }).join('');

  cont.innerHTML = `
    <p class="festival-resum" style="border-left:3px solid ${color};padding-left:12px;margin-bottom:20px">
      <strong>${total} ${pipT('participacions documentades','participaciones documentadas')}</strong> · <strong>${nPremis} ${pipT('premiades','premiadas')}</strong>
    </p>
    <table class="taula-festivals">
      <thead><tr>
        <th class="col-pos">#</th>
        <th style="width:40%">${pipT('Títol','Título')}</th>
        <th class="col-subtil" style="width:12%">${pipT('Direcció','Dirección')}</th>
        <th style="width:22%">${pipT('Premi / Nota','Premio / Nota')}</th>
        <th class="col-center" style="width:60px">Top 100</th>
        <th class="col-subtil" style="width:75px">${pipT('Dècada','Década')}</th>
        <th class="col-num" style="width:85px">${pipT('Espectadors','Espectadores')} <sup><a href="notes.html#n7">[7]</a></sup></th>
      </tr></thead>
      <tbody>${files}</tbody>
    </table>`;
}

/* ============================================================
   FORA DE COMPETICIÓ — CONTEXT, FORA DEL CORPUS PRINCIPAL
   ============================================================ */
function construirForaCompeticio(festival, seccioId) {
  const cont = document.getElementById(seccioId);
  if (!cont) return;

  const films = foraCompeticioData
    .filter(f => f.festival === festival)
    .sort((a,b) => a.any - b.any);
  if (!films.length) return;

  const cid = `fora-${festival.replace(/\s/g,'-').replace(/è/g,'e').replace(/í/g,'i')}`;
  const files = films.map((f, i) => {
    const nota = PIP_ES ? (f.nota_es || f.nota || '—') : (f.nota || '—');
    const decada = PIP_ES ? (f.decada_es || f.decada || '—') : (f.decada || '—');
    const top100 = f.top100 || '—';
    const espectadors = f.espectadors || '—';
    return `<tr class="film-context-festival">
      <td class="col-subtil col-pos">${i+1}</td>
      <td>${titolFilm(f)}</td>
      <td class="col-subtil">${f.director}</td>
      <td class="col-premi">${nota}</td>
      <td class="col-center col-subtil">${top100}</td>
      <td class="col-subtil col-decada">${decada}</td>
      <td class="col-num col-subtil">${espectadors}</td>
    </tr>`;
  }).join('');

  cont.innerHTML = `
    <div class="fora-competicio-bloc">
      <button class="btn-context fora-competicio-toggle" type="button" aria-expanded="false" aria-controls="${cid}" onclick="toggleForaCompeticio('${cid}', this, ${films.length})">
        + ${pipT(
          `Altres participacions a la secció oficial fora de competició (${films.length} pel·lícules)`,
          `Otras participaciones en la sección oficial fuera de competición (${films.length} películas)`
        )}
      </button>
      <div id="${cid}" class="fora-competicio-contingut" hidden>
        <table class="taula-festivals taula-festivals-context">
          <thead><tr>
            <th class="col-pos">#</th>
            <th style="width:40%">${pipT('Títol','Título')}</th>
            <th class="col-subtil" style="width:12%">${pipT('Direcció','Dirección')}</th>
            <th style="width:22%">${pipT('Premi / nota','Premio / nota')}</th>
            <th class="col-center" style="width:60px">Top 100</th>
            <th class="col-subtil" style="width:75px">${pipT('Dècada','Década')}</th>
            <th class="col-num" style="width:85px">${pipT('Espectadors','Espectadores')} <sup><a href="notes.html#n7">[7]</a></sup></th>
          </tr></thead>
          <tbody>${files}</tbody>
        </table>
      </div>
    </div>`;
}

function toggleForaCompeticio(id, boto, n) {
  const cont = document.getElementById(id);
  if (!cont) return;
  const obre = cont.hidden;
  cont.hidden = !obre;
  boto.setAttribute('aria-expanded', String(obre));
  boto.textContent = obre
    ? `− ${pipT(
        `Altres participacions a la secció oficial fora de competició (${n} pel·lícules)`,
        `Otras participaciones en la sección oficial fuera de competición (${n} películas)`
      )}`
    : `+ ${pipT(
        `Altres participacions a la secció oficial fora de competició (${n} pel·lícules)`,
        `Otras participaciones en la sección oficial fuera de competición (${n} películas)`
      )}`;
  if (obre && window.PiP_aplicaFade) window.PiP_aplicaFade();
}

/* ============================================================
   RÀNQUING PER ESPECTADORS
   ============================================================ */
function construirRànquingEspectadors() {
  const cont = document.getElementById('taula-ranking-espectadors');
  if (!cont) return;

  let html = '';
  ['Cannes','Venècia','Berlín','Sant Sebastià'].forEach(festival => {
    const filmsAmbDades = festivalsData.filter(f => f.festival === festival && f.espectadors)
      .sort((a,b) => b.espectadors - a.espectadors);
    const filmsSenseDades = festivalsData.filter(f => f.festival === festival && !f.espectadors);
    const films = filmsAmbDades; // per a la mitjana i el recompte
    const totalFilms = filmsAmbDades.length + filmsSenseDades.length;
    const top10  = filmsAmbDades.slice(0, 10);
    const resta  = filmsAmbDades.slice(10);
    const cid    = `resp-${festival.replace(/\s/g,'-')}`;
    const color  = FC[festival];

    const mitjana = calcularMitjana(films);
    const medianaTxt = mitjana ? `${pipT('Mitjana de tots els films documentats','Media de todos los films seleccionados')}: ${fmt(mitjana)} ${pipT('espectadors','espectadores')}` : '';

    const fila = (f, i) => {
      const bg = i % 2 === 0 ? '#ffffff' : '#f7f7f7';
      return `<tr style="background:${bg};border-bottom:2px solid #fff">
        <td class="col-pos">${i+1}</td>
        <td>${titolFilm(f)}</td>
        <td class="col-subtil">${f.director}</td>
        <td class="col-center">${f.premiat ? '<span class="estrella">★</span>' : ''}</td>
        <td class="col-center col-subtil">${f.top100_pos ? '#' + f.top100_pos : '—'}</td>
        <td class="col-num col-subtil">${fmt(f.espectadors)}</td>
      </tr>`;
    };

    const filaSenseDades = (f) => {
      return `<tr style="display:none;background:#f7f7f7;border-bottom:2px solid #fff" class="fila-extra-${cid}">
        <td class="col-pos">—</td>
        <td>${titolFilm(f)}</td>
        <td class="col-subtil">${f.director}</td>
        <td class="col-center">${f.premiat ? '<span class="estrella">★</span>' : ''}</td>
        <td class="col-center col-subtil">—</td>
        <td class="col-num col-subtil" style="color:#aaa">s/d</td>
      </tr>`;
    };

    html += `
      <h2 class="subtitol-festival-ranking" style="margin-top:32px;color:${color}">${festivalLabel(festival)}</h2>
      <p class="festival-mediana">${medianaTxt}</p>
      <table class="taula-festivals pip-cols-prestigi"><colgroup><col style="width:52px"><col><col style="width:24%"><col style="width:50px"><col style="width:65px"><col style="width:115px"></colgroup>
        <thead><tr>
          <th class="col-pos">#</th>
          <th>${pipT('Títol','Título')}</th>
          <th class="col-subtil">${pipT('Direcció','Dirección')}</th>
          <th class="col-center" style="width:50px">${pipT('Premi','Premio')}</th>
          <th class="col-center" style="width:65px">T100</th>
          <th class="col-num" style="text-align:right;white-space:nowrap">${pipT('Espect.','Espect.')} <sup><a href="notes.html#n7">[7]</a></sup></th>
        </tr></thead>
        <tbody>
          ${top10.map((f,i) => fila(f,i)).join('')}
          ${(resta.length || filmsSenseDades.length) ? `
            <tr class="fila-boto-context">
              <td colspan="6">
                <button class="btn-context" onclick="expandirRankEsp('${cid}',this)">
                  ${pipT(`+ Veure tots els ${totalFilms} films`,`+ Ver los ${totalFilms} films`)}
                </button>
              </td>
            </tr>
            ${resta.map((f,i) => fila(f,i+10).replace('<tr style="', '<tr class="fila-extra-'+cid+'" style="display:none;')).join('')}
            ${filmsSenseDades.map(f => filaSenseDades(f)).join('')}
          ` : ''}
        </tbody>
      </table>`;
  });
  cont.innerHTML = html;
}

window.expandirRankEsp = function(cid, btn) {
  const files = document.querySelectorAll(`.fila-extra-${cid}`);
  const visible = files.length > 0 && files[0].style.display !== 'none';
  files.forEach(tr => tr.style.display = visible ? 'none' : '');
  btn.textContent = visible ? pipT('+ Veure tots els films', '+ Ver todos los films') : pipT('− Amagar','− Ocultar');
};

/* ============================================================
   RÀNQUING PER ESPECTADORS — ACADÈMIES
   ============================================================ */
async function construirRànquingAcademiesEspectadors() {

  const cont = document.getElementById('taula-ranking-academies');
  if (!cont) return;

  try {
    const [rOscar, rEfa] = await Promise.all([
      fetch(pipPath('data/oscar.json')),
      fetch(pipPath('data/efa.json')),
    ]);
    if (!rOscar.ok) throw new Error('Oscar HTTP ' + rOscar.status);
    if (!rEfa.ok) throw new Error('EFA HTTP ' + rEfa.status);

    const [oscarData, efaData] = await Promise.all([rOscar.json(), rEfa.json()]);

    const academies = [
      { nom: 'Oscar', color: '#c8a000', films: oscarData.films || [] },
      { nom: 'EFA',   color: '#C5AE63', films: efaData.films || [] },
    ];

    const blocAcademia = ({ nom, color, films }) => {
      const filmsAmbDades = films
        .filter(f => f.espectadors != null && f.espectadors > 0)
        .sort((a,b) => b.espectadors - a.espectadors);
      const filmsSenseDades = films.filter(f => f.espectadors == null || f.espectadors <= 0);
      const totalFilms = films.length;
      const top10 = filmsAmbDades.slice(0, 10);
      const resta = filmsAmbDades.slice(10);
      const cid = `resp-acad-${nom.toLowerCase()}`;
      const mitjana = calcularMitjana(filmsAmbDades);
      const mitjanaTxt = mitjana
        ? `${pipT('Mitjana de tots els films documentats','Media de todos los films documentados')}: ${fmt(mitjana)} ${pipT('espectadors','espectadores')}`
        : '';

      const fila = (f, i, extraClass = '') => `<tr${extraClass ? ` class="${extraClass}"` : ''} style="${extraClass ? 'display:none;' : ''}background:${i % 2 === 0 ? '#ffffff' : '#f7f7f7'};border-bottom:2px solid #fff">
        <td class="col-pos">${i + 1}</td>
        <td>${titolFilm(f)}</td>
        <td class="col-subtil">${f.director}</td>
        <td class="col-center">${(f.reconeixement || '').includes('★') ? '<span class="estrella">★</span>' : ''}</td>
        <td class="col-center col-subtil">${f.top100_pos ? '#' + f.top100_pos : '—'}</td>
        <td class="col-num col-subtil">${fmt(f.espectadors)}</td>
      </tr>`;

      const filaSenseDades = (f) => `<tr style="display:none;background:#f7f7f7;border-bottom:2px solid #fff" class="fila-extra-${cid}">
        <td class="col-pos">—</td>
        <td>${titolFilm(f)}</td>
        <td class="col-subtil">${f.director}</td>
        <td class="col-center">${(f.reconeixement || '').includes('★') ? '<span class="estrella">★</span>' : ''}</td>
        <td class="col-center col-subtil">${f.top100_pos ? '#' + f.top100_pos : '—'}</td>
        <td class="col-num col-subtil" style="color:#aaa">s/d</td>
      </tr>`;

      return `
        <h2 class="subtitol-festival-ranking" style="margin-top:32px;color:${color}">${nom}</h2>
        <p class="festival-mediana">${mitjanaTxt}</p>
        <table class="taula-festivals pip-cols-prestigi"><colgroup><col style="width:52px"><col><col style="width:24%"><col style="width:50px"><col style="width:65px"><col style="width:115px"></colgroup>
          <thead><tr>
            <th class="col-pos">#</th>
            <th>${pipT('Títol','Título')}</th>
            <th class="col-subtil">${pipT('Direcció','Dirección')}</th>
            <th class="col-center" style="width:50px">${pipT('Premi','Premio')}</th>
            <th class="col-center" style="width:65px">T100</th>
            <th class="col-num" style="text-align:right;white-space:nowrap">${pipT('Espect.','Espect.')} <sup><a href="${PIP_ES ? '../es/notes.html#n7' : 'notes.html#n7'}">[7]</a></sup></th>
          </tr></thead>
          <tbody>
            ${top10.map((f,i) => fila(f,i)).join('')}
            ${(resta.length || filmsSenseDades.length) ? `
              <tr class="fila-boto-context">
                <td colspan="6">
                  <button class="btn-context" onclick="expandirRankEsp('${cid}',this)">
                    ${pipT(`+ Veure tots els ${totalFilms} films`, `+ Ver los ${totalFilms} films`)}
                  </button>
                </td>
              </tr>
              ${resta.map((f,i) => fila(f,i+10, `fila-extra-${cid}`)).join('')}
              ${filmsSenseDades.map(f => filaSenseDades(f)).join('')}
            ` : ''}
          </tbody>
        </table>`;
    };

    cont.innerHTML = academies.map(blocAcademia).join('');

    if (window.PiP_aplicaFade) window.PiP_aplicaFade();
  } catch (e) {
    console.error('Error carregant el rànquing d’acadèmies:', e);
  }
}

document.addEventListener('DOMContentLoaded', construirRànquingAcademiesEspectadors);

/* ============================================================
   RÀNQUING DIRECTORS
   ============================================================ */
async function construirRànquingDirectors() {
  const cont25 = document.getElementById('taula-ranking-directors-top25');
  const cont10 = document.getElementById('taula-ranking-directors-top10');
  const cont3  = document.getElementById('taula-ranking-directors-top3');
  if (!cont25) return;

  const OSCAR_COLOR = '#c8a000';

  // Àlies per agrupar membres de col·lectius sota un representant
  const ALIASES_DIRS = [
    { clau: 'Arregi', nom: 'Aitor Arregi' },
  ];

  // Normalitza només els casos en què el nom de l'Oscar no coincideix
  // exactament amb el que fem servir al corpus de festivals.
  const normalitzaDirectorOscar = (nom) => {
    if ((nom || '').includes('Fernando Trueba')) return 'Fernando Trueba';
    if (nom === 'J. A. Bayona') return 'J.A. Bayona';
    if (nom === 'Alejandro González Iñárritu') return 'Alejandro G. Iñárritu';
    return nom;
  };

  const dirs = {};
  const asseguraDir = (nom) => {
    if (!dirs[nom]) dirs[nom] = {
      nom,
      total_sel: 0, total_premis: 0,
      o_sel:0, o_pr:0,
      c_sel:0, c_pr:0, b_sel:0, b_pr:0, v_sel:0, v_pr:0, s_sel:0, s_pr:0,
    };
    return dirs[nom];
  };

  festivalsData.forEach(f => {
    let d = f.director;
    for (const alias of ALIASES_DIRS) {
      if (f.director.includes(alias.clau)) { d = alias.nom; break; }
    }
    const dir = asseguraDir(d);
    dir.total_sel++;
    if (f.premiat) dir.total_premis++;
    if      (f.festival==='Cannes')        { dir.c_sel++; if(f.premiat) dir.c_pr++; }
    else if (f.festival==='Berlín')        { dir.b_sel++; if(f.premiat) dir.b_pr++; }
    else if (f.festival==='Venècia')       { dir.v_sel++; if(f.premiat) dir.v_pr++; }
    else if (f.festival==='Sant Sebastià') { dir.s_sel++; if(f.premiat) dir.s_pr++; }
  });

  // Baseline v1.2: quatre festivals, abans d'afegir l'Oscar.
  // És la referència de la columna Var. del Top 25 compost.
  const llistaFestivals = Object.values(dirs).sort((a,b) =>
    b.total_sel-a.total_sel || b.total_premis-a.total_premis ||
    b.c_sel-a.c_sel || b.v_sel-a.v_sel || b.b_sel-a.b_sel || b.s_sel-a.s_sel ||
    a.nom.localeCompare(b.nom, PIP_ES ? 'es' : 'ca')
  );
  const posicioFestivals = new Map(llistaFestivals.map((d,i) => [d.nom, i+1]));

  // Oscar: cada film reconegut compta una presència; ★ indica que aquell film
  // va obtenir almenys un Oscar. No comptem el nombre de nominacions o estatuetes.
  let oscarFilms = [];
  try {
    const rOscar = await fetch(pipPath('data/oscar.json'));
    if (!rOscar.ok) throw new Error('Oscar HTTP ' + rOscar.status);
    const oscarData = await rOscar.json();
    oscarFilms = oscarData.films || [];
    oscarFilms.forEach(f => {
      const nom = normalitzaDirectorOscar(f.director);
      const dir = asseguraDir(nom);
      dir.o_sel++;
      if ((f.reconeixement || '').includes('★')) dir.o_pr++;
    });
  } catch (e) {
    console.error('Error carregant Oscar per al rànquing de directors:', e);
  }

  // Índex compost: Oscar + quatre festivals.
  // Desempat: premis i després jerarquia Oscar > Cannes > Venècia > Berlín > Sant Sebastià.
  const llistaComposta = Object.values(dirs).map(d => ({
    ...d,
    total_comp: d.total_sel + d.o_sel,
    premis_comp: d.total_premis + d.o_pr,
  })).sort((a,b) =>
    b.total_comp-a.total_comp || b.premis_comp-a.premis_comp ||
    b.o_sel-a.o_sel || b.c_sel-a.c_sel || b.v_sel-a.v_sel || b.b_sel-a.b_sel || b.s_sel-a.s_sel ||
    a.nom.localeCompare(b.nom, PIP_ES ? 'es' : 'ca')
  );
  const posicioComposta = new Map(llistaComposta.map((d,i) => [d.nom, i+1]));

  // CORREGIT: sempre mostra ★N, fins i tot quan N=1
  const cel = (sel, pr, color) => {
    if (!sel) return `<td class="col-center col-subtil">—</td>`;
    const pr_txt = pr ? ` <span style="color:${color}">★${pr}</span>` : '';
    return `<td class="col-center">${sel}${pr_txt}</td>`;
  };

  const celTotal = (pr) => {
    if (!pr) return `<td class="col-center col-subtil">—</td>`;
    return `<td class="col-center">★${pr}</td>`;
  };

  const varHtml = (nom, posNova) => {
    const posAntiga = posicioFestivals.get(nom);
    if (!posAntiga || posAntiga > 25) return `<span class="var-nou">${pipT("NOU","NUEVO")}</span>`;
    const dif = posAntiga - posNova;
    if (dif > 0) return `<span class="var-up">↑${dif}</span>`;
    if (dif < 0) return `<span class="var-down">↓${Math.abs(dif)}</span>`;
    return `<span class="var-eq">=</span>`;
  };

  // Top 10: variació respecte del rànquing compost immediatament anterior.
  // Si el director era fora del Top 25, apareix com a NOU, igual que al Top 25 compost.
  const varHtmlTop10 = (nom, posNova) => {
    const posAntiga = posicioComposta.get(nom);
    if (!posAntiga || posAntiga > 25) return `<span class="var-nou">${pipT("NOU","NUEVO")}</span>`;
    const dif = posAntiga - posNova;
    if (dif > 0) return `<span class="var-up">↑${dif}</span>`;
    if (dif < 0) return `<span class="var-down">↓${Math.abs(dif)}</span>`;
    return `<span class="var-eq">=</span>`;
  };

  /* --- TOP 25 OSCAR I TOTS ELS FESTIVALS --- */
  const top25 = llistaComposta.slice(0, 25);
  let _dirCtr = 0;

  const filmsDir = (d) => {
    const blocs = [];

    const filmsOscar = oscarFilms.filter(f => normalitzaDirectorOscar(f.director) === d.nom);
    if (filmsOscar.length) {
      const items = filmsOscar.map(f => {
        const pr = (f.reconeixement || '').includes('★') ? `<span class="estrella">★</span> ` : '';
        return `<strong><em>${f.titol}</em></strong> ${pr}<span class="film-any">(${f.any})</span>`;
      }).join(' · ');
      blocs.push(`<div class="dir-films-bloc"><span class="dir-films-grup" style="color:${OSCAR_COLOR};margin-bottom:2px;line-height:1.2">Oscar</span><div>${items}</div></div>`);
    }

    const fests = ['Cannes','Venècia','Berlín','Sant Sebastià'];
    const aliasClau25 = ALIASES_DIRS.find(a => a.nom === d.nom)?.clau;
    fests.forEach(fest => {
      const films = festivalsData.filter(f => f.festival === fest &&
        (aliasClau25 ? f.director.includes(aliasClau25) : f.director === d.nom));
      if (!films.length) return;
      const items = films.map(f => {
        const pr = f.premiat ? `<span class="estrella">★</span> ` : '';
        return `<strong><em>${f.titol}</em></strong> ${pr}<span class="film-any">(${f.any})</span>`;
      }).join(' · ');
      blocs.push(`<div class="dir-films-bloc"><span class="dir-films-grup" style="color:${FC[fest]};margin-bottom:2px;line-height:1.2">${festivalLabel(fest)}</span><div>${items}</div></div>`);
    });
    return `<div style="display:flex;flex-direction:column;gap:10px">${blocs.join('')}</div>`;
  };

  const fila25 = (d, i) => {
    const id = `d25-${++_dirCtr}`;
    const idMain = `${id}-main`;
    const idFilms = `${id}-films`;
    const bg25 = i % 2 === 0 ? '#ffffff' : '#f7f7f7';
    return `<tr id="${idMain}" style="background:${bg25};border-bottom:2px solid #fff">
      <td class="col-pos">${i+1}</td>
      <td class="col-var">${varHtml(d.nom, i+1)}</td>
      <td><strong>${d.nom}</strong></td>
      <td class="col-center">${d.total_comp}</td>
      ${celTotal(d.premis_comp)}
      ${cel(d.o_sel, d.o_pr, OSCAR_COLOR)}
      ${cel(d.c_sel, d.c_pr, FC['Cannes'])}
      ${cel(d.v_sel, d.v_pr, FC['Venècia'])}
      ${cel(d.b_sel, d.b_pr, FC['Berlín'])}
      ${cel(d.s_sel, d.s_pr, FC['Sant Sebastià'])}
      <td class="col-center">
        <button class="btn-films-dir" onclick="toggleDirFilms('${idFilms}',this)">+</button>
      </td>
    </tr>
    <tr id="${idFilms}" data-main-row="${idMain}" style="display:none;background:${bg25};border-bottom:2px solid #fff">
      <td colspan="3" style="padding:0;border:0"></td>
      <td colspan="8" style="padding-top:12px;padding-bottom:12px;vertical-align:top">
        <div class="dir-films-list" style="max-width:none;margin-top:0;line-height:1.5">${filmsDir(d)}</div>
      </td>
    </tr>`;
  };

  /* --- TOP 10 TRES GRANS --- */
  const top10_3 = Object.values(dirs)
    .filter(d => d.c_sel+d.b_sel+d.v_sel > 0)
    .sort((a,b) =>
      (b.c_sel+b.v_sel+b.b_sel)-(a.c_sel+a.v_sel+a.b_sel) ||
      (b.c_pr+b.b_pr+b.v_pr)-(a.c_pr+a.b_pr+a.v_pr)
    ).slice(0, 10);

  const filmsDir3 = (d) => {
    const fests = ['Cannes','Venècia','Berlín'];
    const blocs = [];
    fests.forEach(fest => {
      const films = festivalsData.filter(f => f.festival === fest && f.director === d.nom);
      if (!films.length) return;
      const items = films.map(f => {
        const pr = f.premiat ? `<span class="estrella">★</span> ` : '';
        return `<strong><em>${f.titol}</em></strong> ${pr}<span class="film-any">(${f.any})</span>`;
      }).join(' · ');
      blocs.push(`<div class="dir-films-bloc"><span class="dir-films-grup" style="color:${FC[fest]};margin-bottom:2px;line-height:1.2">${festivalLabel(fest)}</span><div>${items}</div></div>`);
    });
    return `<div style="display:flex;flex-direction:column;gap:10px">${blocs.join('')}</div>`;
  };

  const fila3 = (d, i) => {
    const id = `d3-${++_dirCtr}`;
    const idMain = `${id}-main`;
    const idFilms = `${id}-films`;
    const bg3 = i % 2 === 0 ? '#ffffff' : '#f7f7f7';
    return `<tr id="${idMain}" style="background:${bg3};border-bottom:2px solid #fff">
      <td class="col-pos">${i+1}</td>
      <td class="col-var">${varHtmlTop10(d.nom, i+1)}</td>
      <td><strong>${d.nom}</strong></td>
      <td class="col-center">${d.c_sel+d.b_sel+d.v_sel}</td>
      ${celTotal(d.c_pr+d.b_pr+d.v_pr)}
      ${cel(d.c_sel, d.c_pr, FC['Cannes'])}
      ${cel(d.v_sel, d.v_pr, FC['Venècia'])}
      ${cel(d.b_sel, d.b_pr, FC['Berlín'])}
      <td class="col-center">
        <button class="btn-films-dir" onclick="toggleDirFilms('${idFilms}',this)">+</button>
      </td>
    </tr>
    <tr id="${idFilms}" data-main-row="${idMain}" style="display:none;background:${bg3};border-bottom:2px solid #fff">
      <td colspan="3" style="padding:0;border:0"></td>
      <td colspan="6" style="padding-top:12px;padding-bottom:12px;vertical-align:top">
        <div class="dir-films-list" style="max-width:none;margin-top:0;line-height:1.5">${filmsDir3(d)}</div>
      </td>
    </tr>`;
  };

  /* --- TOP 3 MÉS PREMIATS --- */
  // Àlies: agrupa directors d'un col·lectiu sota un representant
  const ALIASES_TOP3 = [
    { clau: 'Arregi', nom: 'Aitor Arregi' },
  ];

  // Pes dels premis: màxim guardó = 10, altres = 1
  const PES_PREMI = (premi) => {
    if (!premi) return 0;
    if (/palma d.or|lle[oó] d.or|os d.or|conxa d.or/i.test(premi)) return 10;
    return 1;
  };

  const top3PerFest = (festival, key_sel, key_pr, key_pes) => {
    const dirsAlies = {};
    festivalsData.filter(f => f.festival === festival).forEach(f => {
      let nomDir = f.director;
      for (const alias of ALIASES_TOP3) {
        if (f.director.includes(alias.clau)) { nomDir = alias.nom; break; }
      }
      if (!dirsAlies[nomDir]) dirsAlies[nomDir] = { nom: nomDir, [key_sel]: 0, [key_pr]: 0, [key_pes]: 0 };
      dirsAlies[nomDir][key_sel]++;
      if (f.premiat) {
        dirsAlies[nomDir][key_pr]++;
        dirsAlies[nomDir][key_pes] += PES_PREMI(f.premi);
      }
    });
    return Object.values(dirsAlies)
      .filter(d => d[key_pr] > 0)
      .sort((a,b) => b[key_pr]-a[key_pr] || b[key_pes]-a[key_pes] || b[key_sel]-a[key_sel])
      .slice(0, 3);
  };

  const top3c = top3PerFest('Cannes','c_sel','c_pr','c_pes');
  const top3v = top3PerFest('Venècia','v_sel','v_pr','v_pes');

  // Berlín: manté l'ordre actual del projecte.
  const _dirsB = {};
  festivalsData.filter(f => f.festival === 'Berlín').forEach(f => {
    let nom = f.director;
    for (const a of ALIASES_TOP3) { if (f.director.includes(a.clau)) { nom = a.nom; break; } }
    if (!_dirsB[nom]) _dirsB[nom] = { nom, b_sel:0, b_pr:0, b_pes:0 };
    _dirsB[nom].b_sel++;
    if (f.premiat) { _dirsB[nom].b_pr++; _dirsB[nom].b_pes += PES_PREMI(f.premi); }
  });
  const _berlinNoms = ['Carlos Saura', 'Manuel Gutiérrez Aragón', 'Vicente Aranda'];
  const top3b = _berlinNoms.map(n => _dirsB[n]).filter(Boolean);

  // Sant Sebastià: manté l'ordre actual del projecte.
  const _dirsS = {};
  festivalsData.filter(f => f.festival === 'Sant Sebastià').forEach(f => {
    let nom = f.director;
    for (const a of ALIASES_TOP3) { if (f.director.includes(a.clau)) { nom = a.nom; break; } }
    if (!_dirsS[nom]) _dirsS[nom] = { nom, s_sel:0, s_pr:0, s_pes:0 };
    _dirsS[nom].s_sel++;
    if (f.premiat) { _dirsS[nom].s_pr++; _dirsS[nom].s_pes += PES_PREMI(f.premi); }
  });
  const _ssNoms = ['Aitor Arregi', 'Alberto Rodríguez', 'Imanol Uribe'];
  const top3s = _ssNoms.map(n => _dirsS[n]).filter(Boolean);

  // Oscar: films premiats > films reconeguts. Cada film premiat compta una vegada,
  // independentment del nombre d'estatuetes obtingudes.
  const _dirsOscar = {};
  oscarFilms.forEach(f => {
    const nom = normalitzaDirectorOscar(f.director);
    if (!_dirsOscar[nom]) _dirsOscar[nom] = { nom, o_sel:0, o_pr:0 };
    _dirsOscar[nom].o_sel++;
    if ((f.reconeixement || '').includes('★')) _dirsOscar[nom].o_pr++;
  });
  const top3o = Object.values(_dirsOscar)
    .filter(d => d.o_pr > 0)
    .sort((a,b) => b.o_pr-a.o_pr || b.o_sel-a.o_sel || a.nom.localeCompare(b.nom, PIP_ES ? 'es' : 'ca'))
    .slice(0, 3);

  // CORREGIT: sempre mostra ★N fins i tot quan N=1
  const celTop3Exp = (d, key_pr, color, fest, id) => {
    if (!d) return '<td class="col-subtil">—</td>';
    const pr = d[key_pr] ? ` <span style="color:${color}">★${d[key_pr]}</span>` : '';
    const aliasClau = ALIASES_TOP3.find(a => a.nom === d.nom)?.clau;
    const films = festivalsData
      .filter(f => f.festival === fest && f.premiat &&
        (aliasClau ? f.director.includes(aliasClau) : f.director === d.nom))
      .map(f => `<strong><em>${f.titol}</em></strong> <span class="film-any">(${f.any})</span>`)
      .join(' · ');
    const nota = d.nom === 'Aitor Arregi' ? '&nbsp;<sup><a href="notes.html#n9">[9]</a></sup>' : '';
    return `<td>${d.nom}${nota}${pr}
      <div id="${id}" class="top3-dir-films" style="display:none">${films}</div>
    </td>`;
  };

  const celTop3Oscar = (d, id) => {
    if (!d) return '<td class="col-subtil">—</td>';
    const pr = d.o_pr ? ` <span style="color:${OSCAR_COLOR}">★${d.o_pr}</span>` : '';
    const films = oscarFilms
      .filter(f => normalitzaDirectorOscar(f.director) === d.nom && (f.reconeixement || '').includes('★'))
      .map(f => `<strong><em>${f.titol}</em></strong> <span class="film-any">(${f.any})</span>`)
      .join(' · ');
    return `<td>${d.nom}${pr}
      <div id="${id}" class="top3-dir-films" style="display:none">${films}</div>
    </td>`;
  };

  cont25.innerHTML = `
    <h3 class="subtitol-ranking-gran">${pipT('Top 25 — Oscar i tots els festivals','Top 25 — Oscar y todos los festivales')}</h3>
    <table class="taula-festivals taula-directors-compost">
      <thead><tr>
        <th class="col-pos">#</th>
        <th class="col-var">Var.</th>
        <th>${pipT('Direcció','Dirección')}</th>
        <th class="col-center">Total</th>
        <th class="col-center">★</th>
        <th class="col-center" style="color:${OSCAR_COLOR}">Oscar</th>
        <th class="col-center" style="color:${FC['Cannes']}">Cannes</th>
        <th class="col-center" style="color:${FC['Venècia']}">${festivalLabel('Venècia')}</th>
        <th class="col-center" style="color:${FC['Berlín']}">Berlín</th>
        <th class="col-center" style="color:${FC['Sant Sebastià']}">${pipT('S. Sebastià','S. Sebastián')}</th>
        <th class="col-center">Films</th>
      </tr></thead>
      <tbody>${top25.map((d,i) => fila25(d,i)).join('')}</tbody>
    </table>`;

  cont10.innerHTML = `
    <h3 class="subtitol-ranking-gran">${pipT('Top 10 — Només Cannes, Venècia i Berlín','Top 10 — Solo Cannes, Venecia y Berlín')}</h3>
    <table class="taula-festivals">
      <thead><tr>
        <th class="col-pos">#</th>
        <th class="col-var">Var.</th>
        <th>${pipT('Direcció','Dirección')}</th>
        <th class="col-center">Total</th>
        <th class="col-center">★</th>
        <th class="col-center" style="color:${FC['Cannes']}">Cannes</th>
        <th class="col-center" style="color:${FC['Venècia']}">${festivalLabel('Venècia')}</th>
        <th class="col-center" style="color:${FC['Berlín']}">Berlín</th>
      </tr></thead>
      <tbody>${top10_3.map((d,i) => fila3(d,i)).join('')}</tbody>
    </table>`;

  cont3.innerHTML = `
    <h3 class="subtitol-ranking-gran">${pipT('Top 3 — Més premiats','Top 3 — Más premiados')}</h3>
    <table class="taula-festivals">
      <thead><tr>
        <th style="width:110px">${pipT('Institució','Institución')}</th>
        <th>${pipT('1r','1.º')}</th>
        <th>${pipT('2n','2.º')}</th>
        <th>${pipT('3r','3.º')}</th>
        <th class="col-center" style="width:40px">Films</th>
      </tr></thead>
      <tbody>
        <tr data-fest="top3-o">
          <td><strong style="color:${OSCAR_COLOR}">Oscar</strong></td>
          ${celTop3Oscar(top3o[0],'top3-o-0')}
          ${celTop3Oscar(top3o[1],'top3-o-1')}
          ${celTop3Oscar(top3o[2],'top3-o-2')}
          <td class="col-center">
            <button class="btn-films-dir" onclick="toggleTop3Films('top3-o',this)">+</button>
          </td>
        </tr>
        <tr data-fest="top3-c">
          <td>${nomFest('Cannes')}</td>
          ${celTop3Exp(top3c[0],'c_pr',FC['Cannes'],'Cannes','top3-c-0')}
          ${celTop3Exp(top3c[1],'c_pr',FC['Cannes'],'Cannes','top3-c-1')}
          ${celTop3Exp(top3c[2],'c_pr',FC['Cannes'],'Cannes','top3-c-2')}
          <td class="col-center">
            <button class="btn-films-dir" onclick="toggleTop3Films('top3-c',this)">+</button>
          </td>
        </tr>
        <tr data-fest="top3-v">
          <td>${nomFest('Venècia')}</td>
          ${celTop3Exp(top3v[0],'v_pr',FC['Venècia'],'Venècia','top3-v-0')}
          ${celTop3Exp(top3v[1],'v_pr',FC['Venècia'],'Venècia','top3-v-1')}
          ${celTop3Exp(top3v[2],'v_pr',FC['Venècia'],'Venècia','top3-v-2')}
          <td class="col-center">
            <button class="btn-films-dir" onclick="toggleTop3Films('top3-v',this)">+</button>
          </td>
        </tr>
        <tr data-fest="top3-b">
          <td>${nomFest('Berlín')}</td>
          ${celTop3Exp(top3b[0],'b_pr',FC['Berlín'],'Berlín','top3-b-0')}
          ${celTop3Exp(top3b[1],'b_pr',FC['Berlín'],'Berlín','top3-b-1')}
          ${celTop3Exp(top3b[2],'b_pr',FC['Berlín'],'Berlín','top3-b-2')}
          <td class="col-center">
            <button class="btn-films-dir" onclick="toggleTop3Films('top3-b',this)">+</button>
          </td>
        </tr>
        <tr data-fest="top3-s">
          <td>${nomFest('Sant Sebastià')}</td>
          ${celTop3Exp(top3s[0],'s_pr',FC['Sant Sebastià'],'Sant Sebastià','top3-s-0')}
          ${celTop3Exp(top3s[1],'s_pr',FC['Sant Sebastià'],'Sant Sebastià','top3-s-1')}
          ${celTop3Exp(top3s[2],'s_pr',FC['Sant Sebastià'],'Sant Sebastià','top3-s-2')}
          <td class="col-center">
            <button class="btn-films-dir" onclick="toggleTop3Films('top3-s',this)">+</button>
          </td>
        </tr>
      </tbody>
    </table>`;

  if (window.PiP_aplicaFade) window.PiP_aplicaFade();
}

window.toggleTop3Films = function(key, btn) {
  const divs = [0,1,2].map(i => document.getElementById(key+'-'+i)).filter(Boolean);
  if (!divs.length) return;
  const vis = divs[0].style.display !== 'none';
  divs.forEach(d => d.style.display = vis ? 'none' : 'block');
  btn.textContent = vis ? '+' : '−';
};

window.toggleDirFilms = function(id, btn) {
  const row = document.getElementById(id);
  if (!row) return;
  const vis = row.style.display !== 'none';
  row.style.display = vis ? 'none' : 'table-row';
  const mainRow = document.getElementById(row.dataset.mainRow || '');
  if (mainRow) mainRow.style.borderBottom = vis ? '2px solid #fff' : '0';
  btn.textContent = vis ? '+' : '−';
};

document.addEventListener('DOMContentLoaded', carregarFestivals);


/* ============================================================
   OSCAR — v1.2 (només CA de moment)
   ============================================================ */
function oscarMarcaPremi(text) {
  return (text || '—').replace(/★/g, '<span class="estrella oscar-estrella">★</span>');
}

function oscarReconeixement(f) {
  return oscarMarcaPremi(PIP_ES ? (f.reconeixement_es || f.reconeixement) : f.reconeixement);
}

async function construirOscar() {
  const cont = document.getElementById('taula-oscar');
  const contProf = document.getElementById('taula-oscar-professionals');
  if (!cont || !contProf) return;

  try {
    const r = await fetch(pipPath('data/oscar.json'));
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const data = await r.json();

    const films = data.films || [];
    const professionals = data.professionals || [];
    const premiades = films.filter(f => (f.reconeixement || '').includes('★')).length;

    const files = films.map((f, i) => {
      const top100 = f.top100_pos ? `#${f.top100_pos}` : '—';
      const decada = (PIP_ES ? (f.decada_es || f.decada) : f.decada) || '—';
      return `<tr>
        <td class="col-subtil col-pos">${i + 1}</td>
        <td>${titolFilm(f)}</td>
        <td class="col-subtil">${f.director}</td>
        <td class="col-premi">${oscarReconeixement(f)}</td>
        <td class="col-center col-subtil">${top100}</td>
        <td class="col-subtil col-decada">${decada}</td>
        <td class="col-num col-subtil">${fmt(f.espectadors)}</td>
      </tr>`;
    }).join('');

    cont.innerHTML = `
      <p class="festival-resum oscar-resum">
        <strong>${films.length} ${pipT('participacions documentades','participaciones documentadas')}</strong> ·
        <strong>${premiades} ${pipT('premiades','premiadas')}</strong>
      </p>
      <table class="taula-festivals taula-oscar-principal">
        <thead><tr>
          <th class="col-pos">#</th>
          <th style="width:40%">${pipT('Títol','Título')}</th>
          <th class="col-subtil" style="width:12%">${pipT('Direcció','Dirección')}</th>
          <th style="width:22%">${pipT('Reconeixement','Reconocimiento')}</th>
          <th class="col-center" style="width:60px">Top 100</th>
          <th class="col-subtil" style="width:75px">${pipT('Dècada','Década')}</th>
          <th class="col-num" style="width:85px">${pipT('Espectadors','Espectadores')} <sup><a href="${PIP_ES ? '../es/notes.html#n7' : 'notes.html#n7'}">[7]</a></sup></th>
        </tr></thead>
        <tbody>${files}</tbody>
      </table>`;

    const filesProf = professionals.map((f, i) => `<tr>
      <td class="col-subtil col-pos">${i + 1}</td>
      <td>${f.professional}</td>
      <td><strong><em>${f.pellicula}</em></strong> <span class="film-any">(${f.any})</span></td>
      <td>${oscarMarcaPremi(PIP_ES ? (f.reconeixement_es || f.reconeixement) : f.reconeixement)}</td>
    </tr>`).join('');

    contProf.innerHTML = `
      <div class="oscar-professionals-bloc">
        <button class="btn-context oscar-professionals-toggle" type="button"
          aria-expanded="false"
          aria-controls="oscar-professionals-contingut"
          onclick="toggleOscarProfessionals('oscar-professionals-contingut', this)">
          + ${pipT('Professionals en produccions estrangeres (23 reconeixements)','Profesionales en producciones extranjeras (23 reconocimientos)')}
        </button>
        <div id="oscar-professionals-contingut" class="oscar-professionals-contingut" hidden>
          <table class="taula-festivals taula-festivals-context taula-oscar-professionals">
            <thead><tr>
              <th class="col-pos">#</th>
              <th style="width:28%">${pipT('Professional','Profesional')}</th>
              <th style="width:32%">${pipT('Títol','Título')}</th>
              <th>${pipT('Reconeixement','Reconocimiento')}</th>
            </tr></thead>
            <tbody>${filesProf}</tbody>
          </table>
        </div>
      </div>`;

    if (window.PiP_aplicaFade) window.PiP_aplicaFade();
  } catch (e) {
    console.error('Error carregant Oscar:', e);
  }
}

function toggleOscarProfessionals(id, boto) {
  const cont = document.getElementById(id);
  if (!cont) return;

  const obre = cont.hidden;
  cont.hidden = !obre;
  boto.setAttribute('aria-expanded', String(obre));
  boto.textContent = `${obre ? '−' : '+'} ${pipT('Professionals en produccions estrangeres (23 reconeixements)','Profesionales en producciones extranjeras (23 reconocimientos)')}`;

  if (obre && window.PiP_aplicaFade) window.PiP_aplicaFade();
}

document.addEventListener('DOMContentLoaded', construirOscar);

/* ============================================================
   EFA — v1.2 (només CA de moment)
   ============================================================ */
function efaMarcaPremi(text) {
  return (text || '—').replace(/★/g, '<span class="estrella efa-estrella">★</span>');
}

function efaFilaFilm(f, i) {
  const top100 = f.top100_pos ? `#${f.top100_pos}` : '—';
  const decada = (PIP_ES ? (f.decada_es || f.decada) : f.decada) || '—';
  return `<tr>
    <td class="col-subtil col-pos">${i + 1}</td>
    <td>${titolFilm(f)}</td>
    <td class="col-subtil">${f.director}</td>
    <td class="col-premi">${efaMarcaPremi(PIP_ES ? (f.reconeixement_es || f.reconeixement) : f.reconeixement)}</td>
    <td class="col-center col-subtil">${top100}</td>
    <td class="col-subtil col-decada">${decada}</td>
    <td class="col-num col-subtil">${fmt(f.espectadors)}</td>
  </tr>`;
}

function efaFilaContextFilm(f, i) {
  return `<tr>
    <td class="col-subtil col-pos">${i + 1}</td>
    <td>${titolFilm(f)}</td>
    <td class="col-subtil">${f.director}</td>
    <td class="col-premi">${efaMarcaPremi(PIP_ES ? (f.reconeixement_es || f.reconeixement) : f.reconeixement)}</td>
  </tr>`;
}

function efaFilaProfessional(f, i) {
  return `<tr>
    <td class="col-subtil col-pos">${i + 1}</td>
    <td>${f.professional}</td>
    <td><strong><em>${f.pellicula}</em></strong> <span class="film-any">(${f.any})</span></td>
    <td>${efaMarcaPremi(PIP_ES ? (f.reconeixement_es || f.reconeixement) : f.reconeixement)}</td>
  </tr>`;
}

function efaBlocDesplegable(id, etiqueta, contingut) {
  return `<div class="efa-context-bloc">
    <button class="btn-context efa-context-toggle" type="button"
      aria-expanded="false" aria-controls="${id}" data-label="${etiqueta}"
      onclick="toggleEfaBloc('${id}', this)">+ ${etiqueta}</button>
    <div id="${id}" class="efa-context-contingut" hidden>${contingut}</div>
  </div>`;
}

async function construirEfa() {
  const cont = document.getElementById('taula-efa');
  const contPublic = document.getElementById('taula-efa-public');
  const contProf = document.getElementById('taula-efa-professionals');
  const contTraj = document.getElementById('taula-efa-trajectoria');
  if (!cont || !contPublic || !contProf || !contTraj) return;

  try {
    const r = await fetch(pipPath('data/efa.json'));
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const data = await r.json();

    const films = data.films || [];
    const publicFilms = data.public || [];
    const professionals = data.professionals || [];
    const trajectory = data.trajectory || [];
    const premiades = films.filter(f => (f.reconeixement || '').includes('★')).length;

    cont.innerHTML = `
      <p class="festival-resum efa-resum">
        <strong>${films.length} ${pipT('participacions documentades','participaciones documentadas')}</strong> ·
        <strong>${premiades} ${pipT('premiades','premiadas')}</strong>
      </p>
      <table class="taula-festivals taula-efa-principal">
        <thead><tr>
          <th class="col-pos">#</th>
          <th style="width:40%">${pipT('Títol','Título')}</th>
          <th class="col-subtil" style="width:12%">${pipT('Direcció','Dirección')}</th>
          <th style="width:22%">${pipT('Reconeixement','Reconocimiento')}</th>
          <th class="col-center" style="width:60px">Top 100</th>
          <th class="col-subtil" style="width:75px">${pipT('Dècada','Década')}</th>
          <th class="col-num" style="width:85px">${pipT('Espectadors','Espectadores')} <sup><a href="${PIP_ES ? '../es/notes.html#n7' : 'notes.html#n7'}">[7]</a></sup></th>
        </tr></thead>
        <tbody>${films.map(efaFilaFilm).join('')}</tbody>
      </table>`;

    const publicPremiades = publicFilms.filter(f => (f.reconeixement || '').includes('★')).length;
    contPublic.innerHTML = efaBlocDesplegable(
      'efa-public-contingut',
      pipT(`Premis del públic i altres votacions (${publicFilms.length} pel·lícules)`,`Premios del público y otras votaciones (${publicFilms.length} películas)`),
      `       <table class="taula-festivals taula-festivals-context taula-efa-public">
         <thead><tr>
           <th class="col-pos">#</th>
           <th style="width:38%">${pipT('Títol','Título')}</th>
           <th class="col-subtil" style="width:22%">${pipT('Direcció','Dirección')}</th>
           <th>${pipT('Reconeixement','Reconocimiento')}</th>
         </tr></thead>
         <tbody>${publicFilms.map(efaFilaContextFilm).join('')}</tbody>
       </table>`
    );

    contProf.innerHTML = efaBlocDesplegable(
      'efa-professionals-contingut',
      pipT(`Professionals en produccions estrangeres (${professionals.length} reconeixements)`,`Profesionales en producciones extranjeras (${professionals.length} reconocimientos)`),
      `<table class="taula-festivals taula-festivals-context taula-efa-context-professionals">
        <thead><tr>
          <th class="col-pos">#</th>
          <th style="width:28%">${pipT('Professional','Profesional')}</th>
          <th style="width:32%">${pipT('Títol','Título')}</th>
          <th>${pipT('Reconeixement','Reconocimiento')}</th>
        </tr></thead>
        <tbody>${professionals.map(efaFilaProfessional).join('')}</tbody>
      </table>`
    );

    const trajRows = trajectory.map((f, i) => `<tr>
      <td class="col-subtil col-pos">${i + 1}</td>
      <td>${f.professional}</td>
      <td>${efaMarcaPremi(PIP_ES ? (f.reconeixement_es || f.reconeixement) : f.reconeixement)}</td>
    </tr>`).join('');

    contTraj.innerHTML = efaBlocDesplegable(
      'efa-trajectoria-contingut',
      pipT(`Distincions personals i de trajectòria (${trajectory.length} reconeixements)`,`Distinciones personales y de trayectoria (${trajectory.length} reconocimientos)`),
      `<table class="taula-festivals taula-festivals-context taula-efa-trajectoria">
        <thead><tr>
          <th class="col-pos">#</th>
          <th style="width:34%">${pipT('Professional','Profesional')}</th>
          <th>${pipT('Reconeixement','Reconocimiento')}</th>
        </tr></thead>
        <tbody>${trajRows}</tbody>
      </table>`
    );

    if (window.PiP_aplicaFade) window.PiP_aplicaFade();
  } catch (e) {
    console.error('Error carregant EFA:', e);
  }
}

function toggleEfaBloc(id, boto) {
  const cont = document.getElementById(id);
  if (!cont) return;

  const obre = cont.hidden;
  cont.hidden = !obre;
  boto.setAttribute('aria-expanded', String(obre));
  boto.textContent = `${obre ? '−' : '+'} ${boto.dataset.label || ''}`;

  if (obre && window.PiP_aplicaFade) window.PiP_aplicaFade();
}

document.addEventListener('DOMContentLoaded', construirEfa);

