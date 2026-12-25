// Only prefill catalog entries from this site. Preserve browser-restored drafts.
;(() => {
  const products = {
  "bacteriostatic-water": "Bacteriostatic Water",
  "bpc-157": "BPC-157",
  "cjc-1295-ipamorelin-blend": "CJC-1295 & Ipamorelin Blend",
  "cjc-1295-no-dac": "CJC-1295 No DAC",
  "cjc-1295-with-dac": "CJC-1295 With DAC",
  "dsip": "DSIP",
  "epitalon": "Epitalon",
  "ghk-cu": "GHK-Cu",
  "ghrp-2": "GHRP-2",
  "ghrp-6": "GHRP-6",
  "glow-blend": "Glow Blend",
  "igf-1-lr3": "IGF-1 LR3",
  "ipamorelin": "Ipamorelin",
  "melanotan-2": "Melanotan-2",
  "mots-c-10mg": "MOTS-C 10mg",
  "nad-500mg": "NAD+ 500mg",
  "pt-141": "PT-141",
  "semax": "Semax",
  "ss-31-10mg": "SS-31 10mg",
  "tb-500": "TB-500",
  "tesamorelin": "Tesamorelin"
};
  const key = new URLSearchParams(location.search).get('item');
  const form = document.getElementById('briefForm34');
  if (!form || !Object.prototype.hasOwnProperty.call(products,key)) return;
  const info = form.querySelector('.rfq-selected');
  const link = info.querySelector('a');
  const record = new URL('record-' + key + '.html',location.href);
  link.textContent = products[key];
  link.href = record.href;
  if (window.pageLang38) link.search = '?lang=' + encodeURIComponent(window.pageLang38);
  const label = document.createElement('label');
  const name = document.createElement('span');
  name.textContent = info.querySelector('b').textContent;
  const source = document.createElement('input');
  source.type = 'hidden';
  source.value = products[key] + ' - ' + record.href;
  label.append(name, source);
  info.querySelector('b').replaceWith(label);
  info.hidden = false;
})();
