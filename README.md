# StudyInEurope

This is a personal project where I gather and organize information to help decide on a **100% English-taught** Master's program in **Data Science**, **Business Analytics**, **Business / Information Systems Engineering**, or **Financial Engineering** across five European countries: **Belgium, the Netherlands, Germany, France, and Sweden** (2027–2028 intake).

The site focuses on **admission timelines and application deadlines** (keeping **scholarships in a dedicated separate tab**), alongside Non-EEA tuition fees, GMAT Focus / GRE requirements, living costs (defaulting to shared housing), Junior Data career outlook, categorized Data hiring companies, and flights/train connections from Ho Chi Minh City (SGN).

`finder.html` searches and filters every programme across all five countries. It reads the same `PROGRAMS` list in `assets/data.js` as the country pages, so a programme added there shows up everywhere.

## Structure

Plain HTML, CSS and JavaScript with no build step. GitHub Pages publishes `main`.

- `index.html` shows deadlines by country and month, `finder.html` searches programmes, `countries.html` puts the five countries side by side, `scholarships.html` lists scholarships.
- The five country pages only set `data-country`; `assets/country.js` fills them from `assets/data.js`.
- `assets/site.css` holds the whole look, including dark mode. `assets/site.js` holds what every page shares: programme rows, saved programmes and the compare table.
