// scholarships.html: every scholarship, filtered by country.
(function () {
  let country = '';
  function render() {
    $('countryChips').innerHTML = chip('data-country', '', 'Cả 5 nước', !country)
      + COUNTRY_CODES.map(code => chip('data-country', code, COUNTRY_DETAILS[code].name, country === code)).join('');
    $('scholarships').innerHTML = scholarshipGroups(SCHOLARSHIPS.filter(s => !country || s.country === country));
  }
  $('countryChips').addEventListener('click', e => {
    const button = e.target.closest('[data-country]');
    if (!button) return;
    country = button.dataset.country;
    render();
    $('countryChips').querySelector(`[data-country="${country}"]`).focus();
  });
  render();
})();
