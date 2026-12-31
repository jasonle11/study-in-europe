// The five country pages. Each page only sets data-country; everything else comes from data.js.
(function () {
  const code = $('country').dataset.country;
  const c = COUNTRY_DETAILS[code];
  const programs = PROGRAMS.filter(p => p.country === code).sort(byDeadline);
  const scholarships = SCHOLARSHIPS.filter(s => s.country === code);
  const companies = COMPANIES.filter(g => g.country === code);
  const model = COST_MODEL[code];
  const CHECK_KEY = `sie_chk_${code}`;
  let done = readStore(CHECK_KEY, {}) || {};
  const calc = { role: 'junior', city: 'mid', housing: 'shared' };
  const firms = { sector: '', size: '' };

  // Item ids start with the country code; the shared ones start with "c-".
  const checklist = [
    ['Hồ sơ chung', CHECKLIST_GROUPS[0].items],
    [`Riêng cho ${c.name}`, CHECKLIST_GROUPS.slice(1).flatMap(g => g.items).filter(i => i.id.startsWith(code.toLowerCase() + '-'))]
  ];
  const checkItems = checklist.flatMap(([, items]) => items);

  const pairs = list => `<div class="two">${list.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join('')}</div>`;
  const select = (id, label, options, value) => `<label>${label}<select id="${id}">${options.map(([v, t]) => `<option value="${v}"${v === value ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;

  function renderProgress() {
    const count = checkItems.filter(i => done[i.id]).length;
    $('checkCount').textContent = `Đã xong ${count}/${checkItems.length}. Tự lưu trên trình duyệt này.`;
    $('checkBar').style.width = `${count / checkItems.length * 100}%`;
  }

  function renderCosts() {
    const { role, city, housing } = calc;
    const rent = model[role][city][housing];
    const other = model[role][city].other;
    const total = rent + other;
    const spare = model.juniorNetMid - total;
    const last = role === 'student' ? ['Chứng minh tài chính một năm', euro(model.visaAnnual)]
      : [spare < 0 ? 'Thiếu mỗi tháng' : 'Còn dư mỗi tháng', euro(Math.abs(spare))];
    $('costSum').innerHTML = [['Tiền nhà', euro(rent)], ['Ăn uống, điện, đi lại', euro(other)], ['Tổng chi mỗi tháng', euro(total)], last]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('costNote').textContent = role === 'student' ? 'Chưa gồm học phí.'
      : `Tính trên lương thực nhận tham khảo ${euro(model.juniorNetMid)}/tháng (${model.bonusNote}).`;
    const sum = (who, home) => model[who][city][home] + model[who][city].other;
    const bars = [
      ['Sinh viên, ở ghép', sum('student', 'shared')], ['Sinh viên, ở riêng', sum('student', 'private')],
      ['Đi làm, ở ghép', sum('junior', 'shared')], ['Đi làm, ở riêng', sum('junior', 'private')],
      ['Lương thực nhận', model.juniorNetMid, 'net']
    ];
    const max = Math.max(...bars.map(b => b[1]));
    $('costBars').innerHTML = bars.map(([name, value, cls]) => `<div class="mini ${cls || ''}"><span>${name}</span><div class="track"><i style="width:${value / max * 75}%"></i><b>${euro(value)}</b></div></div>`).join('');
  }

  function renderFirms() {
    const line = (label, names) => names.length ? `<p><span class="soft">${label}:</span> ${names.join(', ')}</p>` : '';
    $('firmList').innerHTML = companies.filter(g => !firms.sector || g.sector === firms.sector).map(g => {
      const lines = (firms.size === 'startup' ? '' : line('Tập đoàn', g.enterprise)) + (firms.size === 'enterprise' ? '' : line('Startup', g.startup));
      return lines && `<div class="firm"><h3>${SECTOR_NAMES[g.sector]}</h3>${lines}</div>`;
    }).join('') || '<p class="empty">Không có công ty nào khớp. Chọn lĩnh vực khác.</p>';
  }

  const TABS = {
    programs: ['Chương trình', () => {
      $('tab').innerHTML = `<section><h2>${programs.length} chương trình, xếp theo hạn nộp</h2>${programList(programs)}
        <a class="go" href="finder.html?country=${code}">Lọc các chương trình này</a></section>`;
    }],
    guide: ['Hồ sơ', () => {
      $('tab').innerHTML = `<section><h2>Cần chuẩn bị trước</h2><p class="lead">${c.leadNote}</p></section>
        <section><div class="top"><h2>Checklist hồ sơ</h2><button type="button" class="save" id="checkReset">Đặt lại</button></div>
        <p class="soft" id="checkCount" aria-live="polite"></p><div class="meter"><i id="checkBar"></i></div>
        <div class="two check">${checklist.map(([title, items]) => `<div><h3>${title}</h3>${items.map(i => `<label><input type="checkbox" data-check="${i.id}"${done[i.id] ? ' checked' : ''}><span>${i.text}</span></label>`).join('')}</div>`).join('')}</div></section>`;
      renderProgress();
    }],
    costs: ['Chi phí', () => {
      const cities = code === 'SE' ? [['major', 'Stockholm / Gothenburg'], ['mid', 'Uppsala / Lund']] : [['major', 'Thành phố lớn, đắt đỏ'], ['mid', 'Thành phố đại học vừa']];
      $('tab').innerHTML = `<section><h2>Mỗi tháng tốn bao nhiêu?</h2><div class="sel">
        ${select('role', 'Bạn là', [['student', 'Sinh viên thạc sĩ'], ['junior', 'Người mới đi làm Data']], calc.role)}
        ${select('city', 'Nơi ở', cities, calc.city)}
        ${select('housing', 'Nhà ở', [['shared', 'Ở ghép, chung bếp và nhà vệ sinh'], ['private', 'Ở riêng, studio hoặc 1 phòng ngủ']], calc.housing)}</div>
        <dl class="sum" id="costSum" aria-live="polite"></dl><p class="soft note" id="costNote"></p></section>
        <section><h2>So với lương thực nhận</h2><div id="costBars"></div></section>
        <section><h2>Nhà ở và đi lại</h2>${pairs([['Nhà ở', c.housingTip], [c.transportTitle, c.transportText]])}</section>`;
      renderCosts();
    }],
    life: ['Việc làm và đời sống', () => {
      const sectors = [['', 'Mọi lĩnh vực'], ...Object.entries(SECTOR_NAMES)];
      $('tab').innerHTML = `<section><h2>Sau khi tốt nghiệp</h2>${pairs([['Lương Data mới ra trường', c.juniorSalary], ['Ở lại tìm việc', c.postStudyVisa], ['Phúc lợi và lưu ý', c.perks], ['Tiếng Anh ở chỗ làm', c.languageWork], ['Tiếng Anh hằng ngày', c.languageDaily]])}</section>
        <section><h2>Công ty tuyển Data</h2><div class="sel">${select('sector', 'Lĩnh vực', sectors, firms.sector)}${select('size', 'Quy mô', [['', 'Tập đoàn và startup'], ['enterprise', 'Tập đoàn'], ['startup', 'Startup']], firms.size)}</div><div id="firmList"></div></section>
        <section><h2>Bay từ TP.HCM</h2><p class="lead">${c.flightTitle}</p>${pairs([['Hãng bay', c.flightAirlines], ['Từ sân bay về thành phố', c.flightTrains]])}</section>`;
      renderFirms();
    }],
    scholarships: ['Học bổng', () => { $('tab').innerHTML = scholarshipGroups(scholarships); }]
  };

  function showTab() {
    const current = Object.hasOwn(TABS, location.hash.slice(1)) ? location.hash.slice(1) : 'programs';
    $('tabs').innerHTML = Object.entries(TABS).map(([id, [name]]) => `<a href="#${id}"${id === current ? ' aria-current="true"' : ''}>${name}</a>`).join('');
    $('tabs').querySelector('[aria-current]').scrollIntoView({ block: 'nearest', inline: 'nearest' });
    TABS[current][1]();
  }

  $('tab').addEventListener('change', e => {
    const { id, value, checked, dataset } = e.target;
    if (dataset.check) {
      done[dataset.check] = checked;
      writeStore(CHECK_KEY, done);
      renderProgress();
    } else if (id in calc) {
      calc[id] = value;
      renderCosts();
    } else if (id in firms) {
      firms[id] = value;
      renderFirms();
    }
  });
  $('tab').addEventListener('click', e => {
    if (e.target.id !== 'checkReset') return;
    done = {};
    writeStore(CHECK_KEY, done);
    TABS.guide[1]();
    $('checkReset').focus();
  });
  addEventListener('hashchange', () => {
    showTab();
    $('tabs').querySelector('[aria-current]').focus({ preventScroll: true });
  });

  $('keyFacts').innerHTML = [['Học phí', c.tuitionSummary], ['Chứng minh tài chính', c.visaSummary], ['Ở lại tìm việc', c.postStudyVisa]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  showTab();
})();
