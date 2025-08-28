
let LANG='en';
const $=s=>document.querySelector(s);
async function boot(){
  const cfg=await fetch('data/config.json').then(r=>r.json());
  const pv=await fetch('data/providers.json').then(r=>r.json());
  renderHeader(cfg); renderHero(cfg); renderGrid(pv); bindSearch(pv);
}
function setLang(l){LANG=l; boot();}
function renderHeader(cfg){
  $('.header').innerHTML=`
    <div class="brand"><img src="assets/logo.svg" height="40"><div><div style="font-weight:800;letter-spacing:.3px">${cfg.brand_name}</div><div class="small">${LANG==='fr'?cfg.tagline_fr:cfg.tagline_en}</div></div></div>
    <div class="topnav">
      <a href="pages/disclosure.html">${LANG==='fr'?'Mentions':'Disclosure'}</a>
      <a href="pages/privacy.html">${LANG==='fr'?'Confidentialité':'Privacy'}</a>
      <a href="pages/terms.html">${LANG==='fr'?'Conditions':'Terms'}</a>
      <a href="pages/contact.html">Contact</a>
      <a href="#" onclick="setLang('en');return false;">EN</a> | <a href="#" onclick="setLang('fr');return false;">FR</a>
    </div>`;
}
function renderHero(cfg){
  $('.hero').innerHTML=`
    <h1>${LANG==='fr'?'Comparatif & Offres VPN':'VPN Deals & Comparison'}</h1>
    <p>${LANG==='fr'?cfg.tagline_fr:cfg.tagline_en}</p>
    <input id="q" class="search" placeholder="${LANG==='fr'?'Rechercher (ex: streaming, illimités)':'Search (e.g. streaming, unlimited)'}">
    <div class="badges"><span class="badge">Affiliate‑ready</span><span class="badge">Bilingual</span><span class="badge">No cookies</span></div>
    <p class="small">${LANG==='fr'?'Transparence : certains liens sont affiliés. Nous pouvons être rémunérés.':'Transparency: some links are affiliate. We may earn a commission.'}</p>`;
}
function card(p){
  const feats=(LANG==='fr'?p.features_fr:p.features_en).map(x=>'<li>'+x+'</li>').join('');
  const tags=(p.tags||[]).map(t=>'<span class="tag">'+t+'</span>').join('');
  const plans=(p.plans||[]).map(pl=>'<tr><td>'+pl[0]+'</td><td>'+pl[1]+'</td></tr>').join('');
  const btn=(LANG==='fr'?'Obtenir ':'Get ')+p.name;
  return `<div class="card"><h3>${p.name}</h3><div>${tags}</div><ul class="features">${feats}</ul><table class="table"><tbody>${plans}</tbody></table><a class="cta" target="_blank" rel="nofollow sponsored" href="${p.affiliate_link}">${btn}</a></div>`;
}
function renderGrid(pv){$('.grid').innerHTML=pv.map(card).join('');}
function bindSearch(pv){const q=$('#q'); q.addEventListener('input',()=>{const t=q.value.toLowerCase(); const f=pv.filter(p=>p.name.toLowerCase().includes(t)||(p.features_en+' '+p.features_fr).toLowerCase().includes(t)||(p.tags||[]).join(' ').toLowerCase().includes(t)); renderGrid(f);});}
window.addEventListener('DOMContentLoaded',()=>{
  document.body.innerHTML=`<div class="container"><div class="header"></div><div class="hero"></div><div class="grid"></div><div class="footer small">&copy; ${new Date().getFullYear()} ${'Privaseek'}</div></div>`;
  boot();
});
