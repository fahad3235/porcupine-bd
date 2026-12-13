"use strict";
/* Porcupine BD — offline bilingual field guide. Facts web-verified 2026-12-13 (see README sources). */
const SPECIES=[
{id:"malayan",en:"Malayan Porcupine",bn:"মালয় সজারু",sci:"Hystrix brachyura",status:"confirmed",iucn:"LC",
 len:[56,74],tail:[6,11],wt:[10,18],crest:"none",brush:false,band:"single",
 habEn:"Forests and open areas near forests; sea level to at least 1,300 m. First authentic Bangladesh record: Sundarbans, 2019.",
 habBn:"বন ও বনের কাছের খোলা জায়গা; সমুদ্রপৃষ্ঠ থেকে অন্তত ১,৩০০ মিটার পর্যন্ত। বাংলাদেশে প্রথম নির্ভরযোগ্য রেকর্ড: সুন্দরবন, ২০১৯।",
 idEn:"Large and stocky, no real crest (at most a rudimentary one); long white defensive quills (~20 cm) with a single dark band; short tail with hollow rattle quills.",
 idBn:"বড় ও মোটাসোটা, আসল ঝুঁটি নেই (বড়জোর নামমাত্র); লম্বা সাদা কাঁটা (~২০ সেমি) একটিমাত্র গাঢ় ব্যান্ডসহ; খাটো লেজে ফাঁপা ঝুমঝুমি কাঁটা।"},
{id:"brush",en:"Asiatic Brush-tailed Porcupine",bn:"ঝাড়ু-লেজ সজারু",sci:"Atherurus macrourus",status:"confirmed",iucn:"LC",
 len:[38,57],tail:[16,20],wt:[1.5,4.3],crest:"none",brush:true,band:"none",
 habEn:"Dense forests and plantations, preferring rocky areas; rarely seen in the open. Camera-trapped in Moulvibazar's forests.",
 habBn:"ঘন বন ও বাগান, পাথুরে জায়গা পছন্দ; খোলা জায়গায় প্রায় দেখা যায় না। মৌলভীবাজারের বনে ক্যামেরা-ট্র্যাপে ধরা পড়েছে।",
 idEn:"Much smaller and slender, rat-like; long scaly tail ending in a brush of white bristles over 20 cm long. Can climb trees.",
 idBn:"অনেক ছোট ও সরু, ইঁদুরের মতো; লম্বা আঁশযুক্ত লেজের শেষে ২০ সেমি-র বেশি লম্বা সাদা ঝাড়ু। গাছে উঠতে পারে।"},
{id:"indian",en:"Indian Crested Porcupine",bn:"ভারতীয় ঝুঁটিওয়ালা সজারু",sci:"Hystrix indica",status:"disputed",iucn:"LC",
 len:[70,90],tail:[8,10],wt:[11,18],crest:"prominent",brush:false,band:"multiple",
 habEn:"Listed for Bangladesh by Banglapedia and IUCN Bangladesh (2015), but a 2025 review found no evidence of it in the country — its presence is disputed.",
 habBn:"বাংলাপিডিয়া ও IUCN বাংলাদেশ (২০১৫) তালিকায় আছে, কিন্তু ২০২৫-এর পর্যালোচনায় দেশে এর কোনো প্রমাণ মেলেনি — উপস্থিতি বিতর্কিত।",
 idEn:"Prominent crest of long quills on head and neck; longest quills up to 30 cm. If you see a clear crest in Bangladesh, document it — it would settle a scientific argument.",
 idBn:"মাথা ও ঘাড়ে লম্বা কাঁটার স্পষ্ট ঝুঁটি; সবচেয়ে লম্বা কাঁটা ৩০ সেমি পর্যন্ত। বাংলাদেশে স্পষ্ট ঝুঁটি দেখলে নথিভুক্ত করুন — বৈজ্ঞানিক বিতর্কের নিষ্পত্তি হবে।"}
];
const FACTS=[
{n:"2–3",en:"species thought to occur in Bangladesh — the exact count is still a scientific mystery",bn:"প্রজাতি বাংলাদেশে থাকতে পারে বলে ধারণা — সঠিক সংখ্যা এখনো বৈজ্ঞানিক রহস্য"},
{n:"2019",en:"first authentic Malayan porcupine record in Bangladesh, from the Sundarbans (Journal of Threatened Taxa)",bn:"বাংলাদেশে মালয় সজারুর প্রথম নির্ভরযোগ্য রেকর্ড, সুন্দরবন থেকে (Journal of Threatened Taxa)"},
{n:"2025",en:"camera-trap study: Malayan porcupines avoid bright/full-moon nights and are more active in winter",bn:"ক্যামেরা-ট্র্যাপ গবেষণা: মালয় সজারু উজ্জ্বল/পূর্ণিমার রাত এড়ায়, শীতে বেশি সক্রিয়"},
{n:"30 cm",en:"longest quills of the Indian crested porcupine (Banglapedia) — quills are modified hairs",bn:"ভারতীয় ঝুঁটিওয়ালা সজারুর সবচেয়ে লম্বা কাঁটা (বাংলাপিডিয়া) — কাঁটা আসলে রূপান্তরিত চুল"},
{n:"240",en:"days' gestation reported for the Indian porcupine (IUCN Bangladesh assessment)",bn:"দিনের গর্ভকাল ভারতীয় সজারুর জন্য উল্লেখিত (IUCN বাংলাদেশ মূল্যায়ন)"},
{n:"LC",en:"all three candidate species are globally Least Concern — but habitat loss and killing for meat/quills are the main local threats",bn:"তিনটি প্রার্থী প্রজাতিই বিশ্বে Least Concern — তবে আবাস ধ্বংস ও মাংস/কাঁটার জন্য হত্যাই প্রধান স্থানীয় হুমকি"}
];
const TIMELINE=[
{y:"2015",en:"IUCN Bangladesh lists two porcupines: brush-tailed and Indian (Hystrix indica).",bn:"IUCN বাংলাদেশ দুটি সজারু তালিকাভুক্ত করে: ঝাড়ু-লেজ ও ভারতীয় (Hystrix indica)।"},
{y:"2019",en:"Malayan porcupine confirmed from the Sundarbans — a new addition to the country's mammal list.",bn:"সুন্দরবন থেকে মালয় সজারু নিশ্চিত — দেশের স্তন্যপায়ী তালিকায় নতুন সংযোজন।"},
{y:"2025",en:"Global Ecology and Conservation review expands known Malayan + brush-tailed ranges; finds no evidence of Indian crested.",bn:"Global Ecology and Conservation পর্যালোচনা মালয় + ঝাড়ু-লেজের পরিচিত বিস্তার বাড়ায়; ভারতীয় ঝুঁটিওয়ালার প্রমাণ পায়নি।"}
];
const QUIZ=[
{qEn:"How many porcupine species are thought to occur in Bangladesh?",qBn:"বাংলাদেশে কয়টি সজারু প্রজাতি থাকতে পারে বলে ধারণা?",opts:["1","2–3","7","12"],a:1,whyEn:"2–3: Malayan + brush-tailed confirmed, Indian crested disputed (2025 review).",whyBn:"২–৩টি: মালয় + ঝাড়ু-লেজ নিশ্চিত, ভারতীয় ঝুঁটিওয়ালা বিতর্কিত (২০২৫)।"},
{qEn:"Where was the first authentic Malayan porcupine record in Bangladesh (2019)?",qBn:"বাংলাদেশে মালয় সজারুর প্রথম নির্ভরযোগ্য রেকর্ড (২০১৯) কোথা থেকে?",opts:["Sajek","Sundarbans","Dhaka","Saint Martin"],a:1,whyEn:"Supoti Forest Camp, Sundarbans East Zone.",whyBn:"সুপতি ফরেস্ট ক্যাম্প, সুন্দরবন পূর্বাঞ্চল।"},
{qEn:"Porcupine quills are modified…",qBn:"সজারুর কাঁটা আসলে রূপান্তরিত…",opts:["Bones","Scales","Hairs","Feathers"],a:2,whyEn:"Quills are sharp, rigid modified hairs.",whyBn:"কাঁটা ধারালো, শক্ত রূপান্তরিত চুল।"},
{qEn:"Which species has a long tail ending in a brush of white bristles?",qBn:"কোন প্রজাতির লম্বা লেজের শেষে সাদা ঝাড়ু থাকে?",opts:["Malayan","Indian crested","Brush-tailed","None"],a:2,whyEn:"Atherurus macrourus — the brush is over 20 cm long.",whyBn:"Atherurus macrourus — ঝাড়ুটি ২০ সেমি-র বেশি লম্বা।"},
{qEn:"Malayan porcupines in NE Bangladesh reduced activity on…",qBn:"উত্তর-পূর্ব বাংলাদেশে মালয় সজারু কার্যকলাপ কমিয়েছে…",opts:["Rainy nights","Bright/full-moon nights","Winter nights","Windy nights"],a:1,whyEn:"2025 camera-trap study: brighter nights = less activity; winter = more.",whyBn:"২০২৫ গবেষণা: উজ্জ্বল রাতে কম, শীতে বেশি সক্রিয়।"},
{qEn:"A clear, prominent crest would point to which (disputed) species?",qBn:"স্পষ্ট বড় ঝুঁটি কোন (বিতর্কিত) প্রজাতির দিকে ইঙ্গিত করে?",opts:["Brush-tailed","Malayan","Indian crested","Cape"],a:2,whyEn:"Hystrix indica — presence in Bangladesh is disputed.",whyBn:"Hystrix indica — বাংলাদেশে উপস্থিতি বিতর্কিত।"},
{qEn:"What do porcupines mainly eat?",qBn:"সজারু প্রধানত কী খায়?",opts:["Fish","Roots, tubers, bark, fallen fruit","Insects only","Grass only"],a:1,whyEn:"Generalist herbivores; they also gnaw bones for calcium.",whyBn:"সাধারণ তৃণভোজী; ক্যালসিয়ামের জন্য হাড়ও চিবায়।"},
{qEn:"When are Bangladesh's porcupines active?",qBn:"বাংলাদেশের সজারু কখন সক্রিয়?",opts:["Midday","Dawn only","At night (nocturnal)","All day"],a:2,whyEn:"Nocturnal; they rest in burrows by day.",whyBn:"নিশাচর; দিনে গর্তে বিশ্রাম নেয়।"}
];
const T={
en:{sub:"সজারু — the quilled mystery of Bangladesh's forests",tabs:["Guide","Species","Identify","Moon Watch","Sightings","Quiz"],
 guide:"The 2–3 species mystery",guideP:"Bangladesh certainly has porcupines — but exactly which ones is unsettled science. Two are confirmed by camera traps and specimens; a third, listed for decades, may never have been here at all. This guide keeps confirmed and disputed strictly separate.",
 timeline:"How the story changed",species:"Species directory",search:"Search name / সজারু / Hystrix…",all:"All",confirmed:"Confirmed",disputed:"Disputed",
 len:"Head–body",tail:"Tail",wt:"Weight",fav:"★ Favourite",hab:"Habitat & status",idk:"Identification",
 identify:"Identification helper",identifyP:"Answer what you saw. Ranking is a guide, not a determination — a crest sighting in Bangladesh deserves expert review.",
 crest:"Crest on head/neck?",crestNone:"None / rudimentary",crestProm:"Prominent crest",crestUnsure:"Not seen",
 brushQ:"Long tail with white brush?",yes:"Yes",no:"No",unsure:"Not seen",
 sizeQ:"Approximate size?",small:"Small, slender (<5 kg)",large:"Large, stocky (>8 kg)",sizeUnsure:"Not sure",
 best:"Best match",score:"match points",
 moon:"Moon Watch planner",moonP:"Based on the 2025 finding (Malayan porcupines avoid bright nights, more active in winter). The score below is a simple planning heuristic built from that finding — not a scientific prediction.",
 illum:"Moon illumination %",season:"Season",winter:"Winter",summer:"Summer / monsoon",other:"Other",
 outlook:"Watch outlook",nights:"Suggested watch nights out of 7",checklist:"Field checklist",
 sight:"Sightings log",sightP:"Stored only in this browser (localStorage). Never share exact burrow locations publicly.",
 date:"Date",place:"Place (general area)",sp:"Species",note:"Note",add:"Add sighting",empty:"No sightings yet.",
 exp:"Export JSON",imp:"Import JSON",erase:"Erase all",quiz:"Quiz",qof:"Question",of:"of",next:"Next",restart:"Restart quiz",bestScore:"Best score",
 foot:"Porcupine BD · offline · no tracking · facts verified 2026-12-13 — see README for sources. Observe from a distance; never handle a wild porcupine.",
 errDate:"Enter a real date, not in the future.",errPlace:"Place is required (2–80 chars).",errImport:"Import failed: invalid file.",errErase:"Type DELETE to erase.",added:"Sighting added.",erased:"All sightings erased.",imported:"Imported."},
bn:{sub:"সজারু — বাংলাদেশের বনের কাঁটাওয়ালা রহস্য",tabs:["গাইড","প্রজাতি","শনাক্তকরণ","চাঁদ-পর্যবেক্ষণ","দেখার লগ","কুইজ"],
 guide:"২–৩ প্রজাতির রহস্য",guideP:"বাংলাদেশে সজারু আছেই — কিন্তু ঠিক কোনগুলো, তা অমীমাংসিত বিজ্ঞান। দুটি ক্যামেরা-ট্র্যাপ ও নমুনায় নিশ্চিত; তৃতীয়টি, দশকের পর দশক তালিকাভুক্ত, হয়তো কখনোই এখানে ছিল না। এই গাইড নিশ্চিত ও বিতর্কিতকে কঠোরভাবে আলাদা রাখে।",
 timeline:"গল্পটা যেভাবে বদলেছে",species:"প্রজাতির তালিকা",search:"নাম খুঁজুন / সজারু / Hystrix…",all:"সব",confirmed:"নিশ্চিত",disputed:"বিতর্কিত",
 len:"মাথা–শরীর",tail:"লেজ",wt:"ওজন",fav:"★ পছন্দ",hab:"আবাস ও অবস্থা",idk:"শনাক্তকরণ",
 identify:"শনাক্তকরণ সহায়ক",identifyP:"যা দেখেছেন তা জানান। ক্রমটি নির্দেশিকা মাত্র, চূড়ান্ত সিদ্ধান্ত নয় — বাংলাদেশে ঝুঁটি দেখলে বিশেষজ্ঞের পর্যালোচনা দরকার।",
 crest:"মাথা/ঘাড়ে ঝুঁটি?",crestNone:"নেই / নামমাত্র",crestProm:"স্পষ্ট ঝুঁটি",crestUnsure:"দেখিনি",
 brushQ:"সাদা ঝাড়ুসহ লম্বা লেজ?",yes:"হ্যাঁ",no:"না",unsure:"দেখিনি",
 sizeQ:"আনুমানিক আকার?",small:"ছোট, সরু (<৫ কেজি)",large:"বড়, মোটাসোটা (>৮ কেজি)",sizeUnsure:"নিশ্চিত নই",
 best:"সেরা মিল",score:"মিলের পয়েন্ট",
 moon:"চাঁদ-পর্যবেক্ষণ পরিকল্পক",moonP:"২০২৫-এর ফলাফলের ভিত্তিতে (মালয় সজারু উজ্জ্বল রাত এড়ায়, শীতে বেশি সক্রিয়)। নিচের স্কোর সেই ফলাফল থেকে তৈরি সরল পরিকল্পনা-হিউরিস্টিক — বৈজ্ঞানিক ভবিষ্যদ্বাণী নয়।",
 illum:"চাঁদের আলো %",season:"ঋতু",winter:"শীত",summer:"গ্রীষ্ম / বর্ষা",other:"অন্যান্য",
 outlook:"পর্যবেক্ষণের সম্ভাবনা",nights:"৭ রাতের মধ্যে প্রস্তাবিত পর্যবেক্ষণ রাত",checklist:"মাঠের চেকলিস্ট",
 sight:"দেখার লগ",sightP:"শুধু এই ব্রাউজারেই সংরক্ষিত (localStorage)। গর্তের সঠিক অবস্থান কখনো প্রকাশ্যে শেয়ার করবেন না।",
 date:"তারিখ",place:"জায়গা (সাধারণ এলাকা)",sp:"প্রজাতি",note:"নোট",add:"যোগ করুন",empty:"এখনো কোনো রেকর্ড নেই।",
 exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",quiz:"কুইজ",qof:"প্রশ্ন",of:"/",next:"পরবর্তী",restart:"আবার শুরু",bestScore:"সেরা স্কোর",
 foot:"Porcupine BD · অফলাইন · ট্র্যাকিং নেই · তথ্য যাচাই ২০২৬-১২-১৩ — উৎস README-তে। দূর থেকে দেখুন; বন্য সজারু কখনো ধরবেন না।",
 errDate:"সঠিক তারিখ দিন, ভবিষ্যতের নয়।",errPlace:"জায়গা আবশ্যক (২–৮০ অক্ষর)।",errImport:"আমদানি ব্যর্থ: অবৈধ ফাইল।",errErase:"মুছতে DELETE লিখুন।",added:"রেকর্ড যোগ হয়েছে।",erased:"সব রেকর্ড মুছে গেছে।",imported:"আমদানি হয়েছে।"}
};
const CHECKLIST={en:["Arrive before dusk, stay downwind and quiet","Red-filter torch only — white light disturbs nocturnal animals","Watch forest edges, burrow entrances and fallen-fruit trees from a distance","Note moon phase, time and weather for every sighting","Never bait, chase or handle — quills detach easily and wounds infect"],
bn:["সন্ধ্যার আগে পৌঁছান, বাতাসের বিপরীতে চুপচাপ থাকুন","শুধু লাল-ফিল্টার টর্চ — সাদা আলো নিশাচর প্রাণীকে বিরক্ত করে","দূর থেকে বনের কিনারা, গর্তের মুখ ও ঝরা-ফলের গাছ দেখুন","প্রতিটি দেখার চাঁদের দশা, সময় ও আবহাওয়া লিখুন","কখনো টোপ, ধাওয়া বা ধরা নয় — কাঁটা সহজে খুলে যায় ও ক্ষত সংক্রমিত হয়"]};
/* ---- pure logic (tested) ---- */
function bnNum(v,lang){const s=String(v);return lang==="bn"?s.replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]):s;}
function searchSpecies(q,status){q=(q||"").trim().toLowerCase();return SPECIES.filter(s=>(!status||status==="all"||s.status===status)&&(!q||s.en.toLowerCase().includes(q)||s.bn.includes(q)||s.sci.toLowerCase().includes(q)));}
function identify(crest,brush,size){return SPECIES.map(s=>{let p=0;
 if(crest==="prominent")p+=s.crest==="prominent"?3:-2; if(crest==="none")p+=s.crest==="none"?2:-2;
 if(brush==="yes")p+=s.brush?3:-2; if(brush==="no")p+=s.brush?-2:1;
 if(size==="small")p+=s.wt[1]<6?3:-2; if(size==="large")p+=s.wt[0]>=8?2:-2;
 return{id:s.id,points:p};}).sort((a,b)=>b.points-a.points);}
function moonScore(illum,season){illum=Number(illum);if(!isFinite(illum)||illum<0||illum>100)return null;
 let score=Math.round(100-illum*0.8); if(season==="winter")score+=10; if(season==="summer")score-=10;
 score=Math.max(0,Math.min(100,score));
 const nights=Math.max(1,Math.round(score/100*7));
 const band=score>=70?"excellent":score>=45?"good":score>=25?"fair":"poor";
 return{score,nights,band};}
function validDateStr(d,today){if(!/^\d{4}-\d{2}-\d{2}$/.test(d||""))return false;
 const dt=new Date(d+"T00:00:00Z");if(isNaN(dt)||dt.toISOString().slice(0,10)!==d)return false;
 return d<=(today||new Date().toISOString().slice(0,10));}
function validateSighting(x,today){if(!x||typeof x!=="object")return"shape";
 if(!validDateStr(x.date,today))return"date";
 if(typeof x.place!=="string"||x.place.trim().length<2||x.place.trim().length>80)return"place";
 if(!SPECIES.some(s=>s.id===x.species)&&x.species!=="unknown")return"species";
 if(x.note!=null&&(typeof x.note!=="string"||x.note.length>300))return"note";return null;}
function parseImport(text){let v;try{v=JSON.parse(text);}catch(e){return null;}
 if(!Array.isArray(v)||v.length>500)return null;
 for(const x of v)if(validateSighting(x,"9999-12-31"))return null;
 return v.map(x=>({date:x.date,place:x.place.trim(),species:x.species,note:x.note||""}));}
function quizScore(answers){let n=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)n++;});return n;}
if(typeof module!=="undefined")module.exports={SPECIES,FACTS,TIMELINE,QUIZ,T,bnNum,searchSpecies,identify,moonScore,validDateStr,validateSighting,parseImport,quizScore};
/* ---- UI ---- */
if(typeof document!=="undefined"){
let lang=localStorage.getItem("porcupine-lang")||"en",tab=0;
let favs=new Set(JSON.parse(localStorage.getItem("porcupine-favs")||"[]"));
let sightings=[];try{sightings=JSON.parse(localStorage.getItem("porcupine-sightings")||"[]");}catch(e){}
let quiz={i:0,answers:[],done:false};
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t=()=>T[lang],N=v=>bnNum(v,lang);
function save(){localStorage.setItem("porcupine-favs",JSON.stringify([...favs]));localStorage.setItem("porcupine-sightings",JSON.stringify(sightings));}
function render(){document.documentElement.lang=lang;$("hSub").textContent=t().sub;$("langBtn").textContent=lang==="en"?"বাংলা":"English";$("foot").textContent=t().foot;
 $("tabs").innerHTML=t().tabs.map((x,i)=>`<button data-tab="${i}" class="${i===tab?"on":""}">${x}</button>`).join("");
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
 [vGuide,vSpecies,vIdentify,vMoon,vSight,vQuiz][tab]();}
function vGuide(){$("app").innerHTML=`<h2>${t().guide}</h2><p>${t().guideP}</p>
 <div class="grid">${FACTS.map(f=>`<div class="card"><div class="big">${N(f.n)}</div><p>${lang==="bn"?f.bn:f.en}</p></div>`).join("")}</div>
 <h2>${t().timeline}</h2><div class="timeline">${TIMELINE.map(x=>`<div><strong>${N(x.y)}</strong> — ${lang==="bn"?x.bn:x.en}</div>`).join("")}</div>`;}
function speciesCard(s){const name=lang==="bn"?s.bn:s.en;
 return`<div class="card"><h3>${name}</h3><div class="sci">${s.sci}</div>
 <span class="tag ${s.status==="confirmed"?"ok":"warn"}">${s.status==="confirmed"?t().confirmed:t().disputed}</span><span class="tag">IUCN ${s.iucn}</span>
 <div>${t().len}: ${N(s.len[0])}–${N(s.len[1])} cm</div><div class="bar"><i style="width:${Math.round(s.len[1]/90*100)}%"></i></div>
 <div>${t().tail}: ${N(s.tail[0])}–${N(s.tail[1])} cm · ${t().wt}: ${N(s.wt[0])}–${N(s.wt[1])} kg</div>
 <p><strong>${t().hab}:</strong> ${lang==="bn"?s.habBn:s.habEn}</p>
 <p><strong>${t().idk}:</strong> ${lang==="bn"?s.idBn:s.idEn}</p>
 <button data-fav="${s.id}" class="${favs.has(s.id)?"on":""}">${t().fav}</button></div>`;}
function vSpecies(){$("app").innerHTML=`<h2>${t().species}</h2><div class="row">
 <input id="q" placeholder="${t().search}" style="flex:2"><select id="st" style="flex:1">
 <option value="all">${t().all}</option><option value="confirmed">${t().confirmed}</option><option value="disputed">${t().disputed}</option></select></div>
 <div class="grid" id="list"></div>`;
 const draw=()=>{const r=searchSpecies($("q").value,$("st").value);
  $("list").innerHTML=r.length?r.map(speciesCard).join(""):`<p class="muted">${t().empty}</p>`;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{favs.has(b.dataset.fav)?favs.delete(b.dataset.fav):favs.add(b.dataset.fav);save();draw();});};
 $("q").oninput=draw;$("st").onchange=draw;draw();}
function vIdentify(){$("app").innerHTML=`<h2>${t().identify}</h2><p>${t().identifyP}</p>
 <label>${t().crest}</label><select id="crest"><option value="unsure">${t().crestUnsure}</option><option value="none">${t().crestNone}</option><option value="prominent">${t().crestProm}</option></select>
 <label>${t().brushQ}</label><select id="brush"><option value="unsure">${t().unsure}</option><option value="yes">${t().yes}</option><option value="no">${t().no}</option></select>
 <label>${t().sizeQ}</label><select id="size"><option value="unsure">${t().sizeUnsure}</option><option value="small">${t().small}</option><option value="large">${t().large}</option></select>
 <div id="res"></div>`;
 const draw=()=>{const r=identify($("crest").value,$("brush").value,$("size").value);
  $("res").innerHTML=`<h3>${t().best}</h3>`+r.map((x,i)=>{const s=SPECIES.find(y=>y.id===x.id);
   return`<div class="card"><strong>${N(i+1)}. ${lang==="bn"?s.bn:s.en}</strong> <span class="sci">${s.sci}</span>
   <span class="tag ${s.status==="confirmed"?"ok":"warn"}">${s.status==="confirmed"?t().confirmed:t().disputed}</span>
   <div class="muted">${N(x.points)} ${t().score}</div><p>${lang==="bn"?s.idBn:s.idEn}</p></div>`;}).join("");};
 ["crest","brush","size"].forEach(id=>$(id).onchange=draw);draw();}
function vMoon(){$("app").innerHTML=`<h2>${t().moon}</h2><p>${t().moonP}</p>
 <label>${t().illum}: <span id="iv">10</span>%</label><input type="range" id="illum" min="0" max="100" value="10">
 <label>${t().season}</label><select id="season"><option value="winter">${t().winter}</option><option value="other">${t().other}</option><option value="summer">${t().summer}</option></select>
 <div class="card" id="out"></div><h3>${t().checklist}</h3><ul>${CHECKLIST[lang].map(c=>`<li>${c}</li>`).join("")}</ul>`;
 const draw=()=>{$("iv").textContent=N($("illum").value);const r=moonScore($("illum").value,$("season").value);
  $("out").innerHTML=`<div class="big">${N(r.score)}/100</div><div>${t().outlook}: <strong>${r.band}</strong></div>
  <div>${t().nights}: <strong>${N(r.nights)}</strong></div><div class="bar"><i style="width:${r.score}%"></i></div>`;};
 $("illum").oninput=draw;$("season").onchange=draw;draw();}
function vSight(){const opts=SPECIES.map(s=>`<option value="${s.id}">${lang==="bn"?s.bn:s.en}</option>`).join("")+`<option value="unknown">?</option>`;
 $("app").innerHTML=`<h2>${t().sight}</h2><p>${t().sightP}</p>
 <label>${t().date}</label><input type="date" id="d"><label>${t().place}</label><input id="p" maxlength="80">
 <label>${t().sp}</label><select id="sp">${opts}</select><label>${t().note}</label><textarea id="note" maxlength="300"></textarea>
 <button id="add">${t().add}</button><div class="err" id="err"></div><div class="okmsg" id="ok"></div>
 <div id="list"></div><hr><div class="row"><button id="exp">${t().exp}</button>
 <label style="flex:1">${t().imp}<input type="file" id="imp" accept=".json"></label></div>
 <div class="row"><input id="del" placeholder="DELETE" style="flex:1"><button id="erase">${t().erase}</button></div>`;
 const draw=()=>{$("list").innerHTML=sightings.length?sightings.map((x,i)=>{const s=SPECIES.find(y=>y.id===x.species);
   return`<div class="card"><strong>${N(x.date)}</strong> · ${esc(x.place)} · ${s?(lang==="bn"?s.bn:s.en):"?"}<p>${esc(x.note||"")}</p>
   <button data-del="${i}">✕</button></div>`;}).join(""):`<p class="muted">${t().empty}</p>`;
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{sightings.splice(+b.dataset.del,1);save();draw();});};
 $("add").onclick=()=>{const x={date:$("d").value,place:$("p").value.trim(),species:$("sp").value,note:$("note").value.trim()};
  const e=validateSighting(x);$("err").textContent=e?(e==="date"?t().errDate:t().errPlace):"";$("ok").textContent="";
  if(e)return;sightings.unshift(x);save();draw();$("ok").textContent=t().added;};
 $("exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(sightings,null,2)],{type:"application/json"}));a.download="porcupine-sightings.json";a.click();};
 $("imp").onchange=async e=>{const f=e.target.files[0];if(!f)return;const v=parseImport(await f.text());
  if(!v){$("err").textContent=t().errImport;return;}sightings=v;save();draw();$("ok").textContent=t().imported;};
 $("erase").onclick=()=>{if($("del").value!=="DELETE"){$("err").textContent=t().errErase;return;}
  sightings=[];save();draw();$("ok").textContent=t().erased;};
 draw();}
function vQuiz(){const best=+localStorage.getItem("porcupine-best")||0;
 if(quiz.done){const sc=quizScore(quiz.answers);if(sc>best)localStorage.setItem("porcupine-best",sc);
  $("app").innerHTML=`<h2>${t().quiz}</h2><div class="card"><div class="big">${N(sc)}/${N(QUIZ.length)}</div>
  <div>${t().bestScore}: ${N(Math.max(best,sc))}</div>
  ${QUIZ.map((q,i)=>`<p>${quiz.answers[i]===q.a?"✓":"✕"} ${lang==="bn"?q.qBn:q.qEn}<br><span class="muted">${lang==="bn"?q.whyBn:q.whyEn}</span></p>`).join("")}
  <button id="re">${t().restart}</button></div>`;
  $("re").onclick=()=>{quiz={i:0,answers:[],done:false};render();};return;}
 const q=QUIZ[quiz.i];
 $("app").innerHTML=`<h2>${t().quiz}</h2><p class="muted">${t().qof} ${N(quiz.i+1)} ${t().of} ${N(QUIZ.length)} · ${t().bestScore}: ${N(best)}</p>
 <div class="card"><h3>${lang==="bn"?q.qBn:q.qEn}</h3>
 ${q.opts.map((o,i)=>`<button class="quizopt" data-o="${i}">${N(o)}</button>`).join("")}</div>`;
 document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{quiz.answers[quiz.i]=+b.dataset.o;quiz.i++;
  if(quiz.i>=QUIZ.length)quiz.done=true;render();});}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("porcupine-lang",lang);render();};
render();
}
