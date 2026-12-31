// Home page: deadlines by country and month, and first-year cost bars.
(function () {
  // Reference tuition and proof of funds per year, in EUR.
  const FIRST_YEAR_COSTS = [
    ['Bỉ', 7400, 10800, 'Cần GMAT Focus từ 585 (KU Leuven) và mô tả môn học bằng tiếng Anh.'],
    ['Hà Lan', 26100, 14012, 'Thiếu nhà ở, sinh viên ngoài EEA không có vé tàu miễn phí.'],
    ['Đức', 3388, 11904, 'Chứng chỉ APS mất 3–6 tháng, đi làm thường cần tiếng Đức B1–C1.'],
    ['Pháp, trường công', 4055, 10701, 'Phải làm hồ sơ Campus France song song với cổng của trường.'],
    ['Pháp, Grandes Écoles', 29900, 10701, 'Các vòng xét tuyển sớm có nhiều cơ hội học bổng hơn.'],
    ['Thụy Điển', 14864, 11625, 'Hạn nộp sớm, 15/01. Sinh viên được làm thêm tối đa 15 giờ/tuần.']
  ];
  const upcoming = PROGRAMS.filter(p => daysUntil(p.deadline) >= 0).sort(byDeadline);
  const monthOf = p => p.deadline.slice(0, 7);
  const months = [...new Set(upcoming.map(monthOf))];
  const pick = { field: '', month: months[0], country: '' };
  const monthNumber = m => Number(m.slice(5));

  const find = (country, month) => upcoming.filter(p =>
    monthOf(p) === month && (!country || p.country === country) && (!pick.field || p.field === pick.field));

  function render() {
    $('fields').innerHTML = chip('data-field', '', 'Tất cả ngành', !pick.field)
      + Object.entries(FIELD_NAMES).map(([key, name]) => chip('data-field', key, name, pick.field === key)).join('');
    if (!months.length) {
      $('picked').innerHTML = '<p class="empty">Mọi hạn nộp của kỳ này đã qua.</p>';
      return;
    }
    const isOn = (country, month) => pick.month === month && (!pick.country || pick.country === country);
    $('cal').style.setProperty('--n', months.length);
    $('cal').innerHTML = '<span class="corner"></span>'
      + months.map(m => `<button type="button" class="m ${pick.month === m && !pick.country ? 'on' : ''}" data-month="${m}" data-country="" aria-label="Tháng ${monthNumber(m)}, cả 5 nước">Th ${monthNumber(m)}</button>`).join('')
      + COUNTRY_CODES.map(code => {
        const c = COUNTRY_DETAILS[code];
        return `<span class="c"><a href="${c.slug}">${c.name}</a></span>` + months.map(m => {
          const list = find(code, m);
          if (!list.length) return '<span class="no" aria-hidden="true">–</span>';
          return `<button type="button" class="has ${isOn(code, m) ? 'on' : ''}" data-month="${m}" data-country="${code}" aria-pressed="${isOn(code, m)}" aria-label="${c.name}, tháng ${monthNumber(m)}: ${list.length} chương trình">${list.length}<small>từ ${dayMonth(list[0].deadline)}</small></button>`;
        }).join('');
      }).join('');
    const list = find(pick.country, pick.month);
    $('picked').innerHTML = `<h2>${pick.country ? COUNTRY_DETAILS[pick.country].name + ', hạn' : 'Hạn'} nộp tháng ${monthNumber(pick.month)}</h2>`
      + (list.length ? programList(list) : '<p class="empty">Không có hạn nộp nào ở đây cho ngành đã chọn. Chọn ô khác trên bảng.</p>');
  }

  $('fields').addEventListener('click', e => {
    const button = e.target.closest('[data-field]');
    if (!button) return;
    pick.field = button.dataset.field;
    render();
    $('fields').querySelector(`[data-field="${pick.field}"]`).focus({ preventScroll: true });
  });
  $('cal').addEventListener('click', e => {
    const button = e.target.closest('[data-month]');
    if (!button) return;
    pick.month = button.dataset.month;
    pick.country = button.dataset.country;
    render();
    $('cal').querySelector(`[data-month="${pick.month}"][data-country="${pick.country}"]`).focus({ preventScroll: true });
  });

  document.querySelectorAll('.total').forEach(el => { el.textContent = PROGRAMS.length; });
  const max = Math.max(...FIRST_YEAR_COSTS.map(([, fee, funds]) => fee + funds));
  $('costs').innerHTML = FIRST_YEAR_COSTS.map(([name, fee, funds, note]) => `<div class="cost"><h3>${name}</h3><div>
    <div class="track"><i style="width:${fee / max * 75}%"></i><i style="width:${funds / max * 75}%"></i><b>${euro(Math.round((fee + funds) / 100) * 100)}</b></div>
    <p class="soft">${note}</p></div></div>`).join('');
  render();
})();
