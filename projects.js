// Idea bank. Each idea: [name, what it is, level 1-3, cost low, cost high, board, flags]
// flags: s = needs soldering, p = benefits from a 3D printer
const CATS=[
['Gadgets and clocks','Small, useful, finished in a weekend. The best place to start.','',[
['Wi-Fi clock','Sets itself from the internet and never needs adjusting.',1,10,25,'Wi-Fi board','p'],
['Sunrise alarm clock','Brightens slowly before the alarm, with a big button to silence it.',2,25,50,'Wi-Fi board','sp'],
['Desk dashboard','Weather, calendar and sports scores on a small touchscreen.',1,15,30,'Board with a screen','p'],
['E-paper weather sign','Runs for months on a battery and looks like a printed card.',2,35,70,'Wi-Fi board','sp'],
['Smartwatch','Your own watch face and apps in a printed case.',3,35,70,'Thumb-size board','sp'],
['Shortcut keypad','Nine programmable keys for games, editing or video calls.',2,20,45,'Bare-bones board','sp'],
['Pomodoro timer cube','Turn it on its side to start a 25-minute timer.',2,15,30,'Thumb-size board','sp']]],
['Home sensing','Learn what your house is doing.','',[
['Room comfort sensor','Temperature and humidity on a web page you can open on a phone.',1,10,25,'Wi-Fi board','p'],
['Whole-house sensor array','One in each room, all reporting to a single chart.',2,50,120,'Wi-Fi board','p'],
['Stuffy air monitor','Carbon dioxide display that says when to open a window.',1,20,40,'Wi-Fi board','p'],
['Water leak alarm','Sits by the water heater and messages your phone.',1,12,25,'Wi-Fi board','p'],
['Mailbox alert','Tells you when the mail arrives.',2,20,40,'Long-range radio board','sp'],
['Laundry notifier','Feels the vibration stop and announces that the load is done.',1,10,20,'Wi-Fi board','p'],
['Freezer guard','Warns when the temperature climbs before food thaws.',1,10,20,'Wi-Fi board','']]],
['Smart home','Devices that work without a company\'s cloud account. Most connect to Home Assistant, a free hub that runs on a small computer.','Keep to low-voltage circuits. Switch household current with certified plugs and relays. For a thermostat, keep the original one in place as a backup, since a software crash should never mean frozen pipes.',[
['Smart thermostat display','Shows and sets temperature through a certified thermostat you already own.',2,25,60,'Board with a screen','p'],
['Lights that know you are there','Presence radar keeps lights on while you read.',2,12,30,'Wi-Fi board','p'],
['Garage door monitor','Reports open or closed and can press the opener\'s button.',2,15,35,'Wi-Fi board','p'],
['Motorized blinds','A small motor turns the existing wand at sunrise.',2,25,50,'Wi-Fi board','sp'],
['Wall control panel','A touchscreen with buttons for lights, music and scenes.',2,20,60,'Board with a screen','p'],
['Private voice assistant','Listens and answers using a computer in your house.',3,30,80,'Wi-Fi board (S3)','sp'],
['Universal remote','Learns infrared codes and controls TVs and air conditioners.',1,10,20,'Wi-Fi board','p'],
['Battery button','One press for "good night", lasting a year on a small battery.',2,10,25,'Smart-home mesh board','sp']]],
['Robots','Things that drive, walk and balance.','',[
['Obstacle-avoiding car','Two wheels, a distance sensor, and simple decisions.',1,30,60,'Wi-Fi board','p'],
['Phone-controlled rover','Drive it from a web page with a live camera view.',2,35,80,'Wi-Fi board with camera','p'],
['Line follower','Chases a strip of black tape. Great for races.',1,30,55,'Learning board','p'],
['Self-balancing robot','Stands on two wheels and recovers from a push.',3,45,100,'Wi-Fi board','sp'],
['Robot arm','Four joints, a gripper, and recorded movements.',2,35,90,'Wi-Fi board','p'],
['Walking spider','Four or six legs with up to 18 servos moving together.',3,60,150,'Wi-Fi board','sp'],
['Maze solver','Maps a maze, then runs the fastest route.',3,45,110,'Motor and control board','sp'],
['Room-mapping robot','Uses a spinning laser to draw a floor plan.',3,150,350,'Single-board computer','sp']]],
['Drones, planes and fast things','Flying things take more parts, more patience and a few laws.','<a href="https://www.faa.gov/uas/recreational_flyers">FAA rules</a> for fun flying: pass the free TRUST test, stay below 400 feet and in sight, and register any drone of 250 grams (0.55 lb) or more, which must also broadcast Remote ID. Aim to build under 250 grams. New foreign-made drones and key parts also face <a href="https://jrupprechtlaw.com/fcc-drones-covered-list/">US import limits</a> that changed several times in 2026, so check stock before planning around a part. Remove propellers for every bench test.',[
['Tiny indoor drone','A palm-size flyer with guarded propellers.',2,60,130,'Motor and control board','s'],
['Camera racing drone','Built from parts and flown through goggles.',3,250,600,'Motor and control board','sp'],
['Foam glider with motor','Cheap, slow, and survives crashes.',2,50,120,'Wi-Fi board','sp'],
['Remote-control car from scratch','Printed chassis with your own radio link.',2,50,120,'Wi-Fi board','sp'],
['Model rocket altimeter','Records height and speed to a memory card.',2,20,45,'Thumb-size board','s'],
['Remote-control boat','A forgiving first vehicle, as long as the box is sealed.',2,35,80,'Wi-Fi board','sp']]],
['Toys and games','For playing with, and for giving away.','Keep coin cells behind a screw in anything a small child could reach.',[
['Reaction game','First to hit the button when the light changes.',1,8,20,'Learning board','p'],
['Pocket game console','Write your own games and play them on a small screen.',2,20,45,'Bare-bones board','sp'],
['Retro arcade cabinet','Classic controls around a small computer.',2,90,220,'Single-board computer','p'],
['Laser tag set','Infrared blasters with score, sound and lives.',3,40,100,'Wi-Fi board','sp'],
['Animated creature','Eyes that follow you and a mouth that moves.',2,25,60,'Wi-Fi board','p'],
['Escape-room props','Hidden switches, magnetic locks, and countdowns.',2,25,80,'Wi-Fi board','p'],
['Electronic dice','Shake to roll, with a light show on a 20.',1,10,22,'Thumb-size board','sp'],
['Smart chessboard','Senses each piece and lights up legal moves.',3,60,150,'Wi-Fi board','sp']]],
['Light and art','The fastest route to something people stop and look at.','',[
['Color lamp with printed shade','Hundreds of free patterns using WLED, with no code required.',1,20,40,'Wi-Fi board','p'],
['Music-reactive light strip','Listens to the room and moves with the beat.',1,25,45,'Wi-Fi board','p'],
['LED matrix display','A grid of lights for pixel art and scrolling text.',2,25,70,'Wi-Fi board','sp'],
['Infinity mirror','A glowing tunnel that appears to go on forever.',2,30,60,'Wi-Fi board','sp'],
['Pen plotter','Draws your code on paper with a real pen.',3,60,150,'Learning board','p'],
['Kinetic sand table','A hidden magnet rolls a steel ball through sand in patterns.',3,120,350,'Wi-Fi board','sp'],
['Light-up costume','Programmable lights sewn or glued into clothing.',2,25,60,'Thumb-size board','sp'],
['Split-flap display','Letters that clatter into place like an old airport sign.',3,80,250,'Wi-Fi board','sp']]],
['Music and audio','Needs better parts than most, and pays it back.','',[
['Touch piano','Keys made of foil, fruit or copper tape.',1,10,20,'Wi-Fi board',''],
['Internet radio','A knob, a speaker and stations from anywhere.',2,25,50,'Wi-Fi board','sp'],
['Synthesizer','Knobs that shape the sound you are playing.',3,45,120,'Very fast microcontroller','sp'],
['Guitar effects pedal','Digital delay, echo and distortion.',3,50,110,'Very fast microcontroller','s'],
['Kids\' music box','Tap a card or figure and its album plays.',2,25,50,'Wi-Fi board','sp'],
['Whole-house speaker','A small amplifier that joins synchronized music.',2,35,90,'Wi-Fi board','sp']]],
['Internet and security tools','Learn how networks work by watching your own.','Test only networks and devices you own, or have written permission to test. Knocking other people off Wi-Fi is illegal in the US: the <a href="https://docs.fcc.gov/public/attachments/DA-15-113A1_Rcd.pdf">FCC treats blocking Wi-Fi</a> as a violation of federal law, and that includes "deauth" gadgets used in public.',[
['Wi-Fi scanner','Lists nearby networks with signal strength and channel.',1,10,20,'Board with a screen',''],
['Signal strength map','Walk the house and chart the dead spots.',1,12,25,'Wi-Fi board','p'],
['Ad and tracker blocker','Pi-hole filters ads for every device in the house.',1,35,70,'Single-board computer',''],
['New device alarm','Lights up when an unknown gadget joins your network.',2,15,40,'Wi-Fi board','p'],
['Two-factor code display','Shows login codes on a device that stays offline.',2,15,30,'Board with a screen','p'],
['Tracker detector','Notices a Bluetooth tag that keeps following you.',2,10,25,'Wi-Fi board','p'],
['Decoy server','Pretends to be a weak computer and logs who tries it. Keep it on a separate network.',3,35,80,'Single-board computer','']]],
['Radio and off-grid','Communicate without the internet.','',[
['Text messenger with no phone service','Meshtastic radios pass messages between each other for miles. Build two.',1,25,70,'Long-range radio board','p'],
['Solar relay on the roof','Extends the range of that network.',2,45,100,'Long-range radio board','sp'],
['Airplane tracker','Receives position signals from overhead flights and maps them.',1,60,110,'Single-board computer','p'],
['Satellite picture receiver','Catches weather images from orbit with a homemade antenna.',3,70,160,'Single-board computer','sp'],
['Family locator for hikes','GPS positions shared over long-range radio.',2,70,140,'Long-range radio board','p']]],
['Garden, pets and outdoors','Low voltage, slow-moving, and forgiving of mistakes.','',[
['Plant thirst meter','A face that frowns when the soil is dry.',1,10,22,'Wi-Fi board','p'],
['Automatic watering','A pump and a moisture probe for each pot.',2,25,60,'Wi-Fi board','p'],
['Weather station','Wind, rain and temperature on your own web page.',2,45,120,'Wi-Fi board','sp'],
['Bird feeder camera','Photographs visitors and names the species.',3,70,160,'Single-board computer','p'],
['Pet feeder','Measured portions on a schedule.',2,30,70,'Wi-Fi board','p'],
['Aquarium monitor','Temperature alarm and a timed light.',2,20,50,'Wi-Fi board','p']]],
['Workshop and 3D printing','Tools that make the next project easier.','',[
['Printer status light','Glows by progress and turns red on failure.',1,15,30,'Wi-Fi board','p'],
['Filament dry box monitor','Humidity readout for stored plastic.',1,8,18,'Wi-Fi board','p'],
['Filament scale','Shows how many grams are left on the spool.',2,12,30,'Wi-Fi board','sp'],
['Time-lapse camera','Takes one picture per layer and makes a video.',2,10,30,'Wi-Fi board with camera','p'],
['Solder fume fan','A filter, a fan and a speed knob.',1,20,40,'None or learning board','sp'],
['Motorized camera slider','Smooth moving shots for filming your builds.',2,50,110,'Wi-Fi board','sp']]],
['Cameras and machine learning','Projects that recognize what they see or hear.','Tell people when a camera is running, and keep the video at home.',[
['Gesture wand','Learns a motion you record and triggers an action.',2,12,30,'Thumb-size board','sp'],
['Object sorter','Separates candy or bricks by color.',2,40,90,'Single-board computer','p'],
['Doorbell camera','Streams video to your own hub.',2,15,45,'Wi-Fi board with camera','p'],
['Pet identifier','Knows which cat is at the bowl.',3,60,150,'Single-board computer','p'],
['Self-driving model car','Learns to follow a track by watching you drive.',3,150,600,'Single-board or AI computer','p']]]];
{let fav={};try{fav=JSON.parse(localStorage.getItem('bench-short')||'{}')||{}}catch(e){}
const on=id=>$('#'+id).getAttribute('aria-pressed')==='true',LV=['','Weekend','Project','Challenge'];
const draw=()=>{const q=$('#q').value.trim().toLowerCase(),lv=+$('#lv').value,mx=+$('#mx').value;let n=0;
$('#list').innerHTML=CATS.map(([c,d,w,l])=>{const k=l.filter(i=>(!q||(c+i[0]+i[1]+i[5]).toLowerCase().includes(q))&&(!lv||i[2]===lv)&&i[3]<mx&&(mx>999||i[4]<=mx)&&(!on('ns')||!i[6].includes('s'))&&(!on('pr')||i[6].includes('p'))&&(!on('st')||fav[i[0]]));n+=k.length;
return k.length?`<section><h2>${c}</h2><p>${d}</p>${w?`<div class="note"><p>${w}</p></div>`:''}<div class="ideas">${k.map(i=>`<article class="idea" data-i="${i[0].replace(/"/g,'')}"><div><h3>${i[0]}</h3><p>${i[1]}</p><p class="meta">${LV[i[2]]} · ≈ $${i[3]} to $${i[4]} · ${i[5]}${i[6].includes('s')?' · soldering':''}${i[6].includes('p')?' · 3D printed parts':''}</p></div><button aria-pressed="${!!fav[i[0]]}" aria-label="Shortlist ${i[0]}">${fav[i[0]]?'★':'☆'}</button></article>`).join('')}</div></section>`:''}).join('');
const all=CATS.reduce((a,c)=>a+c[3].length,0);$('#count').textContent=n?`Showing ${n} of ${all} ideas.`:on('st')&&!Object.keys(fav).length?'Your shortlist is empty. Tap a star on any idea to add it.':'Nothing matches. Loosen a filter.'};
$('#list').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.closest('.idea').querySelector('h3').textContent;if(fav[k])delete fav[k];else fav[k]=1;try{localStorage.setItem('bench-short',JSON.stringify(fav))}catch(e){}
if(on('st'))draw();else{b.setAttribute('aria-pressed',!!fav[k]);b.textContent=fav[k]?'★':'☆'}});
['q','lv','mx'].forEach(i=>$('#'+i).addEventListener('input',draw));
['ns','pr','st'].forEach(i=>$('#'+i).addEventListener('click',e=>{e.target.setAttribute('aria-pressed',!on(i));draw()}));
$('#sur').addEventListener('click',()=>{document.querySelectorAll('.idea').forEach(x=>x.style.background='');const a=[...document.querySelectorAll('.idea')];if(!a.length)return;const x=a[Math.random()*a.length|0];x.style.background='var(--tint)';x.scrollIntoView({block:'center'})});
draw()}
