/* ---- Biology and DNA 2: the "Innovation and Breakthroughs" page (#innovation) ----
   The entries come from the data block #bd2News, which is built from build/innovation.json. */
const NEWS = JSON.parse(document.getElementById('bd2News').textContent);
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function newsDate(d) { const p = d.split('-'); return (p[2] ? +p[2] + ' ' : '') + MONTHS[+p[1] - 1] + ' ' + p[0]; }
function innovationView() {
  current = null; renderSide();
  let h = '<article id="art" class="bd2-news"><h1>Innovation and Breakthroughs</h1><p class="summary">New results in biology and DNA, in plain words, each with its source. A new edition is added every month.</p><p class="bd2-newsmeta">Last updated ' + esc(newsDate(NEWS.updated)) + '. ' + NEWS.entries.length + ' entries, newest first.</p>';
  let month = '';
  NEWS.entries.forEach(e => {
    const m = MONTHS[+e.date.split('-')[1] - 1] + ' ' + e.date.split('-')[0];
    if (m !== month) { h += '<h2 class="bd2-newsmonth">' + esc(m) + '</h2>'; month = m; }
    const l = e.lesson && bySlug[slug(e.lesson)];
    h += '<section class="bd2-newsitem"><p class="bd2-newsfield">' + esc(e.field) + ', ' + esc(newsDate(e.date)) + '</p><h3>' + esc(e.title) + '</h3>' +
      '<dl><div><dt>What happened</dt><dd>' + esc(e.what) + '</dd></div><div><dt>Why it matters</dt><dd>' + esc(e.why) + '</dd></div><div><dt>Still not known</dt><dd>' + esc(e.open) + '</dd></div></dl>' +
      '<p class="bd2-newslinks">' + (l ? 'Goes with <a href="#' + slug(l.id) + '">' + esc(l.number) + ' ' + esc(l.title) + '</a>' + (e.course ? ' and lesson ' + esc(e.course) + ' of the Human Genetics Course. ' : '. ') : (e.course ? 'Goes with lesson ' + esc(e.course) + ' of the Human Genetics Course. ' : '')) +
      'Source: ' + e.sources.map(s => '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a>').join('; ') + '</p></section>';
  });
  h += '</article>';
  setMain(h, 'Innovation and Breakthroughs');
}
