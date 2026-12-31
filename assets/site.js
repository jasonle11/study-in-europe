// Shared by every page: programme rows, saved programmes, the compare tray and small formatters.
const FIELD_NAMES = {
  'Data Science': 'Data Science & AI',
  'Business Analytics': 'Business Analytics',
  'Info Systems': 'Information Systems',
  'Financial Engineering': 'Financial Engineering'
};
const GMAT_NAMES = { required: 'Cần GMAT/GRE', optional: 'GMAT/GRE tùy chọn', none: 'Không bắt buộc GMAT/GRE' };
const COUNTRY_CODES = Object.keys(COUNTRY_DETAILS);

const $ = id => document.getElementById(id);
const euro = n => '€' + n.toLocaleString('en-US');
const dayMonth = date => date.slice(8) + '/' + date.slice(5, 7);
// "€11,889/năm (Non-EEA ...)" -> "€11,889/năm"; labels that list two prices stay whole.
const shortFee = p => p.tuitionLabel.includes('/ €') ? p.tuitionLabel : p.tuitionLabel.split(' (')[0];
// Programmes whose deadline has passed always go last.
const byDeadline = (a, b) => (daysUntil(a.deadline) < 0) - (daysUntil(b.deadline) < 0) || a.deadline.localeCompare(b.deadline);

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

const SAVED_KEY = 'sie_saved_programs';
const savedIds = (() => {
  const ids = readStore(SAVED_KEY, []);
  const known = new Set(PROGRAMS.map(p => p.id));
  return new Set(Array.isArray(ids) ? ids.filter(id => known.has(id)) : []);
})();
const compareIds = new Set();
const MAX_COMPARE = 3;

function daysLeft(date) {
  const days = daysUntil(date);
  if (days < 0) return '<small>đã hết hạn</small>';
  return `<small class="${days <= 30 ? 'hot' : ''}">${days ? `còn ${days} ngày` : 'hôm nay'}</small>`;
}

const chip = (attr, value, text, on) => `<button type="button" ${attr}="${value}" aria-pressed="${on}">${text}</button>`;

function programRow(p) {
  const facts = [
    ['Hạn nộp', p.deadlineLabel], ['Học phí', p.tuitionLabel], ['Thời lượng', p.durationLabel], ['Nền tảng', p.prereq],
    ['Tiếng Anh', p.english], ['GMAT / GRE', p.gmatLabel + '. ' + p.gmatDetail], ['Thư giới thiệu', p.lor], ['Học bổng', p.scholarship]
  ];
  const saved = savedIds.has(p.id), compared = compareIds.has(p.id);
  return `<article class="row">
    <div class="day">${dayMonth(p.deadline)}${daysLeft(p.deadline)}</div>
    <div class="what"><h3>${p.name}</h3><p class="soft">${p.univ}, ${p.city}, ${COUNTRY_DETAILS[p.country].name}</p></div>
    <p class="fee">${shortFee(p)}<small>${p.durationLabel.split(' (')[0]}. ${GMAT_NAMES[p.gmatStatus]}</small></p>
    <div class="acts">
      <button type="button" class="save" data-save="${p.id}" aria-pressed="${saved}" aria-label="Lưu ${p.name}, ${p.univ}">${saved ? 'Đã lưu' : 'Lưu'}</button>
      <button type="button" class="save" data-compare="${p.id}" aria-pressed="${compared}" aria-label="So sánh ${p.name}, ${p.univ}">So sánh</button>
    </div>
    <details><summary>Yêu cầu và chi tiết</summary>
      <dl class="facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
      <a href="${p.url}" target="_blank" rel="noopener noreferrer">Mở trang của trường</a>
    </details>
  </article>`;
}
const programList = list => `<div class="list">${list.map(programRow).join('')}</div>`;

function scholarshipRow(s) {
  return `<div class="sch"><span class="soft">${COUNTRY_DETAILS[s.country].name}</span>
    <div><h3>${s.name}</h3><p>${s.amount}</p>${s.note ? `<p class="soft">${s.note}</p>` : ''}</div>
    <p><strong>${s.deadline}</strong></p></div>`;
}
function scholarshipGroups(list) {
  const group = status => list.filter(s => s.status === status);
  const open = [['Sắp đóng', group('urgent')], ['Còn hạn hoặc sắp mở', group('upcoming')]];
  const closed = group('closed');
  return open.filter(([, l]) => l.length).map(([title, l]) => `<section><h2>${title}</h2>${l.map(scholarshipRow).join('')}</section>`).join('')
    + (closed.length ? `<section><details><summary>Xem ${closed.length} học bổng đã đóng</summary>${closed.map(scholarshipRow).join('')}</details></section>` : '');
}

function renderTray(message) {
  let tray = $('tray');
  if (!compareIds.size) { tray?.remove(); return; }
  if (!tray) {
    tray = document.createElement('div');
    tray.id = 'tray';
    tray.className = 'tray';
    tray.innerHTML = '<div class="in"><p aria-live="polite"></p><button type="button" id="openCompare">Xem so sánh</button><button type="button" id="clearCompare">Bỏ chọn</button></div>';
    document.querySelector('footer').before(tray);
  }
  tray.querySelector('p').textContent = message || `Đã chọn ${compareIds.size}/${MAX_COMPARE} chương trình`;
}

function openCompare() {
  const items = [...compareIds].map(id => PROGRAMS.find(p => p.id === id));
  const rows = [
    ['Quốc gia', p => COUNTRY_DETAILS[p.country].name],
    ['Hạn nộp', p => `${p.deadlineLabel}, ${daysLeft(p.deadline)}`],
    ['Thời lượng', p => p.durationLabel],
    ['Học phí', p => p.tuitionLabel],
    ['GMAT / GRE', p => p.gmatDetail],
    ['Tiếng Anh', p => p.english],
    ['Nền tảng', p => p.prereq],
    ['Thư giới thiệu', p => p.lor]
  ];
  let dialog = $('compare');
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.id = 'compare';
    dialog.setAttribute('aria-labelledby', 'compareTitle');
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    document.body.append(dialog);
  }
  dialog.innerHTML = `<div class="top"><h2 id="compareTitle">So sánh ${items.length} chương trình</h2><form method="dialog"><button class="save">Đóng</button></form></div>
    <div class="scroll" tabindex="0"><table><thead><tr><th></th>${items.map(p => `<th>${p.name}<br><span class="soft">${p.univ}</span></th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label, cell]) => `<tr><th>${label}</th>${items.map(p => `<td>${cell(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  dialog.showModal();
}

document.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  const { save, compare } = button.dataset;
  if (save) {
    if (!savedIds.delete(save)) savedIds.add(save);
    writeStore(SAVED_KEY, [...savedIds]);
    button.setAttribute('aria-pressed', savedIds.has(save));
    button.textContent = savedIds.has(save) ? 'Đã lưu' : 'Lưu';
    document.dispatchEvent(new Event('savedchange'));
  } else if (compare) {
    if (!compareIds.delete(compare)) {
      if (compareIds.size === MAX_COMPARE) return renderTray(`Chỉ so sánh được ${MAX_COMPARE} chương trình một lúc. Bỏ bớt một chương trình trước.`);
      compareIds.add(compare);
    }
    button.setAttribute('aria-pressed', compareIds.has(compare));
    renderTray();
  } else if (button.id === 'openCompare') {
    openCompare();
  } else if (button.id === 'clearCompare') {
    compareIds.clear();
    document.querySelectorAll('[data-compare]').forEach(b => b.setAttribute('aria-pressed', false));
    renderTray();
  }
});
