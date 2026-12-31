// countries.html: the five countries side by side.
(function () {
  $('countries').innerHTML = COUNTRY_CODES.map(code => {
    const c = COUNTRY_DETAILS[code];
    const list = PROGRAMS.filter(p => p.country === code).sort(byDeadline);
    const facts = [
      ['Học phí', c.tuitionSummary],
      ['Chứng minh tài chính', c.visaSummary],
      ['Hạn nộp gần nhất', `${dayMonth(list[0].deadline)}, trong ${list.length} chương trình`],
      ['Lương Data mới ra trường', c.juniorSalary],
      ['Ở lại tìm việc', c.postStudyVisa]
    ];
    return `<section><h2><a href="${c.slug}">${c.name}</a></h2><dl class="key3">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`;
  }).join('');
})();
