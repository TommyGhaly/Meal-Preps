/* ═══════════════════════════════════════════════════════════════
   MEAL PREP — application logic
   ═══════════════════════════════════════════════════════════════ */

const DAYS  = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const MEALS = ['breakfast','lunch','dinner','snack'];
/* `short` is used where space is tight — planner slots and picker headings */
const MEAL_INFO = {
  breakfast: { label:'Breakfast',       short:'Breakfast' },
  lunch:     { label:'Lunch',           short:'Lunch'     },
  dinner:    { label:'Dinner',          short:'Dinner'    },
  snack:     { label:'Snacks & Drinks', short:'Snack'     }
};
const DIET_LABEL = { vegan:'Vegan', pescatarian:'Pescatarian', vegetarian:'Vegetarian', omnivore:'No restrictions' };
const AISLE_EMOJI = {
  'Produce':'🥬','Meat':'🥩','Seafood':'🐟','Dairy & Eggs':'🥚',
  'Dairy Alternatives':'🥛','Grains & Bread':'🌾','Pantry':'🥫',
  'Frozen':'🧊','Spices & Herbs':'🌿','Nuts & Seeds':'🥜'
};
const AISLE_ORDER = ['Produce','Meat','Seafood','Dairy & Eggs','Dairy Alternatives',
  'Grains & Bread','Frozen','Pantry','Nuts & Seeds','Spices & Herbs'];

/* Diet inclusion — which recipe diets appear under each tab.
   "Pescatarian" here means vegan + seafood: no dairy, no eggs. So a
   vegetarian dish (eggs/dairy, no meat) does NOT belong in that tab —
   it only shows under No Restrictions. */
const DIET_FILTER = {
  all:          ['vegan','pescatarian','vegetarian','omnivore'],
  pescatarian:  ['vegan','pescatarian'],
  vegan:        ['vegan']
};

const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const byId = id => RECIPES.find(r => r.id === id);
const dietPillLabel = d => d === 'omnivore' ? 'Omnivore' : DIET_LABEL[d] || d;

/* ───────────────────────── state ───────────────────────── */
const STORE_KEY = 'mise.v1';
const defaultState = () => ({
  view:'cookbook', diet:'all', meal:'all', search:'', sort:'default',
  plan:{},          // "Monday|breakfast" -> { id, portions }
  checked:{},       // shopping list check keys
  calGoal:2000,
  totalsBasis:'week'
});
let state = load();

function load(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const s = Object.assign(defaultState(), parsed);
    // drop plan entries whose recipe no longer exists
    Object.keys(s.plan).forEach(k => { if(!byId(s.plan[k]?.id)) delete s.plan[k]; });
    return s;
  }catch(e){ return defaultState(); }
}
function save(){
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){}
}

/* ───────────────────────── helpers ───────────────────────── */
const FRACTIONS = [[.125,'⅛'],[.25,'¼'],[.333,'⅓'],[.375,'⅜'],[.5,'½'],
                   [.625,'⅝'],[.666,'⅔'],[.75,'¾'],[.875,'⅞']];

function fmtQty(n){
  if(n == null || isNaN(n)) return '';
  const rounded = Math.round(n * 100) / 100;
  const whole = Math.floor(rounded);
  const frac  = rounded - whole;
  let best = null, bestDiff = .06;
  for(const [val, glyph] of FRACTIONS){
    const d = Math.abs(frac - val);
    if(d < bestDiff){ bestDiff = d; best = glyph; }
  }
  if(frac < .05) return String(whole);
  if(best) return whole ? `${whole}${best}` : best;
  return String(Math.round(rounded * 10) / 10);
}
const IRREGULAR = { bunch:'bunches', loaf:'loaves', inch:'inch' };
const NO_PLURAL = ['tsp','tbsp','oz','lb','inch'];

/* ── unit maths for the shopping list ────────────────────────────
   Recipes are written in whatever unit reads best, so the same
   ingredient can arrive as "¾ lb" from one recipe and "5 oz" from
   another. Everything is folded down to a canonical base unit for
   adding up, then expanded back to whatever reads best for the total. */
const UNIT_CONV = {
  tsp:{ base:'tsp', f:1 }, tbsp:{ base:'tsp', f:3 }, cup:{ base:'tsp', f:48 },
  oz:{ base:'oz', f:1 },   lb:{ base:'oz', f:16 }
};
const COUNT_UNITS = ['whole','can','clove','slice','sheet','head','bunch','loaf','sprig','stalk','scoop','inch'];

const toBase = (qty, unit) => {
  const c = UNIT_CONV[unit];
  return c ? { qty: qty * c.f, unit: c.base } : { qty, unit };
};
const fromBase = (qty, unit) => {
  if(unit === 'tsp'){
    if(qty >= 12) return { qty: qty / 48, unit:'cup' };   // ¼ cup and up reads better as cups
    if(qty >= 3)  return { qty: qty / 3,  unit:'tbsp' };
    return { qty, unit:'tsp' };
  }
  if(unit === 'oz') return qty >= 16 ? { qty: qty / 16, unit:'lb' } : { qty, unit:'oz' };
  // you cannot buy ⅞ of an avocado — round discrete items up
  if(COUNT_UNITS.includes(unit)) return { qty: Math.ceil(qty - 0.02), unit };
  return { qty, unit };
};
const plural = (n, unit) => {
  if(!unit || unit === 'whole') return '';          // "6 Eggs", not "6 wholes Eggs"
  if(n <= 1 || NO_PLURAL.includes(unit)) return unit;
  return IRREGULAR[unit] || unit + 's';
};
const qtyLabel = (n, unit) => `${fmtQty(n)} ${plural(n, unit)}`.trim();
const escapeHtml = s => String(s).replace(/[&<>"']/g, c =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function animateNumber(el, to, dur=1000, suffix=''){
  const from = 0, start = performance.now();
  const step = now => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(from + (to - from) * eased).toLocaleString() + suffix;
    if(t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function toast(msg, icon='✓'){
  const stack = $('#toastStack');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span class="t-icon">${icon}</span><span>${escapeHtml(msg)}</span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 300);
  }, 2200);
}

/* ═══════════════════════ THEME ═══════════════════════ */
const THEME_KEY = 'mealprep.theme';

function currentTheme(){
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}
function setTheme(theme){
  document.documentElement.dataset.theme = theme;
  try{ localStorage.setItem(THEME_KEY, theme); }catch(e){}
  const btn = $('#themeToggle');
  if(btn) btn.setAttribute('aria-label',
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

/* ═══════════════════════ VIEW SWITCHING ═══════════════════════ */
function setView(view){
  state.view = view; save();
  $$('.view').forEach(v => v.classList.toggle('is-active', v.id === `view-${view}`));
  $$('.viewnav-btn').forEach(b => {
    const on = b.dataset.view === view;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-selected', on);
  });
  moveViewGlider();
  window.scrollTo({ top:0, behavior:'smooth' });
  if(view === 'planner')  renderPlanner();
  if(view === 'shopping') renderShopping();
}
function moveViewGlider(){
  const active = $('.viewnav-btn.is-active'), glider = $('#viewGlider');
  if(!active || !glider) return;
  glider.style.width = active.offsetWidth + 'px';
  glider.style.transform = `translateX(${active.offsetLeft - 5}px)`;
}
function moveDietGlider(){
  const active = $('.diet-tab.is-active'), glider = $('#dietGlider');
  if(!active || !glider) return;
  glider.style.width = active.offsetWidth + 'px';
  glider.style.transform = `translateX(${active.offsetLeft - 8}px)`;
}

/* ═══════════════════════ COOKBOOK ═══════════════════════ */
function filteredRecipes(){
  const allowed = DIET_FILTER[state.diet];
  const q = state.search.trim().toLowerCase();
  let list = RECIPES.filter(r => allowed.includes(r.diet));
  if(state.meal !== 'all') list = list.filter(r => r.meal === state.meal);
  if(q){
    list = list.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.blurb.toLowerCase().includes(q) ||
      r.tags.some(t => t.toLowerCase().includes(q)) ||
      r.ingredients.some(i => i.item.toLowerCase().includes(q))
    );
  }
  const sorters = {
    'cal-asc':  (a,b) => a.nutrition.calories - b.nutrition.calories,
    'cal-desc': (a,b) => b.nutrition.calories - a.nutrition.calories,
    'protein':  (a,b) => b.nutrition.protein  - a.nutrition.protein,
    'time':     (a,b) => a.time - b.time,
    'time-desc':(a,b) => b.time - a.time,
    'diff-asc': (a,b) => (DIFF_LEVEL[a.difficulty]||1) - (DIFF_LEVEL[b.difficulty]||1) || a.time - b.time,
    'diff-desc':(a,b) => (DIFF_LEVEL[b.difficulty]||1) - (DIFF_LEVEL[a.difficulty]||1) || b.time - a.time,
    'name':     (a,b) => a.name.localeCompare(b.name)
  };
  if(sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
  return list;
}

function macroPercents(n){
  const pc = n.protein * 4, cc = n.carbs * 4, fc = n.fat * 9;
  const total = pc + cc + fc || 1;
  return { p: pc/total*100, c: cc/total*100, f: fc/total*100 };
}

/* difficulty as a 3-step meter, so it reads as a score not just a word */
const DIFF_LEVEL = { Easy:1, Medium:2, Hard:3 };
function diffMeter(difficulty, withLabel=true){
  const lvl = DIFF_LEVEL[difficulty] || 1;
  const bars = [1,2,3].map(i => `<i class="${i <= lvl ? 'on' : ''}"></i>`).join('');
  return `<span class="diff" data-lvl="${lvl}" title="${difficulty} to make">
    <span class="diff-bars">${bars}</span>${withLabel ? `<b>${difficulty}</b>` : ''}</span>`;
}
function photoTag(r, sizes){
  const p = typeof PHOTOS !== 'undefined' ? PHOTOS[r.id] : null;
  if(!p) return `<span class="photo-fallback">${r.emoji}</span>`;
  return `<img src="${p.file}" alt="${escapeHtml(r.name)}" loading="lazy" decoding="async"
            sizes="${sizes}" onerror="this.closest('.photo')?.classList.add('no-photo')">`;
}

function recipeCard(r){
  const pct = macroPercents(r.nutrition);
  const calPct = Math.min(r.nutrition.calories / 800, 1); // ring scale: 800 kcal = full
  const stroke = r.diet === 'vegan' ? 'var(--leaf)' : r.diet === 'pescatarian' ? 'var(--sea)' : 'var(--rust)';
  return `
  <article class="card" data-id="${r.id}" data-diet="${r.diet}" tabindex="0">
    <div class="photo card-photo">
      ${photoTag(r, '(max-width:700px) 100vw, 380px')}
      <span class="photo-scrim"></span>
      <span class="diet-pill ${r.diet}">${dietPillLabel(r.diet)}</span>
      <button class="card-add" data-add="${r.id}" title="Add to week plan" aria-label="Add ${escapeHtml(r.name)} to week plan">+</button>
      <div class="card-quick">
        <span class="qs"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${r.time} min</span>
        ${diffMeter(r.difficulty)}
      </div>
    </div>
    <h4 class="card-title">${escapeHtml(r.name)}</h4>
    <p class="card-blurb">${escapeHtml(r.blurb)}</p>
    <div class="card-meta">
      <span>${MEAL_INFO[r.meal].label}</span>
      <span>${r.servings} serving${r.servings > 1 ? 's' : ''}</span>
    </div>
    <div class="card-nutri">
      <div class="mini-ring">
        <svg viewBox="0 0 60 60">
          <circle class="mr-track" cx="30" cy="30" r="25"/>
          <circle class="mr-fill" cx="30" cy="30" r="25" stroke="${stroke}" data-target="${157 - 157 * calPct}"/>
        </svg>
        <div class="mini-ring-text"><b>${r.nutrition.calories}</b><small>KCAL</small></div>
      </div>
      <div class="macro-bars">
        <div class="mbar"><i>P</i><div class="mbar-track"><span class="mbar-fill f-p" data-w="${pct.p.toFixed(1)}"></span></div><b>${r.nutrition.protein}g</b></div>
        <div class="mbar"><i>C</i><div class="mbar-track"><span class="mbar-fill f-c" data-w="${pct.c.toFixed(1)}"></span></div><b>${r.nutrition.carbs}g</b></div>
        <div class="mbar"><i>F</i><div class="mbar-track"><span class="mbar-fill f-f" data-w="${pct.f.toFixed(1)}"></span></div><b>${r.nutrition.fat}g</b></div>
      </div>
    </div>
  </article>`;
}

let cardObserver = null;
function renderCookbook(){
  const list = filteredRecipes();
  const host = $('#recipeSections');
  const empty = $('#emptyState');

  // diet tab counts
  Object.entries(DIET_FILTER).forEach(([key, allowed]) => {
    const n = RECIPES.filter(r => allowed.includes(r.diet)).length;
    const el = $(`#cnt-${key}`);
    if(el) el.textContent = `${n} recipes`;
  });

  if(!list.length){
    host.innerHTML = '';
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  const groups = state.meal === 'all' ? MEALS : [state.meal];
  host.innerHTML = groups.map(meal => {
    const items = list.filter(r => r.meal === meal);
    if(!items.length) return '';
    return `
    <section class="meal-section">
      <div class="meal-head">
        <h3>${MEAL_INFO[meal].label}</h3>
        <span class="meal-rule"></span>
        <span class="meal-count">${items.length} recipes</span>
      </div>
      <div class="grid">${items.map(recipeCard).join('')}</div>
    </section>`;
  }).join('');

  // staggered reveal + chart animation
  if(cardObserver) cardObserver.disconnect();
  cardObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if(!entry.isIntersecting) return;
      const card = entry.target;
      setTimeout(() => {
        card.classList.add('in');
        const ring = $('.mr-fill', card);
        if(ring) ring.style.strokeDashoffset = ring.dataset.target;
        $$('.mbar-fill', card).forEach(f => { f.style.width = f.dataset.w + '%'; });
      }, i * 45);
      cardObserver.unobserve(card);
    });
  }, { threshold:.12, rootMargin:'0px 0px -40px 0px' });
  $$('.card', host).forEach(c => cardObserver.observe(c));
}

/* ═══════════════════════ RECIPE MODAL ═══════════════════════ */
let modalServings = 1;
let modalRecipe = null;

function openRecipe(id){
  const r = byId(id);
  if(!r) return;
  modalRecipe = r;
  modalServings = r.servings;
  $('#modalScroll').innerHTML = recipeModalHtml(r);
  $('#modalScroll').scrollTop = 0;
  const bd = $('#modalBackdrop');
  bd.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => animateModalCharts(r));
}
function closeModal(){
  const bd = $('#modalBackdrop');
  if(bd.hidden) return;
  bd.classList.add('closing');
  setTimeout(() => {
    bd.hidden = true;
    bd.classList.remove('closing');
    $('#modalScroll').innerHTML = '';
    modalRecipe = null;
    document.body.style.overflow = '';
  }, 250);
}

function recipeModalHtml(r){
  const n = r.nutrition;
  const kcalFromMacros = n.protein*4 + n.carbs*4 + n.fat*9;
  const pct = macroPercents(n);
  const macroRows = [
    { key:'protein', label:'Protein', color:'var(--protein)', grams:n.protein, pct:pct.p, kcal:n.protein*4, cls:'f-p' },
    { key:'carbs',   label:'Carbs',   color:'var(--carbs)',   grams:n.carbs,   pct:pct.c, kcal:n.carbs*4,   cls:'f-c' },
    { key:'fat',     label:'Fat',     color:'var(--fat)',     grams:n.fat,     pct:pct.f, kcal:n.fat*9,     cls:'f-f' }
  ];

  const photo = typeof PHOTOS !== 'undefined' ? PHOTOS[r.id] : null;

  return `
  <div class="photo m-photo">
    ${photoTag(r, '880px')}
    <span class="photo-scrim strong"></span>
    <span class="m-emoji">${r.emoji}</span>
    <h3 class="m-title" id="mTitle">${escapeHtml(r.name)}</h3>
  </div>

  <div class="m-hero" data-diet="${r.diet}">
    <p class="m-blurb">${escapeHtml(r.blurb)}</p>

    <div class="m-keyfacts">
      <div class="kf">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
        <span class="kf-val">${r.time}<small>min</small></span>
        <span class="kf-label">Time to make</span>
      </div>
      <div class="kf">
        ${diffMeter(r.difficulty, false)}
        <span class="kf-val">${r.difficulty}</span>
        <span class="kf-label">Difficulty</span>
      </div>
      <div class="kf">
        <svg viewBox="0 0 24 24"><path d="M4 8h16M6 8v9a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V8"/><path d="M9 8V5M15 8V5"/></svg>
        <span class="kf-val">${r.servings}</span>
        <span class="kf-label">Serving${r.servings > 1 ? 's' : ''}</span>
      </div>
      <div class="kf">
        <svg viewBox="0 0 24 24"><path d="M12 3v18M5 8l7-5 7 5"/></svg>
        <span class="kf-val">${r.steps.length}</span>
        <span class="kf-label">Steps</span>
      </div>
    </div>

    <div class="m-meta">
      <span class="diet-pill ${r.diet}">${dietPillLabel(r.diet)}</span>
      <span>${MEAL_INFO[r.meal].label}</span>
      ${r.tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')}
    </div>
    <div class="m-actions">
      <button class="btn btn-primary" data-modal-add>＋ Add to week plan</button>
    </div>
    ${photo ? `<p class="m-credit">Photo: <a href="${photo.source}" target="_blank" rel="noopener noreferrer">${escapeHtml(photo.title)}</a>
      by ${escapeHtml(photo.author)} · ${escapeHtml(photo.license)} via Wikimedia Commons</p>` : ''}
  </div>

  <div class="m-body">

    <div class="m-nutri">
      <div class="m-donut">
        <svg viewBox="0 0 120 120">
          <circle class="d-track" cx="60" cy="60" r="50"/>
          <circle class="d-seg" id="mSegP" cx="60" cy="60" r="50" stroke="var(--protein)"/>
          <circle class="d-seg" id="mSegC" cx="60" cy="60" r="50" stroke="var(--carbs)"/>
          <circle class="d-seg" id="mSegF" cx="60" cy="60" r="50" stroke="var(--fat)"/>
        </svg>
        <div class="m-donut-center">
          <b id="mCalNum">0</b>
          <small>kcal / serving</small>
        </div>
      </div>
      <div class="m-macros">
        ${macroRows.map(m => `
          <div class="m-macro">
            <div class="m-macro-top"><i class="dot dot-${m.key[0]}"></i>${m.label}</div>
            <div class="m-macro-val">${m.grams}g</div>
            <div class="m-macro-track"><span class="m-macro-fill ${m.cls}" data-w="${m.pct.toFixed(1)}"></span></div>
            <div class="m-macro-sub">${m.pct.toFixed(0)}% of calories · ${Math.round(m.kcal)} kcal</div>
          </div>`).join('')}
        <div class="m-macro-sub" style="opacity:.7">Macros account for ${Math.round(kcalFromMacros)} kcal.</div>
      </div>
    </div>

    <div class="m-block m-micros">
      <h4>Micronutrients <span class="n">per serving</span></h4>
      <div class="m-micro-grid">
        ${Object.entries(DV).map(([key, meta]) => {
          const val = r.micros[key] ?? 0;
          const dvPct = meta.dv ? (val / meta.dv * 100) : 0;
          return `
          <div class="m-micro">
            <div class="m-micro-top">
              <span class="m-micro-name">${meta.label}</span>
              <span class="m-micro-val">${val}${meta.unit}</span>
            </div>
            <div class="m-micro-track"><span class="m-micro-fill" data-w="${Math.min(dvPct,100).toFixed(1)}"></span></div>
            <div class="m-micro-dv">${Math.round(dvPct)}% of daily value</div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <div class="m-block">
      <h4>Ingredients
        <span class="serve-ctl">
          <button data-serv="-1" aria-label="Fewer servings">−</button>
          <b id="servCount">${r.servings}</b>
          <button data-serv="1" aria-label="More servings">＋</button>
          servings
        </span>
      </h4>
      <ul class="ing-list" id="mIngList">${ingredientRows(r, r.servings)}</ul>
    </div>

    <div class="m-block">
      <h4>Method <span class="n">${r.steps.length} steps</span></h4>
      <ol class="step-list">${r.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol>
    </div>

  </div>`;
}

function ingredientRows(r, servings){
  const mult = servings / r.servings;
  return r.ingredients.map(i => {
    const q = i.qty * mult;
    return `<li><span class="q">${qtyLabel(q, i.unit)}</span><span>${escapeHtml(i.item)}</span></li>`;
  }).join('');
}
function updateModalIngredients(r){
  const list = $('#mIngList');
  if(list) list.innerHTML = ingredientRows(r, modalServings);
}

function animateModalCharts(r){
  const C = 2 * Math.PI * 50;                 // circumference for r=50
  const pct = macroPercents(r.nutrition);
  const segs = [['#mSegP', pct.p], ['#mSegC', pct.c], ['#mSegF', pct.f]];
  let offset = 0;
  segs.forEach(([sel, p]) => {
    const el = $(sel);
    if(!el) return;
    const len = C * p / 100;
    el.style.strokeDashoffset = -offset;
    requestAnimationFrame(() => { el.style.strokeDasharray = `${len} ${C - len}`; });
    offset += len;
  });
  animateNumber($('#mCalNum'), r.nutrition.calories, 1100);
  requestAnimationFrame(() => {
    $$('.m-macro-fill').forEach(f => f.style.width = f.dataset.w + '%');
    $$('.m-micro-fill').forEach(f => f.style.width = f.dataset.w + '%');
  });
}

/* ═══════════════════════ PICKER ═══════════════════════ */
let pickerTarget = null;   // { day, meal } | null
let pickerPreselect = null;

function openPicker(day, meal, preselectId=null){
  pickerTarget = (day && meal) ? { day, meal } : null;
  pickerPreselect = preselectId;
  const bd = $('#pickerBackdrop');
  if(preselectId){
    const r = byId(preselectId);
    $('#pickTitle').textContent = `Where does this go?`;
    $('#pickSub').textContent = `Pick a slot for ${r.name}.`;
  }else{
    $('#pickTitle').textContent = `Add a ${MEAL_INFO[meal].short.toLowerCase()}`;
    $('#pickSub').textContent = `${day} · choose a recipe for this slot.`;
  }
  $('#pickerSearch').value = '';
  $('.search-inline').style.display = preselectId ? 'none' : '';
  renderPickerList('');
  bd.hidden = false;
  document.body.style.overflow = 'hidden';
  if(!preselectId) setTimeout(() => $('#pickerSearch').focus(), 120);
}
function closePicker(){
  const bd = $('#pickerBackdrop');
  if(bd.hidden) return;
  bd.classList.add('closing');
  setTimeout(() => { bd.hidden = true; bd.classList.remove('closing'); document.body.style.overflow=''; }, 250);
}

function renderPickerList(q){
  const host = $('#pickerList');

  /* mode A: a recipe is chosen, pick the destination slot */
  if(pickerPreselect){
    host.innerHTML = DAYS.map(day => {
      const meal = byId(pickerPreselect).meal;
      const key = `${day}|${meal}`;
      const cur = state.plan[key];
      return `
      <button class="pick-item" data-slot="${day}|${meal}">
        <span class="pick-emoji">${MEAL_INFO[meal].emoji}</span>
        <span class="pick-body">
          <span class="pick-name">${day}</span>
          <span class="pick-meta"><span>${MEAL_INFO[meal].short}</span>${cur ? `<span>currently: ${escapeHtml(byId(cur.id).name)}</span>` : '<span>empty</span>'}</span>
        </span>
        <span class="pick-cal">${cur ? '↺' : '＋'}<small>${cur ? 'replace' : 'add'}</small></span>
      </button>`;
    }).join('');
    return;
  }

  /* mode B: a slot is chosen, pick the recipe */
  const allowed = DIET_FILTER[state.diet];
  const query = q.trim().toLowerCase();
  let list = RECIPES.filter(r => r.meal === pickerTarget.meal && allowed.includes(r.diet));
  if(query) list = list.filter(r =>
    r.name.toLowerCase().includes(query) ||
    r.tags.some(t => t.toLowerCase().includes(query)) ||
    r.ingredients.some(i => i.item.toLowerCase().includes(query))
  );

  if(!list.length){
    host.innerHTML = `<p class="pick-empty">No ${MEAL_INFO[pickerTarget.meal].short.toLowerCase()} recipes match “${escapeHtml(q)}”.</p>`;
    return;
  }
  host.innerHTML = list.map(r => `
    <button class="pick-item" data-pick="${r.id}">
      <span class="photo pick-thumb">${photoTag(r, '64px')}</span>
      <span class="pick-body">
        <span class="pick-name">${escapeHtml(r.name)}</span>
        <span class="pick-meta">
          <span class="diet-pill ${r.diet}" style="padding:2px 7px">${r.diet === 'omnivore' ? 'Omni' : r.diet === 'vegetarian' ? 'Veg' : DIET_LABEL[r.diet]}</span>
          <span>⏱ ${r.time}m</span>${diffMeter(r.difficulty)}<span>P ${r.nutrition.protein}g</span>
        </span>
      </span>
      <span class="pick-cal">${r.nutrition.calories}<small>KCAL</small></span>
    </button>`).join('');
}

function assignSlot(day, meal, recipeId){
  state.plan[`${day}|${meal}`] = { id: recipeId, portions: 1 };
  save();
  updateBadges();
  if(state.view === 'planner') renderPlanner();
  toast(`${byId(recipeId).name} → ${day}`, MEAL_INFO[meal].emoji);
}

/* ═══════════════════════ PLANNER ═══════════════════════ */
function planEntries(){
  return Object.entries(state.plan)
    .map(([key, v]) => {
      const r = byId(v.id);
      if(!r) return null;
      const [day, meal] = key.split('|');
      return { key, day, meal, recipe:r, portions:v.portions || 1 };
    })
    .filter(Boolean);
}

function weekTotals(){
  const t = { calories:0, protein:0, carbs:0, fat:0, count:0 };
  const micros = {};
  Object.keys(DV).forEach(k => micros[k] = 0);
  planEntries().forEach(({ recipe, portions }) => {
    t.calories += recipe.nutrition.calories * portions;
    t.protein  += recipe.nutrition.protein  * portions;
    t.carbs    += recipe.nutrition.carbs    * portions;
    t.fat      += recipe.nutrition.fat      * portions;
    t.count++;
    Object.keys(DV).forEach(k => micros[k] += (recipe.micros[k] || 0) * portions);
  });
  return { ...t, micros };
}

function renderPlanner(){
  const todayIdx = (new Date().getDay() + 6) % 7;   // Monday = 0
  const grid = $('#weekGrid');

  grid.innerHTML = DAYS.map((day, di) => {
    const d = { cal:0, protein:0, carbs:0, fat:0 };
    MEALS.forEach(meal => {
      const e = state.plan[`${day}|${meal}`];
      const r = e && byId(e.id);
      if(!r) return;
      const n = r.nutrition, p = e.portions || 1;
      d.cal += n.calories * p; d.protein += n.protein * p;
      d.carbs += n.carbs * p;  d.fat += n.fat * p;
    });

    return `
    <div class="day-col ${di === todayIdx ? 'is-today' : ''}">
      <div class="day-head">
        <div class="day-name">${day.slice(0,3)}</div>
        <div class="day-kcal">${d.cal ? d.cal.toLocaleString() + ' kcal' : '—'}</div>
        ${d.cal ? `<div class="day-macros">P ${Math.round(d.protein)} · C ${Math.round(d.carbs)} · F ${Math.round(d.fat)}</div>` : ''}
      </div>
      ${MEALS.map(meal => {
        const e = state.plan[`${day}|${meal}`];
        const r = e && byId(e.id);
        if(!r) return `
          <div class="slot" data-day="${day}" data-meal="${meal}">
            <span class="slot-plus">＋</span>
            <span class="slot-label">${MEAL_INFO[meal].short}</span>
          </div>`;
        const cal = r.nutrition.calories * (e.portions || 1);
        return `
          <div class="slot filled" data-day="${day}" data-meal="${meal}" data-id="${r.id}" draggable="true" title="${escapeHtml(r.name)}">
            <span class="slot-bar ${r.diet}"></span>
            <button class="slot-x" data-remove="${day}|${meal}" aria-label="Remove">×</button>
            <span class="photo slot-thumb">${photoTag(r, '120px')}</span>
            <span class="slot-info">
              <span class="slot-meal">${MEAL_INFO[meal].short}</span>
              <span class="slot-name">${escapeHtml(r.name)}</span>
              <span class="slot-cal">${cal} kcal
                <button class="slot-portions" data-portions="${day}|${meal}"
                        title="Portions to cook — click to change">×${e.portions || 1}</button>
              </span>
            </span>
          </div>`;
      }).join('')}
    </div>`;
  }).join('');

  renderDashboard();
  renderTotals();
  updateBadges();
}

let lastAvgCal = null;
function renderDashboard(){
  const t = weekTotals();
  const days = 7;
  const avgCal = t.count ? Math.round(t.calories / days) : 0;
  const goal = state.calGoal || 2000;

  // calorie ring
  const ring = $('#calRing');
  const C = 2 * Math.PI * 82;
  const frac = Math.min(avgCal / goal, 1);
  ring.style.strokeDasharray = C;
  requestAnimationFrame(() => { ring.style.strokeDashoffset = C - C * frac; });
  // only re-run the count-up when the number itself changed (not on goal edits)
  if(avgCal !== lastAvgCal){
    animateNumber($('#calAvg'), avgCal, 900);
    lastAvgCal = avgCal;
  }
  $('#calGoalNote').textContent = t.count
    ? `${Math.round(avgCal / goal * 100)}% of ${goal.toLocaleString()} goal`
    : `set a ${goal.toLocaleString()} kcal goal`;

  // macro donut
  const pct = macroPercents({ protein:t.protein, carbs:t.carbs, fat:t.fat });
  const DC = 2 * Math.PI * 44;
  let off = 0;
  [['#segProtein', pct.p], ['#segCarbs', pct.c], ['#segFat', pct.f]].forEach(([sel, p]) => {
    const el = $(sel);
    const len = t.count ? DC * p / 100 : 0;
    el.style.strokeDashoffset = -off;
    requestAnimationFrame(() => { el.style.strokeDasharray = `${len} ${DC - len}`; });
    off += len;
  });
  $('#donutMeals').textContent = t.count;
  $('#wkProtein').textContent = Math.round(t.protein / days) + 'g';
  $('#wkCarbs').textContent   = Math.round(t.carbs   / days) + 'g';
  $('#wkFat').textContent     = Math.round(t.fat     / days) + 'g';
  $('#wkProteinPct').textContent = t.count ? Math.round(pct.p) + '%' : '0%';
  $('#wkCarbsPct').textContent   = t.count ? Math.round(pct.c) + '%' : '0%';
  $('#wkFatPct').textContent     = t.count ? Math.round(pct.f) + '%' : '0%';

  // micros (daily average vs DV)
  $('#weekMicros').innerHTML = Object.entries(DV)
    .filter(([k]) => k !== 'sugar')
    .map(([key, meta]) => {
      const daily = t.micros[key] / days;
      const dvPct = meta.dv ? daily / meta.dv * 100 : 0;
      const over = key === 'sodium' && dvPct > 100;
      return `
      <div class="micro-row">
        <span class="mname">${meta.label}</span>
        <span class="micro-track"><span class="micro-fill ${over ? 'over' : ''}" data-w="${Math.min(dvPct,100).toFixed(1)}"></span></span>
        <span class="mval">${Math.round(daily)}${meta.unit} · ${Math.round(dvPct)}%</span>
      </div>`;
    }).join('');
  requestAnimationFrame(() => {
    $$('#weekMicros .micro-fill').forEach(f => f.style.width = f.dataset.w + '%');
  });
}

/* ═══════════════════════ TOTALS PANEL ═══════════════════════ */
const BASIS_LABEL = { week:'whole week', day:'per day', meal:'per meal' };

function renderTotals(){
  const t = weekTotals();
  const body = $('#totalsBody');
  const note = $('#totalsNote');
  if(!body) return;

  if(!t.count){
    body.innerHTML = `<tr><td colspan="4" class="totals-empty">Nothing planned yet — add meals to your week and the totals appear here.</td></tr>`;
    note.textContent = '';
    return;
  }

  const basis = state.totalsBasis || 'week';
  const div = basis === 'week' ? 1 : basis === 'day' ? 7 : t.count;
  const kcal = t.calories / div;
  const pct  = macroPercents({ protein:t.protein, carbs:t.carbs, fat:t.fat });

  const macros = [
    { key:'protein', label:'Protein', g:t.protein/div, kcal:t.protein/div*4, share:pct.p, color:'var(--protein)' },
    { key:'carbs',   label:'Carbs',   g:t.carbs/div,   kcal:t.carbs/div*4,   share:pct.c, color:'var(--carbs)' },
    { key:'fat',     label:'Fat',     g:t.fat/div,     kcal:t.fat/div*9,     share:pct.f, color:'var(--fat)' }
  ];

  // %DV is only meaningful against a single day, so it always uses the week ÷ 7
  const dailyDiv = 7;

  const rows = [];
  rows.push(`
    <tr class="tr-macro">
      <td class="tt-name"><span class="tt-swatch" style="background:var(--rust)"></span>Energy</td>
      <td class="tt-amt">${Math.round(kcal).toLocaleString()}<small>kcal</small></td>
      <td class="tt-share">—</td>
      <td class="tt-dv">${basis === 'day' ? Math.round(kcal / (state.calGoal || 2000) * 100) + '% of goal' : '—'}</td>
    </tr>`);

  macros.forEach(m => rows.push(`
    <tr class="tr-macro">
      <td class="tt-name"><span class="tt-swatch" style="background:${m.color}"></span>${m.label}</td>
      <td class="tt-amt">${Math.round(m.g).toLocaleString()}<small>g</small></td>
      <td class="tt-share">
        <span class="tt-bar"><span data-w="${m.share.toFixed(1)}" style="background:${m.color}"></span></span>${Math.round(m.share)}%
        <span class="tt-kcal">${Math.round(m.kcal).toLocaleString()} kcal</span>
      </td>
      <td class="tt-dv">—</td>
    </tr>`));

  rows.push('<tr class="totals-sep"><td colspan="4"></td></tr>');

  Object.entries(DV).forEach(([key, meta]) => {
    const amount = t.micros[key] / div;
    const dvPct  = meta.dv ? (t.micros[key] / dailyDiv) / meta.dv * 100 : 0;
    const over   = key === 'sodium' && dvPct > 100;
    rows.push(`
      <tr>
        <td class="tt-name">${meta.label}</td>
        <td class="tt-amt">${Math.round(amount).toLocaleString()}<small>${meta.unit}</small></td>
        <td class="tt-share">—</td>
        <td class="tt-dv ${over ? 'tt-over' : ''}">${meta.dv ? Math.round(dvPct) + '%' : '—'}</td>
      </tr>`);
  });

  body.innerHTML = rows.join('');
  requestAnimationFrame(() => {
    $$('#totalsBody .tt-bar span').forEach(s => { s.style.width = s.dataset.w + '%'; });
  });

  note.textContent = basis === 'week'
    ? `Totals for all ${t.count} planned meals. Daily-value percentages are still shown per day (week total ÷ 7).`
    : basis === 'day'
      ? `Week total divided across 7 days, whether or not every slot is filled.`
      : `Average across your ${t.count} planned meal${t.count > 1 ? 's' : ''}. Daily-value percentages remain per day.`;
}

function updateBadges(){
  const n = Object.keys(state.plan).length;
  const pb = $('#planBadge');
  pb.textContent = n;
  pb.classList.toggle('show', n > 0);

  const items = buildShoppingList();
  const total = items.reduce((s, a) => s + a.items.length, 0);
  const sb = $('#shopBadge');
  sb.textContent = total;
  sb.classList.toggle('show', total > 0);
}

function autoFillWeek(){
  const allowed = DIET_FILTER[state.diet];
  let added = 0;
  DAYS.forEach(day => {
    MEALS.forEach(meal => {
      const key = `${day}|${meal}`;
      if(state.plan[key]) return;
      const pool = RECIPES.filter(r => r.meal === meal && allowed.includes(r.diet));
      if(!pool.length) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      state.plan[key] = { id: pick.id, portions: 1 };
      added++;
    });
  });
  save(); renderPlanner();
  toast(added ? `Filled ${added} empty slot${added > 1 ? 's' : ''}` : 'Week is already full', '✨');
}

/* ═══════════════════════ SHOPPING LIST ═══════════════════════ */
function buildShoppingList(){
  const map = new Map();
  planEntries().forEach(({ recipe, portions }) => {
    const mult = portions / recipe.servings;
    recipe.ingredients.forEach(ing => {
      const base = toBase(ing.qty * mult, ing.unit);
      const key = `${ing.item.toLowerCase()}|${base.unit}`;
      if(!map.has(key)){
        map.set(key, { item:ing.item, unit:base.unit, aisle:ing.aisle, qty:0, recipes:new Set() });
      }
      const entry = map.get(key);
      entry.qty += base.qty;
      entry.recipes.add(recipe.name);
    });
  });

  const byAisle = new Map();
  [...map.entries()].forEach(([key, v]) => {
    const shown = fromBase(v.qty, v.unit);
    if(!byAisle.has(v.aisle)) byAisle.set(v.aisle, []);
    byAisle.get(v.aisle).push({ ...v, ...shown, key, recipes:[...v.recipes] });
  });

  return AISLE_ORDER
    .filter(a => byAisle.has(a))
    .map(a => ({
      aisle: a,
      items: byAisle.get(a).sort((x, y) => x.item.localeCompare(y.item))
    }));
}

function renderShopping(){
  const groups = buildShoppingList();
  const host = $('#shoppingContent');
  const total = groups.reduce((s, g) => s + g.items.length, 0);

  if(!total){
    host.innerHTML = `
      <div class="empty">
        <div class="empty-emoji">🧺</div>
        <h3>Your list is empty</h3>
        <p>Add some meals to your week and the shopping list builds itself.</p>
        <button class="btn btn-primary" onclick="setView('planner')">Go to Week Plan →</button>
      </div>`;
    $('#shopSub').textContent = 'Nothing planned yet.';
    updateShopProgress(0, 0);
    return;
  }

  const mealCount = planEntries().length;
  $('#shopSub').textContent = `${total} items across ${groups.length} aisles, from ${mealCount} planned meal${mealCount > 1 ? 's' : ''}.`;

  host.innerHTML = `<div class="aisle-grid">${groups.map((g, gi) => `
    <section class="aisle" style="animation-delay:${gi * 60}ms">
      <div class="aisle-head">
        <span class="aisle-emoji">${AISLE_EMOJI[g.aisle] || '🛒'}</span>
        <h4>${g.aisle}</h4>
        <span class="aisle-n">${g.items.length}</span>
      </div>
      ${g.items.map(it => `
        <div class="ing-row ${state.checked[it.key] ? 'done' : ''}" data-key="${escapeHtml(it.key)}">
          <span class="ing-check"><svg viewBox="0 0 24 24"><path d="m4 12 5 5L20 6"/></svg></span>
          <span class="ing-name">${escapeHtml(it.item)}
            <span class="ing-from">· ${it.recipes.length} recipe${it.recipes.length > 1 ? 's' : ''}</span>
          </span>
          <span class="ing-qty">${qtyLabel(it.qty, it.unit)}</span>
        </div>`).join('')}
    </section>`).join('')}</div>`;

  const done = groups.flatMap(g => g.items).filter(it => state.checked[it.key]).length;
  updateShopProgress(done, total);
}

function updateShopProgress(done, total){
  const pct = total ? done / total * 100 : 0;
  $('#shopBar').style.width = pct + '%';
  $('#shopProgressText').textContent = `${done} of ${total} collected`;
}

function shoppingListText(){
  const groups = buildShoppingList();
  if(!groups.length) return 'Shopping list is empty.';
  let out = 'SHOPPING LIST\n=============\n\n';
  groups.forEach(g => {
    out += `${g.aisle.toUpperCase()}\n`;
    g.items.forEach(it => {
      out += `  [${state.checked[it.key] ? 'x' : ' '}] ${qtyLabel(it.qty, it.unit)} — ${it.item}\n`;
    });
    out += '\n';
  });
  return out;
}

/* ═══════════════════════ EVENTS ═══════════════════════ */
function init(){
  // ── theme (the inline script in <head> already applied it before first paint)
  setTheme(currentTheme());
  $('#themeToggle').addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    toast(next === 'dark' ? 'Dark mode' : 'Light mode', next === 'dark' ? '☾' : '☀');
  });

  // ── top nav
  $$('.viewnav-btn').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));

  // ── diet tabs
  $$('.diet-tab').forEach(tab => tab.addEventListener('click', () => {
    state.diet = tab.dataset.diet;
    $$('.diet-tab').forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on);
    });
    $('.diet-tabs').dataset.active = state.diet;
    moveDietGlider(); save(); renderCookbook();
  }));

  // ── meal chips
  $('#mealChips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if(!chip) return;
    state.meal = chip.dataset.meal;
    $$('#mealChips .chip').forEach(c => c.classList.toggle('is-active', c === chip));
    save(); renderCookbook();
  });

  // ── search
  const searchInput = $('#searchInput');
  let searchTimer;
  searchInput.addEventListener('input', () => {
    $('#searchClear').classList.toggle('show', !!searchInput.value);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.search = searchInput.value;
      save(); renderCookbook();
    }, 160);
  });
  $('#searchClear').addEventListener('click', () => {
    searchInput.value = ''; state.search = '';
    $('#searchClear').classList.remove('show');
    save(); renderCookbook();
  });

  // ── sort
  $('#sortSelect').addEventListener('change', e => {
    state.sort = e.target.value; save(); renderCookbook();
  });

  // ── reset
  $('#resetFilters').addEventListener('click', () => {
    state.search = ''; state.meal = 'all'; state.sort = 'default';
    searchInput.value = '';
    $('#sortSelect').value = 'default';
    $('#searchClear').classList.remove('show');
    $$('#mealChips .chip').forEach(c => c.classList.toggle('is-active', c.dataset.meal === 'all'));
    save(); renderCookbook();
  });

  // ── cards: open modal / quick add / pointer glow
  $('#recipeSections').addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add]');
    if(addBtn){ e.stopPropagation(); openPicker(null, null, addBtn.dataset.add); return; }
    const card = e.target.closest('.card');
    if(card) openRecipe(card.dataset.id);
  });
  $('#recipeSections').addEventListener('keydown', e => {
    const card = e.target.closest('.card');
    if(card && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); openRecipe(card.dataset.id); }
  });
  $('#recipeSections').addEventListener('pointermove', e => {
    const card = e.target.closest('.card');
    if(!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });

  // ── modal body (bound once; acts on whichever recipe is open)
  $('#modalScroll').addEventListener('click', e => {
    if(!modalRecipe) return;
    if(e.target.closest('[data-modal-add]')){
      const id = modalRecipe.id;
      closeModal();
      setTimeout(() => openPicker(null, null, id), 260);
      return;
    }
    const inc = e.target.closest('[data-serv]');
    if(inc){
      modalServings = Math.max(1, Math.min(12, modalServings + Number(inc.dataset.serv)));
      $('#servCount').textContent = modalServings;
      updateModalIngredients(modalRecipe);
    }
  });

  // ── modal close
  $('#modalClose').addEventListener('click', closeModal);
  $('#modalBackdrop').addEventListener('click', e => { if(e.target.id === 'modalBackdrop') closeModal(); });
  $('#pickerClose').addEventListener('click', closePicker);
  $('#pickerBackdrop').addEventListener('click', e => { if(e.target.id === 'pickerBackdrop') closePicker(); });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape'){ closeModal(); closePicker(); }
  });

  // ── picker
  $('#pickerSearch').addEventListener('input', e => renderPickerList(e.target.value));
  $('#pickerList').addEventListener('click', e => {
    const slotBtn = e.target.closest('[data-slot]');
    if(slotBtn){
      const [day, meal] = slotBtn.dataset.slot.split('|');
      assignSlot(day, meal, pickerPreselect);
      closePicker();
      return;
    }
    const pickBtn = e.target.closest('[data-pick]');
    if(pickBtn && pickerTarget){
      assignSlot(pickerTarget.day, pickerTarget.meal, pickBtn.dataset.pick);
      closePicker();
    }
  });

  // ── planner interactions
  const grid = $('#weekGrid');
  grid.addEventListener('click', e => {
    const pt = e.target.closest('[data-portions]');
    if(pt){
      e.stopPropagation();
      const entry = state.plan[pt.dataset.portions];
      if(entry){
        entry.portions = (entry.portions || 1) % 4 + 1;   // cycle 1 → 2 → 3 → 4 → 1
        save(); renderPlanner();
      }
      return;
    }
    const rm = e.target.closest('[data-remove]');
    if(rm){
      e.stopPropagation();
      const name = byId(state.plan[rm.dataset.remove]?.id)?.name;
      delete state.plan[rm.dataset.remove];
      save(); renderPlanner();
      if(name) toast(`Removed ${name}`, '🗑');
      return;
    }
    const slot = e.target.closest('.slot');
    if(!slot) return;
    if(slot.classList.contains('filled')) openRecipe(slot.dataset.id);
    else openPicker(slot.dataset.day, slot.dataset.meal);
  });

  // drag & drop between slots
  let dragKey = null;
  grid.addEventListener('dragstart', e => {
    const slot = e.target.closest('.slot.filled');
    if(!slot) return;
    dragKey = `${slot.dataset.day}|${slot.dataset.meal}`;
    slot.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', dragKey);
  });
  grid.addEventListener('dragend', e => {
    $$('.slot').forEach(s => s.classList.remove('dragging','drag-over'));
    dragKey = null;
  });
  grid.addEventListener('dragover', e => {
    const slot = e.target.closest('.slot');
    if(!slot || !dragKey) return;
    const srcMeal = dragKey.split('|')[1];
    if(slot.dataset.meal !== srcMeal) return;    // keep breakfast in breakfast rows
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    slot.classList.add('drag-over');
  });
  grid.addEventListener('dragleave', e => {
    const slot = e.target.closest('.slot');
    if(slot) slot.classList.remove('drag-over');
  });
  grid.addEventListener('drop', e => {
    const slot = e.target.closest('.slot');
    if(!slot || !dragKey) return;
    e.preventDefault();
    const destKey = `${slot.dataset.day}|${slot.dataset.meal}`;
    if(destKey === dragKey){ renderPlanner(); return; }
    const moving = state.plan[dragKey];
    const existing = state.plan[destKey];
    state.plan[destKey] = moving;
    if(existing) state.plan[dragKey] = existing;   // swap
    else delete state.plan[dragKey];
    dragKey = null;
    save(); renderPlanner();
    toast(existing ? 'Meals swapped' : 'Meal moved', '↔');
  });

  // ── planner buttons
  $('#autoFillBtn').addEventListener('click', autoFillWeek);
  $('#clearPlanBtn').addEventListener('click', () => {
    if(!Object.keys(state.plan).length){ toast('Week is already empty', 'ℹ️'); return; }
    if(!confirm('Clear every meal from your week plan?')) return;
    state.plan = {}; state.checked = {};
    save(); renderPlanner(); toast('Week cleared', '🧹');
  });
  $('#goShoppingBtn').addEventListener('click', () => setView('shopping'));
  $('#calGoal').addEventListener('input', e => {
    state.calGoal = Number(e.target.value) || 2000;
    save(); renderDashboard(); renderTotals();
  });

  // ── totals basis toggle
  $('#totalsToggle').addEventListener('click', e => {
    const btn = e.target.closest('.tt-btn');
    if(!btn) return;
    state.totalsBasis = btn.dataset.basis;
    $$('#totalsToggle .tt-btn').forEach(b => b.classList.toggle('is-active', b === btn));
    save(); renderTotals();
  });

  // ── shopping interactions
  $('#shoppingContent').addEventListener('click', e => {
    const row = e.target.closest('.ing-row');
    if(!row) return;
    const key = row.dataset.key;
    state.checked[key] = !state.checked[key];
    row.classList.toggle('done', state.checked[key]);
    save();
    const rows = $$('.ing-row', $('#shoppingContent'));
    updateShopProgress(rows.filter(r => r.classList.contains('done')).length, rows.length);
  });
  $('#uncheckAllBtn').addEventListener('click', () => {
    state.checked = {}; save(); renderShopping(); toast('List reset', '↺');
  });
  $('#copyListBtn').addEventListener('click', async () => {
    const text = shoppingListText();
    try{
      await navigator.clipboard.writeText(text);
      toast('Shopping list copied', '📋');
    }catch(err){
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); toast('Shopping list copied', '📋'); }
      catch(e2){ toast('Copy failed — select manually', '⚠️'); }
      ta.remove();
    }
  });
  $('#printListBtn').addEventListener('click', () => window.print());

  // ── restore UI from state
  $$('.diet-tab').forEach(t => {
    const on = t.dataset.diet === state.diet;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', on);
  });
  $('.diet-tabs').dataset.active = state.diet;
  $$('#mealChips .chip').forEach(c => c.classList.toggle('is-active', c.dataset.meal === state.meal));
  searchInput.value = state.search;
  $('#searchClear').classList.toggle('show', !!state.search);
  $('#sortSelect').value = state.sort;
  $('#calGoal').value = state.calGoal;
  $$('#totalsToggle .tt-btn').forEach(b => b.classList.toggle('is-active', b.dataset.basis === state.totalsBasis));

  // keep the headline honest as the book grows
  const total = RECIPES.length;
  $('#heroRecipeCount').dataset.count = total;
  $('#heroSlotCount').dataset.count = DAYS.length * MEALS.length;
  $('#heroEyebrow').textContent = `${total} recipes · 3 diets · full macros`;

  renderCookbook();
  setView(state.view);
  updateBadges();

  // hero counters
  const heroObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if(!en.isIntersecting) return;
      $$('.hstat-num', en.target).forEach((el, i) =>
        setTimeout(() => animateNumber(el, Number(el.dataset.count), 1200), i * 130));
      heroObs.unobserve(en.target);
    });
  }, { threshold:.4 });
  const hero = $('#heroStats');
  if(hero) heroObs.observe(hero);

  requestAnimationFrame(() => { moveViewGlider(); moveDietGlider(); });
  window.addEventListener('resize', () => { moveViewGlider(); moveDietGlider(); });
}

document.addEventListener('DOMContentLoaded', init);
