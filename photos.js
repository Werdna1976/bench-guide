// Photos from Wikimedia Commons: [title, caption, author, license, license link, Commons page]
const PHOTOS={
 "good": [
  "Good joint",
  "A smooth cone that wets both metals.",
  "Tlapicka",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "https://commons.wikimedia.org/wiki/File:Soldering-PCB-good.jpg"
 ],
 "holder": [
  "Iron in its stand",
  "The coil guards the hot end. The sponge wipes the tip.",
  "Bgrimer",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "https://commons.wikimedia.org/wiki/File:Soldering_iron_in_holder.jpg"
 ],
 "dmm": [
  "Multimeter",
  "A basic manual type. Auto-ranging ones have fewer dial positions.",
  "Cjp24",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "https://commons.wikimedia.org/wiki/File:Digital_multimeter.jpg"
 ],
 "c6": [
  "Smart-home mesh board",
  "Same layout with newer radios.",
  "Popolon",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:RISC-V_ESP32-C6-WROOM-1.devboard.jpg"
 ]
};
{const credit=p=>`${p[2]}, ${p[4]?`<a href="${p[4]}">${p[3]}</a>`:p[3]}, <a href="${p[5]}">source</a>`;
for(const g of document.querySelectorAll('[data-photos]')){const ks=g.dataset.photos.split(' ').filter(k=>PHOTOS[k]);if(ks.length<2){g.closest('section').hidden=true;continue}
g.innerHTML=ks.map(k=>`<figure><img class="fit" loading="lazy" src="photos/${k}.jpg" alt="${PHOTOS[k][0]}"><figcaption><strong>${PHOTOS[k][0]}</strong><br>${PHOTOS[k][1]}<small>Photo: ${credit(PHOTOS[k])}</small></figcaption></figure>`).join('')}
const u=$('#ph');if(u)u.innerHTML=Object.values(PHOTOS).map(p=>`<li>${p[0]}: ${credit(p)}</li>`).join('')}
