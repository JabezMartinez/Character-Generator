const D={
first:{m:["Aldric","Bram","Caspian","Dorian","Elias","Fenn","Gideon","Hale","Ivo","Jasper","Kael","Lucan","Mateo","Nikolai","Orin","Pietro"],
f:["Adela","Briar","Cordelia","Dara","Elara","Freya","Greta","Hana","Isolde","Junia","Kira","Lyra","Mira","Nadia","Odessa","Petra"],
n:["Arden","Blair","Cass","Devon","Ember","Finley","Gray","Harper","Indigo","Jules","Kai","Lior","Morgan","Onyx","Quinn","Rowan"]},
last:{
fantasy:["Ashgrove","Blackthorn","Cinderfell","Dawnwhistle","Emberlock","Frostmere","Greywind","Hollowbrook","Ironvale","Moonsorrow","Nightbloom","Oakenshield","Stormcaller","Wyrmwood"],
scifi:["Voss","Kade","Okonkwo","Reyes","Zhao","Halvorsen","Nakamura","Quill","Sato","Tarkovsky","Ibarra","Draven","Moreau","Lindqvist"],
modern:["Alvarez","Bennett","Castillo","Delaney","Ellis","Fitzgerald","Garcia","Hughes","Ibrahim","Jensen","Kowalski","Lopez","Murphy","Patel"]},
job:{
fantasy:["blacksmith","wandering bard","disgraced knight","herbalist","royal spy","dragon hunter","hedge wizard","tavern keeper","grave warden","cartographer"],
scifi:["freighter pilot","salvage engineer","station medic","rogue hacker","bounty hunter","xenobiologist","fleet deserter","android mechanic","smuggler","colony surveyor"],
modern:["night-shift nurse","freelance journalist","detective","barista","high school teacher","private chef","locksmith","street photographer","paramedic","antique dealer"]},
place:{
fantasy:["a frozen mountain hold","a river-market town","the Sunken Kingdom","a hidden forest village","a crumbling border fort","the salt flats of the south","a floating monastery","a plague-emptied city","an island of storm-priests","a caravan that never stopped moving"],
scifi:["a mining moon","an orbital slum ring","a terraformed desert world","a derelict generation ship","a neon megacity","a frontier colony","a research station at the edge of known space","a flooded old Earth","a corporate arcology","a rogue asteroid habitat"],
modern:["a small coastal town","a crowded city tenement","a quiet farming community","a rain-soaked port city","a suburban cul-de-sac","a mountain resort town","an old industrial neighborhood","a college town","a desert highway stop","a high-rise in the capital"]},
event:{
fantasy:["a dying stranger pressed a cursed amulet into {p} hands","{p} village burned and only {n} was left to tell of it","an old rival returned wearing a crown","a prophecy named {o} in a language no one remembered","{s} woke with a mark that glowed in the dark","a talking raven delivered a debt {p} family never paid","{p} master was framed for murdering the king","a gate in the old ruins opened for the first time in a thousand years","{s} won a contest {s} never entered","a stolen relic turned up in {p} bag"],
scifi:["a distress signal arrived from a ship lost for decades","{p} memory was wiped, leaving only one coordinate","the corporation that owned {p} contract collapsed overnight","{s} found a sealed cargo crate that was breathing","an AI began leaving {o} anonymous warnings","{p} supposedly dead twin walked back into {p} life","a jump gate misfired and stranded {o} light-years from home","{s} uncovered logs proving the colony was never meant to survive","a stranger offered {o} a fortune to forget a single face","{p} implant started receiving messages from the future"],
modern:["an unsigned letter arrived with a key and an address","{p} best friend vanished without a trace","{s} witnessed something {s} was never meant to see","a long-lost relative left {o} an inheritance with strings attached","{p} small lie snowballed into a full-blown scandal","{s} found a phone that wasn’t {p}, buzzing with unread messages","a storm knocked out the power and exposed a hidden room","{p} old life caught up with {o} at a traffic light","{s} was offered a job that seemed too good to be true","a stranger on a train whispered {p} real name"]},
child:["in near poverty, learning to stretch every coin","under a strict grandparent who trusted no one","as the quiet one in a loud, loving family","moving constantly, never staying long enough to belong","as a prodigy burdened by everyone’s expectations","in the shadow of a famous older sibling","surrounded by books, secrets, and few friends","in comfortable wealth that hid a cold home","as a troublemaker who always landed on {p} feet","with a mentor who taught {o} everything and then vanished"],
when:["Not long ago,","Last winter,","Three years ago,","One quiet evening,","Just before dawn one day,","After years of nothing happening,"],
goal:["clear {p} name","find the truth behind it all","protect the one person left who matters","earn a place worthy of {p} family’s memory","pay back an enormous debt","disappear and start over","take down the people responsible","prove everyone wrong","find a home that feels safe","learn who {s} really {is}"],
trait:["stubborn","curious","sharp-tongued","fiercely loyal","reckless","patient","charming","suspicious","soft-hearted","ambitious","witty","stoic","superstitious","generous","calculating","restless","honest to a fault","dramatic","resourceful","melancholy"],
flaw:["grudges that last for years","a gambling streak","humor used as armor","refusing help","reflexive lying","chronic insomnia","commitment issues","needing to be right","giving too much too fast","fear of being forgotten"],
secret:["{p} real name isn’t the one in the records","{s} once abandoned someone who trusted {o}","{s} knows who is truly behind everything","a letter meant for a dead person sits unopened in {p} pocket","{s} caused the very disaster that made {o} who {s} {is} today","{p} greatest enemy is secretly {p} closest relative","{s} {has} never told anyone the truth about that night","someone close to {o} is feeding information to the other side","{s} {is} not nearly as brave as everyone believes","{s} {has} one forbidden talent no one knows about"],
end:["Whatever comes next, {n} won’t be walking away unchanged.","The only question left is who {n} will have to become.","Every choice from here on has a price, and {n} {is} running out of time to pay it.","{n} {has} a plan, but plans have a way of breaking at the worst moment.","Allies are rare now, and {n} will have to decide who deserves the truth."]};
D.last.c18=["Ashworth","Beaumont","Carrington","Delacroix","Fairfax","Grimaldi","Hargreaves","Lancaster","Montagu","Pemberton","Rousseau","Sinclair","Thornbury","Villiers"];
D.last.c19=["Ashcombe","Blackwood","Carlisle","Dunmore","Ellsworth","Fairbanks","Gladstone","Holloway","Kensington","Livingstone","Marlowe","Northcott","Prescott","Whitfield"];
D.job.c18=["privateer captain","court physician","powdered-wig lawyer","coffeehouse printer","highway robber","colonial planter","governess","naval surgeon","clockmaker","spy for the crown"];
D.job.c19=["railway engineer","gold prospector","consulting detective","factory-town doctor","steamship stoker","lamplighter","war correspondent","frontier marshal","mill worker turned organizer","museum curator"];
D.place.c18=["a Georgian London townhouse","a Caribbean sugar island","a back corridor of Versailles","a Boston harbor tavern","a Scottish highland estate","a bustling Paris salon","a Venetian canal house","a frontier fort in the colonies","a Dutch trading port","a country manor in Yorkshire"];
D.place.c19=["a smoky industrial city","a gold-rush boomtown","a Victorian manor on the moors","a steamship crossing the Atlantic","a crowded immigrant tenement","a frontier railroad camp","a cobbled London alley","a plantation town after the war","a mining village in the valleys","a grand hotel in a spa town"];
D.event.c18=["a sealed letter bearing a royal crest arrived at {p} door","{p} ship was seized in the night by a rival crew","a duel over a forgotten insult was demanded of {o}","{s} was handed a ledger that named half the aristocracy as traitors","a masked stranger at a ball slipped a key into {p} glove","{p} patron died suddenly and left {o} the blame","a smuggler’s map was found sewn inside {p} coat","{s} was mistaken for a long-lost heir","word spread that a revolution was coming, and {n} knew the leaders","an old debt was called in by a man with no mercy"];
D.event.c19=["a telegram arrived with news that changed everything","{s} survived a train wreck that was no accident","a stranger sold {o} a map to a vein of gold","{p} employer was found dead, and {n} was the last one seen in the room","a factory fire revealed what the owners had been hiding","{s} discovered {p} name in a ledger of the dead","a traveling showman offered {o} a fortune for one secret","{p} letters home began coming back unopened","a gas leak exposed a hidden room beneath the old mill","an old war comrade appeared at {p} door, hunted and desperate"];
D.stakes={
  epic:["The fate of whole nations hangs on what {n} does next.","Kingdoms, armies and old powers are drawn in {p} wake.","History itself will remember how {n} answers.","Empires will rise or fall on this single choice."],
  drama:["Old loyalties and family ties begin to crack under the strain.","Every conversation now carries a hidden price.","The people {n} loves most are the first to feel the damage.","Pride, guilt and love pull {o} in three directions at once."],
  action:["Pursuers are already closing in, and there is no time to rest.","One wrong move means a fight {n} cannot walk away from.","Doors are kicked in, deals go bad, and the chase never lets up.","{n} has until midnight to act, and everyone is armed."]};
D.end={
  drama:D.end,
  epic:["Whatever comes next, {n} will be remembered long after the last battle ends.","The road ahead is long, and {n} must become a legend to survive it.","Allies from every corner of the world will have to answer {p} call.","{n} stands at the edge of a new age, and the world is waiting to see which way {s} will jump.","The final reckoning is coming, and {n} will meet it head on."],
  action:["{n} grabs what {s} can carry, steps out, and does not look back.","It ends in a chase, a brawl, or a bargain, and {n} {is} ready for all three.","{n} {has} one shot at this, and {s} {is} not about to waste it.","Fast, loud and out of options, {n} runs straight at the problem.","By dawn, {n} will either be free or finished."]};
D.last.ancient=["Aurelius","Cassius","Demetrios","Hadrianus","Kallias","Marcellus","Nikephoros","Octavius","Philon","Seneca","Theron","Valerius","Xanthos","Zosimos"];
D.last.medieval=["Ashby","Blackmore","Carrow","Dunstan","Everard","Fitzalan","Grey","Hawthorne","Kingsley","Langdon","Mortimer","Redmayne","Thornfield","Wexford"];
D.last.renaissance=["Brunelli","Contarini","Donati","Falconieri","Gallo","Lombardi","Moretti","Orsini","Piccolomini","Rossi","Santoro","Tornabuoni","Vesconti","Zanetti"];
D.job.ancient=["gladiator","temple scribe","legion centurion","olive merchant","royal embalmer","temple oracle","bronze smith","trireme oarmaster","senate courier","court astronomer"];
D.job.medieval=["wandering monk","castle blacksmith","village healer","knight errant","traveling minstrel","falconer","cathedral stonemason","border scout","royal tax collector","monastery scribe"];
D.job.renaissance=["court painter","merchant banker","printer","alchemist","astronomer","ship navigator","sculptor","court musician","fencing master","apothecary"];
D.place.ancient=["a marble-columned Roman villa","the docks of Alexandria","a hill fort on the edge of the empire","a bustling Athenian agora","a desert caravan stop on the Silk Road","a temple on the Nile","the walls of Babylon","a gladiator school in Capua","a Carthaginian harbor","a sacred grove at Delphi"];
D.place.medieval=["a drafty stone castle","a walled market town","a remote abbey in the hills","a muddy farming village","a besieged border keep","a pilgrim road through the forest","a bustling river port","a mountain monastery","a crusader camp in the desert","a fishing village on the northern coast"];
D.place.renaissance=["a Florentine workshop","a Venetian palazzo","a bustling printing house","a ship bound for the New World","a papal court in Rome","a university town in northern Italy","a Flemish merchant city","a Spanish port city","a princely garden of curiosities","a candlelit anatomy theater"];
D.event.ancient=["an oracle spoke {p} name aloud on the temple steps","{p} legion was ordered to march on {p} own hometown","a senator was poisoned at a banquet where {n} was serving","{s} found a scroll that rewrote a famous victory","a plague closed the city gates with {o} on the wrong side","{p} master freed {o} on the day before a war began","a comet crossed the sky, and the priests blamed {o}","a rival claimed the lands {p} family had held for generations","{s} won a chariot race that had been fixed against {o}","a stranger arrived by ship carrying a token only {n} could recognize"];
D.event.medieval=["a plague ship docked in the harbor, and {n} saw it first","the lord of the manor was found dead in a locked chapel","{p} village was ordered to send soldiers to a faraway war","a pilgrim pressed a relic into {p} hands and fled","{s} was accused of witchcraft by a jealous neighbor","a king died without an heir, and every noble reached for the crown","a siege began, and {n} was inside the walls","{s} discovered a hidden passage beneath the abbey","a traveling bishop offered {o} a pardon in exchange for a favor","{p} oath to a dying knight became impossible to keep"];
D.event.renaissance=["a forbidden book arrived at {p} workshop, hidden in a crate of paint","{p} patron was accused of heresy, and {n} knew too much","a rival poisoned {p} finest work before the unveiling","{s} was hired to forge a masterpiece for a powerful family","a navigator brought {o} a chart showing an island no one had named","a banker offered {o} unlimited credit with no questions asked","a city came under siege, and {n} held the only key to the harbor","{s} discovered a design that could change warfare forever","a masked carnival revealed a face {n} believed long dead","{p} mentor was arrested for studying the stars"];
D.stakes.historical=["The great events of the age are closing in on {n}, whether {s} {is} ready or not.","Wars, plagues and shifting borders turn private trouble into public history.","Rumor, politics and old rivalries carry {n} toward a moment the history books will mention.","The powers of the age are watching, and {n} {is} a small piece on a very large board."];
D.end.historical=["Years from now, the chronicles will give {n} only a line or two, and the rest will be known to few.","{n} will leave a mark on the age, even if it is only a name in the margins.","The records will say one thing, but {n} knows what truly happened.","When the dust settles, {n} will be a footnote to some and a hero to others.","{n} steps into the story of the age, and history takes note."];
const MARITAL=["Single","Married","Married","In a relationship","Engaged","Divorced","Separated","Widowed"];
const MARITAL_YOUNG=["Single","Single","In a relationship","Engaged"];
function stageOf(a){if(a<=12)return "child";if(a<=19)return "teen";return "adult";}
function makeKids(age,sIn,dIn){
  const maxAge=age-18,given=(sIn!==""||dIn!=="");let sons=0,daus=0;const list=[];
  if(given){sons=parseInt(sIn,10);daus=parseInt(dIn,10);if(!(sons>0))sons=0;if(!(daus>0))daus=0;if(sons>9)sons=9;if(daus>9)daus=9;}
  else{const k=pick([0,0,1,1,2,2,3,4]);for(let i=0;i<k;i++){if(Math.random()<0.5)sons++;else daus++;}}
  if(maxAge<0)return {tooYoung:given&&sons+daus>0,kids:[]};
  for(let i=0;i<sons+daus;i++){const a=Math.floor(Math.random()*(maxAge+1));list.push({g:i<sons?"Son":"Daughter",a:a,st:stageOf(a)});}
  list.sort((x,y)=>y.a-x.a);
  return {tooYoung:false,kids:list};
}
function famLines(r,sep){
  const S=[],Dd=[];
  r.fam.kids.forEach(k=>(k.g==="Son"?S:Dd).push(cap(k.st)+" (age "+k.a+")"));
  return "Sons: "+(S.length?S.join(", "):"None")+sep+"Daughters: "+(Dd.length?Dd.join(", "):"None")+(r.fam.tooYoung?" (too young for children)":"");
  
  
}
const G={m:{w:"man",l:"Male",s:"he",o:"him",p:"his",is:"is",was:"was",has:"has"},f:{w:"woman",l:"Female",s:"she",o:"her",p:"her",is:"is",was:"was",has:"has"},n:{w:"person",l:"Non-binary",s:"they",o:"them",p:"their",is:"are",was:"were",has:"have"}};
const $=id=>document.getElementById(id);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
let lastText="";

function fill(t,c){t=t.replace(/\{(\w+)\}/g,(m,k)=>c[k]!==undefined?c[k]:m);return t.replace(/(^|[.!?]\s)([a-z])/g,(m,a,b)=>a+b.toUpperCase());}

function total(){
  const f=id=>$(id).value.trim();
  let n=1;
  n*=f("gender")?1:3;
  n*=f("genre")?1:8;
  n*=f("name")?1:D.first.m.length*D.last.fantasy.length;
  n*=f("age")?1:63;
  n*=f("role")?1:10;
  n*=f("marital")?1:8;
  n*=(f("sons")||f("daughters"))?1:15;
  n*=D.place.fantasy.length*D.child.length*D.event.fantasy.length*D.when.length;
  n*=(D.trait.length*(D.trait.length-1))/2;
  n*=D.flaw.length*D.secret.length*D.goal.length*D.end.drama.length*D.stakes.drama.length;
  n*=f("tone")?1:4;
  $("total").textContent=n.toLocaleString("en-US");
}

function build(){
  const f=id=>$(id).value.trim();
  const gk=f("gender")||pick(["m","f","n"]);
  const genre=f("genre")||pick(["fantasy","scifi","modern","c18","c19","ancient","medieval","renaissance"]);
  const g=G[gk];
  const first=pick(D.first[gk]), last=pick(D.last[genre]);
  const name=f("name")||first+" "+last;
  let age=parseInt(f("age"),10);
  if(!(age>0)) age=18+Math.floor(Math.random()*63);
  const job=f("role")||pick(D.job[genre]);
  const place=pick(D.place[genre]);
  let t1=pick(D.trait),t2=pick(D.trait);
  while(t2===t1) t2=pick(D.trait);
  const kw=f("kw");
  const mar=f("marital")||pick(age<21?MARITAL_YOUNG:MARITAL);
  const fam=makeKids(age,f("sons"),f("daughters"));
  const c=Object.assign({n:name.split(" ")[0],S:cap(g.s)},g);
  const flaw=pick(D.flaw), secret=fill(pick(D.secret),c), goal=fill(pick(D.goal),c);
  const child=fill(pick(D.child),c);
  const ev=fill(pick(D.event[genre]),c);
  const tone=f("tone")||pick(["epic","drama","action","historical"]);
  const when=pick(D.when), end=fill(pick(D.end[tone]),c), stakes=fill(pick(D.stakes[tone]),c);
  const art=/^[aeiou]/i.test(t1)?"an":"a";
  const gword=g.l==="Non-binary"?"non-binary person":g.w;
  const bio=`${name} is a ${age}-year-old ${gword} who works as ${/^[aeiou]/i.test(job)?"an":"a"} ${job}. Known as ${art} ${t1} and ${t2} soul, ${c.n} comes from ${place} and ${c.is} still carrying a few things ${c.s} would rather forget.`;
  const back=`${c.n} grew up in ${place}, ${child}. Those years shaped ${g.o} into someone ${t1}, and the habit of being ${t2} came later, learned the hard way. ${c.n}’s weak point is ${flaw}, and it has cost ${g.o} more than once.`;
  const story=`${when} ${ev}. ${c.n} ${g.was} a ${job} with a quiet life, and that was the end of it. Now ${c.n} wants nothing more than to ${goal}.`+(kw?` Strangely, every clue keeps leading back to ${kw}.`:"")+` ${stakes} ${end}`;
  return {name,age,gender:g.l,job,genre,t1,t2,flaw,secret:cap(secret),goal,bio,back,story,place,kw,mar,fam,tone:cap(tone)};
}

function render(){
  const r=build();
  const gl={fantasy:"Fantasy",scifi:"Sci-fi",modern:"Modern",c18:"18th century",c19:"19th century",ancient:"Ancient world",medieval:"Medieval",renaissance:"Renaissance"}[r.genre];
  $("sheet").innerHTML=
  `<div class="head"><h2 class="name">${esc(r.name)}</h2><p class="tagline">${esc(cap(r.job))}</p>
   <div class="facts"><span class="chip">Age ${r.age}</span><span class="chip">${r.gender}</span><span class="chip">${gl}</span><span class="chip">${r.tone}</span><span class="chip">${esc(r.t1)}</span><span class="chip">${esc(r.t2)}</span></div></div>
   <div class="sec"><h3>Bio</h3><p>${esc(r.bio)}</p></div>
   <div class="sec"><h3>Background</h3><p>${esc(r.back)}</p></div>
   <div class="sec"><h3>Story</h3><p>${esc(r.story)}</p></div>
   <div class="sec"><h3>Family</h3><p>Marital status: ${r.mar}<br>${famLines(r,"<br>")}</p></div>
   <div class="two"><div class="sec"><h3>Secret</h3><p>${esc(r.secret)}</p></div><div class="sec"><h3>Goal</h3><p>${esc(cap(r.goal))}</p></div></div>`;
  const s=$("sheet");s.classList.remove("fresh");void s.offsetWidth;s.classList.add("fresh");
  lastText=[r.name,cap(r.job)+" · Age "+r.age+" · "+r.gender+" · "+r.tone,"","Bio: "+r.bio,"","Background: "+r.back,"","Story: "+r.story,"","Secret: "+r.secret,"Goal: "+cap(r.goal),"Marital status: "+r.mar,famLines(r,"\n")].join("\n");
}

function say(m){$("toast").textContent=m;setTimeout(()=>{$("toast").textContent=""},2200);}
$("go").onclick=render;
$("surprise").onclick=()=>{["name","gender","age","genre","role","kw","marital","sons","daughters","tone"].forEach(i=>$(i).value="");total();render();};
$("copy").onclick=async()=>{
  try{await navigator.clipboard.writeText(lastText);say("Copied to clipboard.");}
  catch(e){const t=document.createElement("textarea");t.value=lastText;document.body.appendChild(t);t.select();
    try{document.execCommand("copy");say("Copied to clipboard.");}catch(_){say("Copy failed. Select the text manually.");}t.remove();}
};
["name","gender","age","genre","role","kw","marital","sons","daughters","tone"].forEach(i=>$(i).addEventListener("input",total));
total();render();
