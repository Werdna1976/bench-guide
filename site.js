// Shared header, footer and helpers. Every page loads this file first.
const PAGES=[['boards','Boards'],['sensors','Sensors'],['power','Power'],['parts','Other parts'],['lab','Home lab'],['prototype','Prototyping'],['solder','Soldering'],['projects','Project ideas']];
const here=(location.pathname.split('/').pop()||'index').replace('.html','');
const $=(q,e=document)=>e.querySelector(q);
document.body.insertAdjacentHTML('afterbegin',`<a class="skip" href="#main">Skip to content</a><nav id="top" aria-label="Main"><div class="wrap"><a class="home" href="index.html">Bench Guide</a>${PAGES.map(([f,t])=>`<a href="${f}.html"${f===here?' aria-current="page"':''}>${t}</a>`).join('')}</div></nav>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><p>US prices in dollars, checked January 1, 2027. A ≈ marks a ballpark figure from general experience, not a price looked up that day. Price sources are on <a href="credits.html">Sources and credits</a>.</p></div></footer>`);
// pic('uno',2.2,'caption') draws a part at 2.2 pixels per millimeter
const pic=(k,s,cap='')=>{const[w,h]=DIMS[k];return`<figure><img src="parts/${k}.svg" width="${Math.round(w*s)}" height="${Math.round(h*s)}" alt="${cap||''}">${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`};
const mat=(items,s)=>`<div class="mat" style="--s:${s}">${items.map(([k,c])=>pic(k,s,c)).join('')}</div>`;
const usd=n=>n<1?'$'+n.toFixed(2):'$'+n;
const money=(lo,hi,est)=>(est?'≈ ':'')+(lo===hi?usd(lo):`${usd(lo)} to ${usd(hi)}`);
// Cards used on the sensor, power and parts pages
const card=(c,s)=>`<article class="card">${mat([].concat(c.k).map(k=>[k]),s)}<h3>${c.n}</h3><p class="price">${money(c.lo,c.hi,c.est)}</p><p>${c.t}</p>${c.tip?`<p><strong>Know first:</strong> ${c.tip}</p>`:''}</article>`;
const cards=(id,list,s)=>$(id).innerHTML=list.map(c=>card(c,s)).join('');
for(const t of document.querySelectorAll('table'))for(const r of t.querySelectorAll('tbody tr'))[...r.cells].forEach((c,i)=>i&&(c.dataset.l=t.tHead.rows[0].cells[i].textContent));
