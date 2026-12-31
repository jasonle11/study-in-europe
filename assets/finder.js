// Cross-country programme search for finder.html. Reads data.js and site.js.
(function () {
  const SELECTS = { field: 'ALL', gmat: 'ALL', duration: 'ALL', budget: 'ALL', sort: 'deadline' };
  const CHECKS = ['open', 'saved'];

  const countries = new Set();

  // Lets "thuy dien" match "Thụy Điển".
  function normalize(text) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }

  const searchText = new Map(PROGRAMS.map(p => {
    const c = COUNTRY_DETAILS[p.country];
    return [p.id, normalize([p.name, p.univ, p.city, p.field, c.name, c.englishName, p.prereq, p.english].join(' '))];
  }));

  // Filters live in the URL so a search can be bookmarked or shared.
  function readUrl() {
    const params = new URLSearchParams(location.search);
    $('q').value = params.get('q') || '';
    Object.entries(SELECTS).forEach(([id, fallback]) => {
      const value = params.get(id);
      const valid = [...$(id).options].some(o => o.value === value);
      $(id).value = valid ? value : fallback;
    });
    CHECKS.forEach(id => { $(id).checked = params.get(id) === '1'; });
    countries.clear();
    (params.get('country') || '').split(',').filter(c => Object.hasOwn(COUNTRY_DETAILS, c)).forEach(c => countries.add(c));
  }

  function writeUrl() {
    const params = new URLSearchParams();
    if ($('q').value.trim()) params.set('q', $('q').value.trim());
    if (countries.size) params.set('country', [...countries].join(','));
    Object.entries(SELECTS).forEach(([id, fallback]) => { if ($(id).value !== fallback) params.set(id, $(id).value); });
    CHECKS.forEach(id => { if ($(id).checked) params.set(id, '1'); });
    const query = params.toString();
    history.replaceState(null, '', query ? `?${query}` : location.pathname);
    $('reset').hidden = !query;
    const extra = ['field', 'gmat', 'duration', 'budget'].filter(id => $(id).value !== 'ALL').length;
    $('more').textContent = extra ? `Bộ lọc khác (đang dùng ${extra})` : 'Bộ lọc khác';
  }

  function findPrograms() {
    const words = normalize($('q').value).split(/\s+/).filter(Boolean);
    const { field, gmat, duration, budget, sort } = Object.fromEntries(Object.keys(SELECTS).map(id => [id, $(id).value]));
    const list = PROGRAMS.filter(p =>
      words.every(w => searchText.get(p.id).includes(w)) &&
      (!countries.size || countries.has(p.country)) &&
      (field === 'ALL' || p.field === field) &&
      (gmat === 'ALL' || p.gmatStatus === gmat) &&
      (duration === 'ALL' || (duration === 'long') === (p.duration >= 2)) &&
      (budget === 'ALL' || p.tuition <= Number(budget)) &&
      (!$('open').checked || daysUntil(p.deadline) >= 0) &&
      (!$('saved').checked || savedIds.has(p.id)));

    const sorters = {
      deadline: byDeadline,
      tuition: (a, b) => a.tuition - b.tuition || byDeadline(a, b),
      univ: (a, b) => a.univ.localeCompare(b.univ) || a.name.localeCompare(b.name)
    };
    return list.sort(sorters[sort]);
  }

  function renderChips() {
    $('countryChips').innerHTML = COUNTRY_CODES.map(code => chip('data-country', code, COUNTRY_DETAILS[code].name, countries.has(code))).join('');
  }

  function render() {
    const list = findPrograms();
    $('count').textContent = `${list.length} chương trình`;
    $('savedCount').textContent = savedIds.size;
    $('results').innerHTML = list.length ? programList(list) : '<p class="empty">Không có chương trình phù hợp. Thử bỏ bớt một bộ lọc.</p>';
    writeUrl();
  }

  $('filters').addEventListener('input', render);

  $('countryChips').addEventListener('click', e => {
    const code = e.target.closest('[data-country]')?.dataset.country;
    if (!code) return;
    if (!countries.delete(code)) countries.add(code);
    renderChips();
    $('countryChips').querySelector(`[data-country="${code}"]`).focus();
    render();
  });

  $('onlyShown').addEventListener('input', render);

  document.addEventListener('savedchange', () => {
    if ($('saved').checked) { render(); $('saved').focus(); }
    else $('savedCount').textContent = savedIds.size;
  });

  $('reset').addEventListener('click', () => {
    history.replaceState(null, '', location.pathname);
    readUrl();
    renderChips();
    render();
    $('q').focus();
  });

  if (matchMedia('(min-width: 761px)').matches) $('moreBox').open = true;
  readUrl();
  renderChips();
  render();
})();
