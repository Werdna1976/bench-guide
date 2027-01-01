// Photos from Wikimedia Commons: [title, caption, author, license, license link, Commons page]
const PHOTOS={
 "holder": [
  "Iron in its stand",
  "The coil guards the hot end. The sponge wipes the tip.",
  "Bgrimer",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "https://commons.wikimedia.org/wiki/File:Soldering_iron_in_holder.jpg"
 ],
 "hakko": [
  "Bench station",
  "Base with a temperature dial, iron and stand.",
  "Zuzu",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "https://commons.wikimedia.org/wiki/File:Hakko_936_soldering_station_complete.jpeg"
 ],
 "multi": [
  "Inside solder wire",
  "Cut end, magnified. The channels hold flux.",
  "inductiveload",
  "Public domain",
  "",
  "https://commons.wikimedia.org/wiki/File:Multicore_Solder.jpg"
 ],
 "cutter": [
  "Flush cutters",
  "For trimming leads close to the board.",
  "Twotonetoo",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:Flush_cutting_wire_cutters.jpg"
 ],
 "wick": [
  "Solder wick",
  "Copper braid that soaks up melted solder.",
  "Volker Urban alias Inschanör edited and converted by Afrank99",
  "CC BY-SA 3.0",
  "http://creativecommons.org/licenses/by-sa/3.0/",
  "https://commons.wikimedia.org/wiki/File:Solder_wick_rolled.jpg"
 ],
 "sucker": [
  "Solder pump",
  "A spring-loaded vacuum for clearing joints.",
  "Hugo",
  "Public domain",
  "",
  "https://commons.wikimedia.org/wiki/File:Solder_sucker2.JPG"
 ],
 "dmm": [
  "Multimeter",
  "A basic manual type. Auto-ranging ones have fewer dial positions.",
  "Cjp24",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "https://commons.wikimedia.org/wiki/File:Digital_multimeter.jpg"
 ],
 "psu": [
  "Bench power supply",
  "Set the voltage and a current limit.",
  "Derrick Parker",
  "CC0",
  "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "https://commons.wikimedia.org/wiki/File:Bench_power_supply.jpg"
 ],
 "rigol": [
  "Oscilloscope",
  "Draws voltage over time.",
  "Draconichiaro",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:RIGOL_DS1054Z_Digital_Storage_Oscilloscope.jpg"
 ],
 "bench": [
  "A real hobby bench",
  "Small, busy, and it works.",
  "James Bastow",
  "CC BY-SA 2.0",
  "https://creativecommons.org/licenses/by-sa/2.0",
  "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
 ],
 "uno": [
  "Learning board",
  "Sockets along both edges take jumper wires.",
  "Creative Tools",
  "CC BY 2.0",
  "https://creativecommons.org/licenses/by/2.0",
  "https://commons.wikimedia.org/wiki/File:Arduino-uno-perspective.jpg"
 ],
 "pi": [
  "Single-board computer",
  "Full-size USB and network ports on the right.",
  "Laserlicht",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Top.jpg"
 ],
 "esp": [
  "Wi-Fi board",
  "The bare end past the metal can is the antenna. Keep metal away from it.",
  "Ubahnverleih",
  "CC0",
  "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "https://commons.wikimedia.org/wiki/File:ESP32_Espressif_ESP-WROOM-32_Dev_Board.jpg"
 ],
 "c6": [
  "Smart-home mesh board",
  "The metal can covers the radio, as on most Wi-Fi boards.",
  "Popolon",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "https://commons.wikimedia.org/wiki/File:RISC-V_ESP32-C6-WROOM-1.devboard.jpg"
 ],
 "pm": [
  "Breadboard stage",
  "A Wi-Fi board and small screen, with a USB meter showing power use.",
  "King of Pwnt",
  "CC0",
  "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "https://commons.wikimedia.org/wiki/File:ESP32_SH1106_Power-Meter_01.jpg"
 ],
 "perf": [
  "Soldered stage",
  "Parts moved to perfboard.",
  "Retired electrician",
  "CC0",
  "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "https://commons.wikimedia.org/wiki/File:Hitachi_HA12157_Dolby_B-C_IC_on_a_perfboard.jpg"
 ]
};
{const credit=p=>`${p[2]}, ${p[4]?`<a href="${p[4]}">${p[3]}</a>`:p[3]}, <a href="${p[5]}">source</a>`;
for(const g of document.querySelectorAll('[data-photos]')){const ks=g.dataset.photos.split(' ').filter(k=>PHOTOS[k]);if(ks.length<2){g.closest('section').hidden=true;continue}
g.innerHTML=ks.map(k=>`<figure><img class="fit" loading="lazy" src="photos/${k}.jpg" alt="${PHOTOS[k][0]}"><figcaption><strong>${PHOTOS[k][0]}</strong><br>${PHOTOS[k][1]}<small>Photo: ${credit(PHOTOS[k])}</small></figcaption></figure>`).join('')}
const u=$('#ph');if(u)u.innerHTML=Object.values(PHOTOS).map(p=>`<li>${p[0]}: ${credit(p)}</li>`).join('')}
