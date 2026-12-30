// Shared interactive controller for belgium.html, netherlands.html, germany.html, france.html
(function () {
  const code = window.COUNTRY_CODE;
  const meta = COUNTRY_DETAILS[code];
  const countryPrograms = PROGRAMS.filter(p => p.country === code);
  const countryCompanies = COMPANIES.filter(c => c.country === code);
  const countryScholarships = SCHOLARSHIPS.filter(s => s.country === code);

  let state = {
    compareIds: [],
    checklistDone: {}
  };
  let costChartInstance = null;

  function loadState() {
    try {
      const saved = localStorage.getItem(`sie_chk_${code}`);
      if (saved) state.checklistDone = JSON.parse(saved);
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(`sie_chk_${code}`, JSON.stringify(state.checklistDone));
    } catch (e) {}
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(window._sieToast);
    window._sieToast = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function getCountryChecklist() {
    const common = CHECKLIST_GROUPS[0];
    let specific = null;
    if (code === 'BE') {
      specific = {
        title: `2. Lưu ý riêng khi nộp 🇧🇪 Bỉ`,
        items: CHECKLIST_GROUPS[1].items.filter(i => i.id.startsWith('be-'))
      };
    } else if (code === 'NL') {
      specific = {
        title: `2. Lưu ý riêng khi nộp 🇳🇱 Hà Lan`,
        items: CHECKLIST_GROUPS[1].items.filter(i => i.id.startsWith('nl-'))
      };
    } else if (code === 'DE') {
      specific = { title: '2. Lưu ý riêng khi nộp 🇩🇪 Đức', items: CHECKLIST_GROUPS[2].items };
    } else if (code === 'FR') {
      specific = { title: '2. Lưu ý riêng khi nộp 🇫🇷 Pháp', items: CHECKLIST_GROUPS[3].items };
    }
    return [common, specific];
  }

  window.switchTab = function (tab) {
    document.querySelectorAll('main > section').forEach(s => s.classList.add('hidden'));
    const target = document.getElementById(`tab-${tab}`);
    if (target) target.classList.remove('hidden');
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === tab);
    });
    if (tab === 'costs') updateCalculator();
    if (tab === 'life') renderCompanies();
    if (tab === 'guide') { renderDeadlineTable(); renderChecklist(); }
    if (tab === 'scholarships') renderScholarships();
    if (window.lucide) lucide.createIcons();
  };

  window.renderPrograms = function () {
    const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
    const field = document.getElementById('fieldFilter')?.value || 'ALL';
    const gmat = document.getElementById('gmatFilter')?.value || 'ALL';
    const sort = document.getElementById('sortSelect')?.value || 'deadline_asc';

    let list = countryPrograms.filter(p => {
      if (field !== 'ALL' && p.field !== field) return false;
      if (gmat !== 'ALL' && p.gmatStatus !== gmat) return false;
      if (q && !`${p.name} ${p.univ} ${p.city} ${p.field}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (sort === 'deadline_asc') list.sort((a, b) => a.deadline.localeCompare(b.deadline));
    else if (sort === 'tuition_asc') list.sort((a, b) => a.tuition - b.tuition);
    else if (sort === 'tuition_desc') list.sort((a, b) => b.tuition - a.tuition);

    document.getElementById('kpiCount').textContent = list.length;
    if (list.length > 0) {
      const soonest = Math.min(...list.map(p => daysUntil(p.deadline)));
      document.getElementById('kpiSoonest').textContent = `${soonest} ngày`;
      const minT = Math.min(...list.map(p => p.tuition));
      document.getElementById('kpiMinTuition').textContent = minT < 1000 ? '€0 + phí HK' : `€${minT.toLocaleString('en-US')}`;
    } else {
      document.getElementById('kpiSoonest').textContent = '—';
      document.getElementById('kpiMinTuition').textContent = '—';
    }

    const grid = document.getElementById('programsGrid');
    if (list.length === 0) {
      grid.innerHTML = `<div class="col-span-full bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center text-slate-500 text-sm">Không tìm thấy chương trình phù hợp.</div>`;
      return;
    }

    grid.innerHTML = list.map(p => {
      const isCmp = state.compareIds.includes(p.id);
      const d = daysUntil(p.deadline);
      const dClass = d <= 30 ? 'text-red-700' : d <= 70 ? 'text-amber-700' : 'text-emerald-700';
      const gmatColor = p.gmatStatus === 'required' ? 'text-red-700 bg-red-50 border-red-200'
        : p.gmatStatus === 'optional' ? 'text-amber-800 bg-amber-50 border-amber-200'
        : 'text-emerald-800 bg-emerald-50 border-emerald-200';
      return `
        <article class="card-hover bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border ${meta.badgeClass}">${meta.flag} ${p.city}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200 bg-blue-50 text-blue-800">100% EN</span>
            </div>
            <div>
              <p class="text-xs font-semibold text-blue-800">${p.univ}</p>
              <h3 class="text-sm font-bold text-slate-900 leading-snug mt-0.5">${p.name}</h3>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="bg-slate-50 rounded-lg p-2">
                <p class="text-[10px] text-slate-500 uppercase font-medium">Hạn xin học</p>
                <p class="font-bold text-slate-900 mt-0.5">${p.deadline.split('-').reverse().join('/')} <span class="${dClass} text-[10px]">(${d}d)</span></p>
              </div>
              <div class="bg-slate-50 rounded-lg p-2">
                <p class="text-[10px] text-slate-500 uppercase font-medium">Học phí Non-EEA</p>
                <p class="font-bold text-slate-900 mt-0.5">${p.tuition < 1000 ? '€0 + phí HK' : '€' + p.tuition.toLocaleString('en-US') + '/năm'}</p>
              </div>
            </div>
            <div class="flex flex-wrap gap-1.5 text-[11px]">
              <span class="px-2 py-0.5 rounded border ${gmatColor} font-medium">${p.gmatLabel}</span>
              <span class="px-2 py-0.5 rounded border border-slate-200 bg-slate-50 text-slate-600">${p.durationLabel}</span>
            </div>
            <p class="text-[11px] text-slate-600 leading-relaxed"><strong>Đầu vào:</strong> ${p.prereq}</p>
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
            <label class="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
              <input type="checkbox" ${isCmp ? 'checked' : ''} onchange="toggleCompare('${p.id}')" class="rounded border-slate-300 text-blue-700" />
              <span>So sánh</span>
            </label>
            <button onclick="openDetailModal('${p.id}')" class="px-3 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer">Chi tiết</button>
          </div>
        </article>`;
    }).join('');
    if (window.lucide) lucide.createIcons();
  };

  window.toggleCompare = function (id) {
    if (state.compareIds.includes(id)) {
      state.compareIds = state.compareIds.filter(x => x !== id);
    } else {
      if (state.compareIds.length >= 3) {
        showToast('Chỉ so sánh tối đa 3 chương trình cùng lúc.');
        renderPrograms();
        return;
      }
      state.compareIds.push(id);
    }
    const badge = document.getElementById('compareCountTop');
    if (badge) badge.textContent = state.compareIds.length;
  };

  window.openDetailModal = function (id) {
    const p = countryPrograms.find(x => x.id === id);
    if (!p) return;
    document.getElementById('detailModalContent').innerHTML = `
      <div class="flex items-start justify-between gap-3">
        <div>
          <span class="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${meta.badgeClass}">${meta.flag} ${meta.name} · ${p.city} · 100% EN</span>
          <h3 class="text-lg font-extrabold text-slate-900 mt-2">${p.name}</h3>
          <p class="text-sm font-medium text-blue-800">${p.univ} · ${p.durationLabel}</p>
        </div>
        <button onclick="document.getElementById('detailModal').classList.add('hidden')" class="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"><i data-lucide="x" class="w-5 h-5 text-slate-500"></i></button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div class="bg-blue-50 p-3 rounded-xl border border-blue-100">
          <p class="text-xs text-blue-700 font-medium">Hạn nộp xin học (2027–2028)</p>
          <p class="font-bold text-blue-950 mt-0.5">${p.deadlineLabel} (còn ${daysUntil(p.deadline)} ngày)</p>
        </div>
        <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <p class="text-xs text-slate-500">Học phí Non-EEA</p>
          <p class="font-bold text-slate-900 mt-0.5">${p.tuitionLabel}</p>
        </div>
      </div>
      <div class="space-y-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
        <p class="font-bold text-slate-900 text-xs uppercase tracking-wide">Yêu cầu đầu vào chi tiết</p>
        <p><strong>Bằng cấp &amp; Tín chỉ:</strong> ${p.prereq}</p>
        <p><strong>GMAT Focus / GRE:</strong> ${p.gmatDetail}</p>
        <p><strong>Ngoại ngữ:</strong> ${p.english}</p>
        <p><strong>Thư giới thiệu (LoR):</strong> ${p.lor}</p>
        <p class="text-xs text-blue-800 pt-1"><strong>Lưu ý thời gian xử lý:</strong> ${meta.leadNote}</p>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold">
          <i data-lucide="external-link" class="w-4 h-4"></i> Trang tuyển sinh chính thức
        </a>
        <button onclick="document.getElementById('detailModal').classList.add('hidden')" class="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 cursor-pointer">Đóng</button>
      </div>`;
    document.getElementById('detailModal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  };

  window.openCompareModal = function () {
    const box = document.getElementById('compareModalContent');
    if (state.compareIds.length === 0) {
      box.innerHTML = `<div class="text-center py-8 space-y-3"><p class="text-sm text-slate-600">Hãy tick <strong>So sánh</strong> trên tối đa 3 chương trình ở tab Khám phá.</p><button onclick="document.getElementById('compareModal').classList.add('hidden')" class="px-4 py-2 rounded-lg bg-blue-900 text-white text-sm font-semibold cursor-pointer">Đã hiểu</button></div>`;
      document.getElementById('compareModal').classList.remove('hidden');
      return;
    }
    const items = state.compareIds.map(id => countryPrograms.find(p => p.id === id)).filter(Boolean);
    const rows = [
      ['Hạn nộp xin học', p => `${p.deadlineLabel} (${daysUntil(p.deadline)} ngày)`],
      ['Thời lượng', p => p.durationLabel],
      ['Học phí Non-EEA', p => p.tuitionLabel],
      ['GMAT Focus / GRE', p => p.gmatDetail],
      ['Ngoại ngữ', p => p.english],
      ['Nền tảng yêu cầu', p => p.prereq],
      ['Thư giới thiệu', p => p.lor]
    ];
    box.innerHTML = `
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-extrabold text-slate-900">So sánh ${items.length} chương trình tại ${meta.name}</h3>
        <button onclick="document.getElementById('compareModal').classList.add('hidden')" class="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-xs sm:text-sm border-collapse min-w-[580px]">
          <thead>
            <tr class="border-b-2 border-slate-200">
              <th class="py-2.5 px-3 text-left text-slate-500 w-40">Tiêu chí</th>
              ${items.map(p => `<th class="py-2.5 px-3 text-left text-blue-900">${p.univ}<div class="text-slate-900 font-bold mt-0.5">${p.name}</div></th>`).join('')}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${rows.map(([label, fn]) => `<tr><td class="py-2.5 px-3 font-semibold text-slate-600 align-top">${label}</td>${items.map(p => `<td class="py-2.5 px-3 text-slate-800 align-top">${fn(p)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>`;
    document.getElementById('compareModal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  };

  window.closeModalOnBackdrop = function (e, id) {
    if (e.target.id === id) document.getElementById(id).classList.add('hidden');
  };

  window.updateCalculator = function () {
    const city = document.getElementById('calcCity').value;
    const role = document.getElementById('calcRole').value;
    const housing = document.getElementById('calcHousing').value;
    const m = COST_MODEL[code];
    const rent = m[role][city][housing];
    const other = m[role][city].other;
    const total = rent + other;
    const saving = role === 'junior' ? m.juniorNetMid - total : null;

    document.getElementById('calcOutput').innerHTML = `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="bg-slate-50 rounded-xl p-3 border border-slate-100"><p class="text-[11px] text-slate-500">Tiền phòng / nhà</p><p class="text-xl font-extrabold text-slate-900 mt-0.5">€${rent}</p></div>
        <div class="bg-slate-50 rounded-xl p-3 border border-slate-100"><p class="text-[11px] text-slate-500">Ăn uống, điện, đi lại</p><p class="text-xl font-extrabold text-slate-900 mt-0.5">€${other}</p></div>
        <div class="bg-blue-50 rounded-xl p-3 border border-blue-200"><p class="text-[11px] text-blue-800 font-medium">Tổng chi / tháng</p><p class="text-xl font-extrabold text-blue-950 mt-0.5">€${total}</p></div>
        <div class="rounded-xl p-3 border ${saving === null ? 'bg-slate-50 border-slate-100' : saving >= 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}">
          <p class="text-[11px] ${saving === null ? 'text-slate-500' : saving >= 0 ? 'text-emerald-800' : 'text-red-800'}">${saving === null ? 'CMTC Visa / năm' : 'Dư ước tính / tháng'}</p>
          <p class="text-xl font-extrabold ${saving === null ? 'text-slate-900' : saving >= 0 ? 'text-emerald-700' : 'text-red-700'} mt-0.5">${saving === null ? '€' + m.visaAnnual.toLocaleString('en-US') : (saving >= 0 ? '+' : '') + '€' + saving}</p>
        </div>
      </div>
      <p class="text-xs text-slate-600">${role === 'junior' ? `Thu nhập thực nhận tham chiếu: <strong>~€${m.juniorNetMid}/tháng</strong> (${m.bonusNote}).` : `Ước tính chi phí sinh viên tại ${meta.name}; chưa bao gồm học phí.`}</p>`;

    const ctx = document.getElementById('costChart');
    if (costChartInstance) costChartInstance.destroy();
    costChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['SV (ở ghép)', 'SV (ở riêng)', 'Junior (ở ghép)', 'Junior (ở riêng)', 'Lương Net Junior'],
        datasets: [{
          label: `EUR / tháng (${city === 'major' ? 'Thành phố lớn' : 'Thành phố ĐH vừa'})`,
          data: [
            m.student[city].shared + m.student[city].other,
            m.student[city].private + m.student[city].other,
            m.junior[city].shared + m.junior[city].other,
            m.junior[city].private + m.junior[city].other,
            m.juniorNetMid
          ],
          backgroundColor: ['#60a5fa', '#93c5fd', '#1e3a8a', '#334155', '#10b981'],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { callback: v => '€' + v } } }
      }
    });
  };

  window.renderCompanies = function () {
    const s = document.getElementById('compSector')?.value || 'ALL';
    const sc = document.getElementById('compScale')?.value || 'ALL';
    const filtered = countryCompanies.filter(x => s === 'ALL' || x.sector === s);
    document.getElementById('companiesContainer').innerHTML = filtered.map(g => {
      const showEnt = (sc === 'ALL' || sc === 'Enterprise') && g.enterprise.length > 0;
      const showSt = (sc === 'ALL' || sc === 'Startup') && g.startup.length > 0;
      if (!showEnt && !showSt) return '';
      return `
        <div class="rounded-xl border border-slate-200 p-4 bg-slate-50/70 space-y-2.5">
          <p class="text-xs font-bold text-slate-900">${SECTOR_NAMES[g.sector]}</p>
          ${showEnt ? `<div class="space-y-1"><span class="text-[10px] font-bold uppercase text-blue-800">Enterprise (tập đoàn lâu năm)</span><div class="flex flex-wrap gap-1.5">${g.enterprise.map(n => `<span class="text-[11px] px-2 py-0.5 rounded-md bg-white border border-blue-200 text-slate-800">${n}</span>`).join('')}</div></div>` : ''}
          ${showSt ? `<div class="space-y-1"><span class="text-[10px] font-bold uppercase text-emerald-800">Startup / Scale-up / Boutique</span><div class="flex flex-wrap gap-1.5">${g.startup.map(n => `<span class="text-[11px] px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900">${n}</span>`).join('')}</div></div>` : ''}
        </div>`;
    }).join('');
  };

  window.renderDeadlineTable = function () {
    const sorted = [...countryPrograms].sort((a, b) => a.deadline.localeCompare(b.deadline));
    document.getElementById('deadlineTableBody').innerHTML = sorted.map(p => {
      const d = daysUntil(p.deadline);
      const badge = d <= 30 ? `<span class="px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-bold text-[11px]">Còn ${d} ngày</span>`
        : d <= 70 ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold text-[11px]">Còn ${d} ngày</span>`
        : `<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-medium text-[11px]">Còn ${d} ngày</span>`;
      return `
        <tr>
          <td class="py-2.5 px-3 font-semibold text-blue-900">${p.univ}</td>
          <td class="py-2.5 px-3 text-slate-900 font-medium">${p.name}</td>
          <td class="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">${p.deadlineLabel}</td>
          <td class="py-2.5 px-3 whitespace-nowrap">${badge}</td>
          <td class="py-2.5 px-3 text-xs text-slate-600"><a href="${p.url}" target="_blank" rel="noopener noreferrer" class="text-blue-700 underline hover:text-blue-900">Mở trang trường</a></td>
        </tr>`;
    }).join('');
  };

  window.renderChecklist = function () {
    let total = 0, done = 0;
    document.getElementById('checklistContainer').innerHTML = getCountryChecklist().map(g => `
      <div class="bg-slate-50/70 rounded-xl border border-slate-200 p-4 space-y-2.5">
        <h3 class="text-sm font-bold text-slate-900">${g.title}</h3>
        <div class="space-y-2">
          ${g.items.map(item => {
            total++;
            const checked = !!state.checklistDone[item.id];
            if (checked) done++;
            return `<label class="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer leading-relaxed"><input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleCheck('${item.id}')" class="mt-0.5 rounded border-slate-300 text-blue-700 shrink-0" /><span class="${checked ? 'line-through text-slate-400' : ''}">${item.text}</span></label>`;
          }).join('')}
        </div>
      </div>`).join('');
    document.getElementById('checklistProgressBar').style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
    document.getElementById('checklistProgressText').textContent = `${done}/${total}`;
  };

  window.toggleCheck = function (id) {
    state.checklistDone[id] = !state.checklistDone[id];
    saveState();
    renderChecklist();
  };

  window.resetChecklist = function () {
    state.checklistDone = {};
    saveState();
    renderChecklist();
    showToast('Đã đặt lại checklist.');
  };

  window.renderScholarships = function () {
    document.getElementById('scholarshipsGrid').innerHTML = countryScholarships.map(s => {
      const stBadge = s.status === 'closed' ? '<span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold">ĐÃ ĐÓNG</span>'
        : s.status === 'urgent' ? '<span class="px-2 py-0.5 rounded-full bg-red-100 text-red-800 text-[10px] font-bold">SẮP ĐÓNG</span>'
        : '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">CÒN HẠN / SẮP MỞ</span>';
      return `
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-900">${s.name}</span>
            ${stBadge}
          </div>
          <p class="text-xs text-blue-900 font-semibold">Hạn: ${s.deadline}</p>
          <p class="text-xs text-emerald-800 font-medium">Giá trị: ${s.amount}</p>
          <p class="text-xs text-slate-600">${s.note}</p>
        </div>`;
    }).join('');
  };

  // Init
  loadState();
  renderPrograms();
  if (window.lucide) lucide.createIcons();
})();
