// Cross-country programme search for finder.html. Reads PROGRAMS and COUNTRY_DETAILS from data.js.
(function () {
  const SAVED_KEY = 'sie_saved_programs';
  const SELECTS = { field: 'ALL', gmat: 'ALL', duration: 'ALL', budget: 'ALL', sort: 'deadline' };
  const CHECKS = ['open', 'saved'];
  const $ = id => document.getElementById(id);

  const countries = new Set();
  const saved = loadSaved();

  // Lets "thuy dien" match "Thụy Điển".
  function normalize(text) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }

  const searchText = new Map(PROGRAMS.map(p => {
    const c = COUNTRY_DETAILS[p.country];
    return [p.id, normalize([p.name, p.univ, p.city, p.field, c.name, c.englishName, p.prereq, p.english].join(' '))];
  }));

  function loadSaved() {
    try {
      const ids = JSON.parse(localStorage.getItem(SAVED_KEY));
      const known = new Set(PROGRAMS.map(p => p.id));
      return new Set(Array.isArray(ids) ? ids.filter(id => known.has(id)) : []);
    } catch (e) {
      return new Set();
    }
  }

  function storeSaved() {
    try { localStorage.setItem(SAVED_KEY, JSON.stringify([...saved])); } catch (e) {}
  }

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
    $('reset').classList.toggle('hidden', !query);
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
      (!$('saved').checked || saved.has(p.id)));

    // Programmes whose deadline has passed always go last when sorting by deadline.
    const byDeadline = (a, b) => (daysUntil(a.deadline) < 0) - (daysUntil(b.deadline) < 0) || a.deadline.localeCompare(b.deadline);
    const sorters = {
      deadline: byDeadline,
      tuition: (a, b) => a.tuition - b.tuition || byDeadline(a, b),
      univ: (a, b) => a.univ.localeCompare(b.univ) || a.name.localeCompare(b.name)
    };
    return list.sort(sorters[sort]);
  }

  function deadlineBadge(days) {
    if (days < 0) return '<span class="whitespace-nowrap px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-200 text-slate-700">Đã hết hạn</span>';
    const color = days <= 30 ? 'bg-red-100 text-red-800' : days <= 70 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-50 text-emerald-800';
    return `<span class="whitespace-nowrap px-2 py-0.5 rounded-full text-[11px] font-semibold ${color}">${days === 0 ? 'Hôm nay' : `Còn ${days} ngày`}</span>`;
  }

  function card(p) {
    const c = COUNTRY_DETAILS[p.country];
    const isSaved = saved.has(p.id);
    return `
      <article class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm">
        <div class="flex items-center justify-between gap-2">
          <a href="${c.slug}" class="text-[11px] font-semibold px-2 py-0.5 rounded-full border ${c.badgeClass} hover:underline">${c.flag} ${c.name} · ${p.city}</a>
          <button type="button" data-save="${p.id}" aria-pressed="${isSaved}" aria-label="Lưu ${p.name}, ${p.univ}" class="shrink-0 px-2.5 py-1 rounded-lg border text-xs font-semibold ${isSaved ? 'bg-blue-900 border-blue-900 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'}">${isSaved ? 'Đã lưu' : 'Lưu'}</button>
        </div>
        <div>
          <p class="text-xs font-semibold text-blue-800">${p.univ}</p>
          <h2 class="text-sm font-bold text-slate-900 leading-snug mt-0.5">${p.name}</h2>
        </div>
        <dl class="text-xs text-slate-700 space-y-1.5">
          <div><dt class="inline font-semibold">Hạn nộp:</dt> <dd class="inline">${p.deadlineLabel} ${deadlineBadge(daysUntil(p.deadline))}</dd></div>
          <div><dt class="inline font-semibold">Học phí:</dt> <dd class="inline">${p.tuitionLabel}</dd></div>
          <div><dt class="inline font-semibold">Thời lượng:</dt> <dd class="inline">${p.durationLabel}</dd></div>
          <div><dt class="inline font-semibold">GMAT / GRE:</dt> <dd class="inline">${p.gmatLabel}</dd></div>
        </dl>
        <details class="text-xs text-slate-700">
          <summary class="cursor-pointer font-semibold text-blue-800">Yêu cầu đầu vào</summary>
          <div class="mt-2 space-y-1.5 leading-relaxed">
            <p><strong>Nền tảng:</strong> ${p.prereq}</p>
            <p><strong>Tiếng Anh:</strong> ${p.english}</p>
            <p><strong>GMAT / GRE:</strong> ${p.gmatDetail}</p>
            <p><strong>Thư giới thiệu:</strong> ${p.lor}</p>
            <p><strong>Học bổng:</strong> ${p.scholarship}</p>
          </div>
        </details>
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline">Nguồn: trang của trường <i data-lucide="external-link" class="w-3.5 h-3.5"></i></a>
      </article>`;
  }

  function renderChips() {
    $('countryChips').innerHTML = Object.entries(COUNTRY_DETAILS).map(([code, c]) => {
      const on = countries.has(code);
      return `<button type="button" data-country="${code}" aria-pressed="${on}" class="px-3 py-1.5 rounded-full border text-xs font-semibold ${on ? 'bg-blue-900 border-blue-900 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'}">${c.flag} ${c.name}</button>`;
    }).join('');
  }

  function render() {
    const list = findPrograms();
    $('count').textContent = `${list.length}/${PROGRAMS.length} chương trình`;
    $('savedCount').textContent = saved.size;
    $('results').innerHTML = list.length ? list.map(card).join('')
      : '<p class="col-span-full bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center text-slate-600 text-sm">Không có chương trình phù hợp. Thử bớt một bộ lọc.</p>';
    writeUrl();
    if (window.lucide) lucide.createIcons();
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

  $('results').addEventListener('click', e => {
    const id = e.target.closest('[data-save]')?.dataset.save;
    if (!id) return;
    if (!saved.delete(id)) saved.add(id);
    storeSaved();
    render();
    $('results').querySelector(`[data-save="${id}"]`)?.focus();
  });

  $('reset').addEventListener('click', () => {
    history.replaceState(null, '', location.pathname);
    readUrl();
    renderChips();
    render();
    $('q').focus();
  });

  readUrl();
  renderChips();
  render();
})();
