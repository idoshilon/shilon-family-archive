(()=>{'use strict';
const $=s=>document.querySelector(s),by=(a,k='id')=>Object.fromEntries(a.map(x=>[x[k],x]));
const store={get:(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};

/* ---- language: English data plus a Hebrew layer (data/he.json) ---- */
const LANG=(new URLSearchParams(location.search).get('lang')||store.get('lang','he'))==='en'?'en':'he',he=LANG==='he';store.set('lang',LANG);
const D=window.DATA,HE={Tree:'אילן',Artifacts:'מסמכים',Timeline:'ציר זמן',Places:'מקומות',Summary:'הסיפור',Story:'סיפור',Family:'משפחה',Sources:'מקורות',Notes:'הערות',Leads:'כיווני חקירה',Lead:'כיוון חקירה',
'Unproven candidates and what would settle them':'מועמדים לא מוכחים, ומה יכריע','Open questions':'שאלות פתוחות','The empty slots and the best next record':'המקומות הריקים, והמסמך הבא שכדאי למצוא','Proof briefs':'הוכחות','Why each proven link is proven':'למה כל קשר מוכח נחשב מוכח','Research log':'יומן מחקר','What was searched, and what was blocked':'מה נבדק, ומה חסום',
Proven:'מוכח',Probable:'סביר',Possible:'אפשרי',Unresolved:'לא הוכרע',Disproven:'הופרך',Father:'אבא',Mother:'אמא',Parents:'הורים',Married:'נישואים',Children:'ילדים','Brothers and sisters':'אחים ואחיות','Life events':'אירועים','Show in tree':'הצגה באילן','No document yet.':'עוד אין מסמך.','No notes yet.':'עוד אין הערות.','Also written':'צורות כתיב נוספות',Caution:'זהירות','Would settle it':'מה יכריע',
'None of these is in the family tree. They are here so they can be tested.':'שום דבר מכאן לא נכנס לאילן כעובדה. אבות שמופיעים רק ב־Geni מסומנים באילן במשבצות מקווקוות.','Only on Geni':'רק ב־Geni','No record of this person has been seen. The name comes from trees that other users built on Geni.':'לא נראה מסמך על האדם הזה. השם בא מאילנות שמשתמשים אחרים בנו ב־Geni.','Geni cites this, not checked':'Geni מפנה למקור הזה, ולא בדקתי אותו','Open on Geni':'לדף ב־Geni',Dates:'תאריכים','Born in':'מקום לידה','Died in':'מקום פטירה','No leads yet.':'עוד אין כיווני חקירה.',Blocked:'חסום','Searched without result':'חיפושים בלי תוצאה','Lead, unproven':'כיוון חקירה, לא מוכח','Paler colour: probable, not proven':'צבע בהיר: סביר, לא מוכח',generations:'דורות',Generations:'דורות','Not found yet':'עוד לא נמצא',unknown:'לא ידוע','Fit whole family':'הצגת כל המשפחה',
Gallery:'גלריה',Index:'רשימה',Stories:'סיפורים','All events':'כל האירועים','Key facts':'עיקרי הדברים',Transcription:'תעתיק',Original:'מקור',English:'תרגום','Highlighted words are uncertain readings.':'מילים מודגשות הן קריאה לא בטוחה.','Uncertain reading':'קריאה לא בטוחה',People:'אנשים','Related documents':'מסמכים קשורים',Place:'מקום',Today:'היום',Map:'מפה','Open in Google Maps':'פתיחה במפות גוגל','On the family map':'במפת המשפחה',Source:'מקור','People and events':'אנשים ואירועים','Filter by name, year or event':'סינון לפי שם, שנה או אירוע',From:'משנת',to:'עד',people:'אנשים',events:'אירועים',images:'תמונות',
'Print or save as PDF':'הדפסה או שמירה כ־PDF','Download text':'הורדת הטקסט',Open:'פתיחה',Search:'חיפוש','Search people, documents, places':'חיפוש אנשים, מסמכים ומקומות','Nothing matches. Try another spelling.':'לא נמצא. כדאי לנסות כתיב אחר.',Close:'סגירה','Close viewer':'סגירת המסמך',Previous:'הקודם',Next:'הבא','Full screen':'מסך מלא','Zoom in':'הגדלה','Zoom out':'הקטנה',Sections:'פרקים',Details:'פרטים',Documents:'מסמכים',Inquiry:'בירור','Shilon family':'משפחת שילון','The Shilon family archive':'ארכיון משפחת שילון',
'All places':'כל המקומות','Only mentioned':'גם מקומות שרק מוזכרים','No family event is recorded here':'לא רשום כאן אירוע משפחתי',Research:'מחקר','In the city':'בתוך העיר','Filter places':'סינון מקומות','Research log':'יומן המחקר','not on the map':'לא מסומן במפה',Russian:'רוסית',German:'גרמנית',Hebrew:'עברית',Polish:'פולנית',French:'צרפתית',Czech:'צ׳כית',Yiddish:'יידיש',Lithuanian:'ליטאית',Ukrainian:'אוקראינית',Artifact:'מסמך','Family today':'המשפחה היום','Children, brothers and sisters, with links to Geni':'ילדים, אחים ואחיות, עם קישורים ל־Geni','Page on Geni':'הדף ב־Geni','Family fan chart':'אילן המשפחה','Map of family places':'מפת המקומות'};
const t=k=>he?HE[k]??k:k;
const MON={Jan:'ינואר',Feb:'פברואר',Mar:'מרץ',March:'מרץ',Apr:'אפריל',May:'מאי',Jun:'יוני',Jul:'יולי',Aug:'אוגוסט',Sep:'ספטמבר',Oct:'אוקטובר',Nov:'נובמבר',Dec:'דצמבר'},MR='(Jan|Feb|March|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)';
const dt=s=>{s=String(s??'');if(!he)return s;return s.replace(/between (.+?) and (.+)/,'בין $1 ל־$2').replace(/ and (?=\d)/,' ו־').replace(new RegExp(`(\\d+) ${MR}\\b`,'g'),(_,d,m)=>`${d} ב${MON[m]}`).replace(new RegExp(`\\b${MR}\\b`,'g'),m=>MON[m]).replace(/undated/,'ללא תאריך').replace('recent','מהשנים האחרונות').replace(/\babout (.+)/,'$1 בערך').replace(/\bbefore\b/,'לפני').replace(/\bafter\b/,'אחרי').replace(/\bby\b/,'עד').replace(/\bor\b/g,'או').replace('Summer','קיץ')};
D.people.forEach(p=>p.en=p.name);
if(he){const H=D.he;D.people.forEach(p=>{const{why,...o}=H.people[p.id]||{};p.name=p.he||p.name;Object.assign(p,o);if(why&&p.link)p.link.why=why});
 D.artifacts.forEach(a=>{a.translation=null;Object.assign(a,H.artifacts[a.id]);a.kind=H.kinds[a.kind]||a.kind});
 D.places.forEach(p=>Object.assign(p,H.places[p.id]));Object.entries(H.branches).forEach(([k,v])=>D.branches[k].name=v);
 D.events.forEach(e=>Object.assign(e,H.events[e.title]));D.leads.forEach(l=>Object.assign(l,H.leads[l.title]));
 ['open','proofs','log'].forEach(k=>D.research[k].forEach(o=>Object.assign(o,H.research[k][o.slot||o.title])));
 D.summary=H.summary;Object.assign(D.inquiry,H.inquiry)}
else D.artifacts.forEach(a=>{if(a.lang==='English')a.translation=null});
document.documentElement.lang=LANG;document.documentElement.dir=he?'rtl':'ltr';document.title=t('The Shilon family archive');
$('#brand').firstChild.data=t('Shilon family')+' ';$('#slabel').textContent=t('Search');$('#q').placeholder=t('Search people, documents, places');[['#q','Search'],['#palette','Search'],['#panel','Details'],['#viewer','Artifact']].forEach(([a,b])=>$(a).setAttribute('aria-label',t(b)));
$('#lang').textContent=he?'English':'עברית';$('#lang').lang=he?'en':'he';$('#lang').onclick=()=>{const l=he?'en':'he';store.set('lang',l);location.href=location.pathname+'?lang='+l+location.hash};

const ARTS=D.artifacts.filter(a=>!a.inquiry);
const P=by(D.people),A=by(D.artifacts),L=by(D.places),B=D.branches,leads=D.leads||[],ROOT='ido';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mark=s=>esc(s).replace(/⟨([^⟩]*)⟩/g,`<mark title="${t('Uncertain reading')}">$1</mark>`);
const paras=s=>(s||'').split('\n\n').map(x=>`<p>${mark(x)}</p>`).join('');
const NOIMG="data:image/svg+xml;charset=utf-8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 280'><rect width='420' height='280' fill='#ebe8de'/><rect x='160' y='78' width='100' height='124' rx='4' fill='#f6f4ed' stroke='#cfcabb' stroke-width='2'/><path d='M178 108h64M178 128h64M178 148h64M178 168h40' stroke='#cfcabb' stroke-width='3' stroke-linecap='round'/></svg>");
const img=a=>a.image===''?NOIMG:`media/${a.image||a.id}.jpg`,th=a=>a.image===''?NOIMG:`media/thumb/${a.image||a.id}.jpg`;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- relationships ---- */
const slot={};(function walk(id,n){if(!id||!P[id])return;slot[n]=id;P[id].n??=n;walk(P[id].father,2*n);walk(P[id].mother,2*n+1)})(ROOT,1);
const gen=n=>Math.floor(Math.log2(n)),ordinal=n=>n+(['th','st','nd','rd'][(n%100>10&&n%100<14)?0:n%10]||'th');
const greats=k=>k<=0?'':k===1?'great-':ordinal(k)+' great-';
function rel(p){if(he)return relHe(p);if(p.id===ROOT)return'You';const f=p.sex==='f';
 if(p.n){const g=gen(p.n);return g===1?(f?'Mother':'Father'):cap(greats(g-2)+(f?'grandmother':'grandfather'))}
 if(p.relation)return p.relation;
 const a=P[p.father]?.n||P[p.mother]?.n;if(a){const g=gen(a);return g===0?(f?'Daughter':'Son'):g===1?(f?'Sister':'Brother'):g===2?(f?'Aunt':'Uncle'):cap(greats(g-2)+(f?'aunt':'uncle'))}return'Relative'}
function relHe(p){const f=p.sex==='f';if(p.id===ROOT)return'במרכז האילן';
 if(p.n){const g=gen(p.n);return g===1?(f?'אמא':'אבא'):g===2?(f?'סבתא':'סבא'):g===3?(f?'סבתא רבתא':'סבא רבא'):`${f?'אם':'אב'} קדמון, ${g} דורות אחורה`}
 if(p.relation)return p.relation;const a=P[p.father]?.n||P[p.mother]?.n;if(!a)return f?'קרובת משפחה':'קרוב משפחה';
 const g=gen(a);return g===0?(f?'בת':'בן'):g===1?(f?'אחות':'אח'):g===2?(f?'דודה':'דוד'):`${f?'אחות':'אח'} של ${short(P[slot[a>>1]])}`}
const cap=s=>s[0].toUpperCase()+s.slice(1);
const life=p=>p.living?'':[p.born&&(p.died?dt(p.born):(he?(p.sex==='f'?'נולדה ':'נולד '):'born ')+dt(p.born)),p.died&&(p.born?dt(p.died):(he?(p.sex==='f'?'מתה ':'מת '):'died ')+dt(p.died))].filter(Boolean).join(' – ');
const yr=s=>(String(s||'').match(/\b(1[5-9]|20)\d\d\b/)||[])[0];
const yrs=p=>{const s=yrsEn(p);return he?s.replace(/^b\. /,p.sex==='f'?'נולדה ':'נולד ').replace(/^d\. /,p.sex==='f'?'מתה ':'מת ').replace('by ','עד ').replace(/before/,'לפני').replace(/after/,'אחרי').replace(/about (.*)/,'$1 בערך'):s};
const yrsEn=p=>{if(p.living)return'';const b=yr(p.born),d=yr(p.died);if(/^(by|before) /.test(p.died||''))return b?`${b} – by ${d}`:`d. by ${d}`;if(/between/.test(p.died||'')){const e=p.died.match(/\d{4}/g)[1];return b?`${b} – by ${e}`:`d. by ${e}`};return b&&d?`${b} – ${d}`:b?`b. ${b}`:d?`d. ${/c\.|before|after|between/.test(p.died)?p.died.replace(/ Jul/,''):d}`:''};
const inits=p=>p.name.replace(/\(.*?\)|,.*/g,'').trim().split(/\s+/).filter((_,i,a)=>i===0||i===a.length-1).map(w=>w[0]).join('');
const ava=(p,photo)=>p.photo&&photo!==false?`<img class="ava" alt="" src="media/${p.photo}.jpg">`:`<span class="ava" aria-hidden="true" style="background:${B[p.branch].color};color:${B[p.branch].ink}">${esc(inits(p))}</span>`;
const short=p=>p.name.replace(/, born.*/,'').replace(/\s*\(.*?\)/g,'');
const chip=id=>{const p=P[id];return`<button data-p="${id}" style="background:${B[p.branch].color}88">${esc(short(p))}</button>`};
const grade=g=>`<span class="g ${g}">${t(g)}</span>`;

/* ---- events: written ones plus births and deaths from people ---- */
const lc=s=>s.replace(/^between (\d+).*/,'$1');
const events=[...(D.events||[])];
D.people.filter(p=>!p.living).forEach(p=>[['born','Birth','bornPlace'],['died','Death','diedPlace']].forEach(([k,ty,pl])=>{const y=yr(lc(p[k]||''));
 if(y&&!/^(by|before|after) /.test(p[k])&&!events.some(e=>e.type===ty&&e.people[0]===p.id))events.push({y:+y,date:p[k],title:he?`${ty==='Birth'?(p.sex==='f'?'לידתה':'לידתו'):(p.sex==='f'?'מותה':'מותו')} של ${short(p)}`:`${ty} of ${short(p)}`,people:[p.id],place:L[p[pl]]?p[pl]:null,type:ty,sources:ARTS.filter(a=>a.people.includes(p.id)&&a.proves?.includes(p.id+'.'+k)).map(a=>a.id)})}));
events.sort((a,b)=>a.y-b.y||(a.o||0)-(b.o||0));

/* ---- chrome ---- */
const VIEWS=['Tree','Artifacts','Timeline','Places','Summary'];let cur='';
$('#nav').innerHTML=VIEWS.map(v=>`<button data-v="${v.toLowerCase()}">${t(v)}</button>`).join('');
$('#nav').onclick=e=>e.target.dataset.v&&go(e.target.dataset.v);
const go=v=>location.hash=v;
const fsBtn=`<div class="pill"><button id="fs" aria-label="${t('Full screen')}" title="${t('Full screen')}">⛶</button></div>`;
const zoomPill=`<div class="pill"><button id="zo" aria-label="${t('Zoom out')}">−</button><span class="num" id="zn">100%</span><button id="zi" aria-label="${t('Zoom in')}">+</button></div>`;
document.addEventListener('click',e=>{const n=e.target.closest('[data-p],[data-a],[data-pl],#fs,#brand,[data-m]');
 if(!e.target.closest('#brandmenu,#brand'))$('#brandmenu').hidden=true;if(!n)return;
 if(n.dataset.p){closeViewer();closePal();person(n.dataset.p,pTab==='Family'&&n.closest('#pb')?'Family':'Story')}
 else if(n.dataset.a){closePal();openArt(n.dataset.a,n.dataset.set)}
 else if(n.dataset.pl){closePal();closeViewer();if(cur!=='places'){pendingPlace=n.dataset.pl;go('places')}else mapGo(n.dataset.pl)}
 else if(n.id==='fs'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}
 else if(n.id==='brand')$('#brandmenu').hidden=!$('#brandmenu').hidden;
 else if(n.dataset.m){$('#brandmenu').hidden=true;closePal();misc(n.dataset.m)}});
$('#brandmenu').innerHTML=[['proofs','Proof briefs','Why each proven link is proven']].map(([k,n,s])=>`<button data-m="${k}">${t(n)}<small>${t(s)}</small></button>`).join('');

/* ---- panel ---- */
const panel=$('#panel');let lastFocus,pTab='Story';
function show(html){if(panel.hidden)lastFocus=document.activeElement;panel.innerHTML=`<button class="x" aria-label="${t('Close')}" id="px">✕</button>`+html;panel.hidden=false;panel.scrollTop=0;$('#px').onclick=closePanel;$('#px').focus({preventScroll:true})}
function closePanel(){panel.hidden=true;d3.selectAll('.seg.on,.mk.on').classed('on',false);lastFocus?.focus?.({preventScroll:true})}
function person(id,tab='Story'){const p=P[id];stamp(id);pTab=tab;
 const arts=ARTS.filter(a=>a.people.includes(id)),ev=events.filter(e=>e.people.includes(id));
 const kids=D.people.filter(x=>x.father===id||x.mother===id),sibs=D.people.filter(x=>x.id!==id&&((x.father&&x.father===p.father)||(x.mother&&x.mother===p.mother)));
 const row=x=>`<button class="row" data-p="${x.id}">${ava(x)}<span><b>${esc(x.name)}</b><span class="meta">${rel(x)}${yrs(x)?' · '+yrs(x):''}</span></span></button>`;
 const link=p.link?`<div class="note"><p>${grade(p.link.grade)}</p><p>${esc(p.link.why)}</p></div>`:'';
 const mine=leads.filter(l=>l.person===id);
 const body={Story:()=>p.living?`<p>${he?`הארכיון מציג רק שם, כי ייתכן שמדובר באדם חי.`:`${esc(short(p))} may be living, so this archive shows only a name.`}</p>${link}`:
   `${paras(p.story)}${arts.length?`<h3>${t('Artifacts')}</h3><div class="strip">${arts.map(a=>`<button data-a="${a.id}" data-set="p:${id}" aria-label="${esc(a.title)}"><img src="${th(a)}" alt="${esc(a.title)}"></button>`).join('')}</div>`:''}
    ${ev.length?`<h3>${t('Life events')}</h3>${ev.map(evHtml).join('')}`:''}`,
  Family:()=>`<h3>${t('Parents')}</h3>${['father','mother'].map(k=>p[k]?row(P[p[k]]):`<p class="meta">${he?(k==='father'?'האב עוד לא נמצא':'האם עוד לא נמצאה'):cap(k)+' not found yet'}</p>`).join('')}
    ${(p.spouses||[]).length?`<h3>${t('Married')}</h3>${p.spouses.map(s=>row(P[s])).join('')}`:''}${kids.length?`<h3>${t('Children')}</h3>${kids.map(row).join('')}`:''}${sibs.length?`<h3>${t('Brothers and sisters')}</h3>${sibs.map(row).join('')}`:''}`,
  Sources:()=>`${link}${p.living?'':arts.map(a=>`<div class="ev"><button class="src" data-a="${a.id}" data-set="p:${id}">${esc(a.title)}</button><div class="meta">${esc(dt(a.date))} · ${esc(a.ref)}</div></div>`).join('')||`<p>${t('No document yet.')}</p>`}`,
  Notes:()=>`${p.aka?`<p>${t('Also written')}: <bdi>${p.aka.map(esc).join('; ')}</bdi></p>`:''}${(p.notes||[]).map(n=>`<div class="note"><p>${esc(n)}</p></div>`).join('')}${mine.map(leadHtml).join('')}${!(p.notes||p.aka||mine.length)?`<p>${t('No notes yet.')}</p>`:''}`};
 show(`<div class="head">${ava(p)}<div><h2>${esc(p.name)}</h2><div class="meta">${rel(p)}${life(p)?' · '+esc(life(p)):''}</div>${he?`<div class="meta"><bdi>${esc(p.en)}</bdi></div>`:p.he?`<div class="meta"><bdi>${esc(p.he)}</bdi></div>`:''}</div></div>
 ${p.n?`<button class="act" id="sit">${t('Show in tree')}</button>`:''}${p.geni?`<p>${gLink(p)}</p>`:''}<div class="tabs" role="tablist">${Object.keys(body).map(k=>`<button role="tab" aria-selected="${k===tab}" data-t="${k}">${t(k)}</button>`).join('')}</div><div id="pb">${body[tab]()}</div>`);
 panel.querySelector('.tabs').onclick=e=>{const k=e.target.dataset.t;if(!k)return;pTab=k;panel.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b===e.target));$('#pb').innerHTML=body[k]()};
 if(p.n)$('#sit').onclick=()=>{focusN=p.n;if(cur==='tree')tree.focus(p.n);else go('tree')};
 d3.selectAll('.seg').classed('on',d=>d?.n===p.n&&!!p.n)}
const gLink=p=>p.geni?`<a class="src" href="https://www.geni.com/people/x/${esc(p.geni)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(short(p))}, ${t('Page on Geni')}">${t('Page on Geni')}</a>`:'';
const evHtml=e=>`<div class="ev"><b>${esc(e.title)}</b><div class="meta">${esc(dt(e.date||e.y))}${e.place?' · '+esc(L[e.place].name):''}${e.grade?' '+grade(e.grade):''}</div>${(e.sources||[]).map(s=>`<button class="src" data-a="${s}">${esc(A[s].title)}</button>`).join('<br>')}</div>`;
const srcs=l=>(l.links||[]).map(u=>`<a class="src" href="${esc(u.url)}" target="_blank" rel="noopener noreferrer">${esc(u.title)}</a>`).join('<br>');
const leadHtml=l=>`<div class="note"><p>${grade(l.grade)}</p><p><b>${esc(l.title)}</b></p><p>${mark(l.claim)}</p><p class="meta"><b>${t('Caution')}.</b> ${esc(l.caution)}</p><p class="meta"><b>${t('Would settle it')}.</b> ${esc(l.settle)}</p>${srcs(l)}</div>`;
function famHtml(){
 const line=p=>`<div class="fam"><button class="row" data-p="${p.id}">${ava(p)}<span><b>${esc(p.name)}</b><span class="meta">${rel(p)}${yrs(p)?' · '+yrs(p):''}</span></span></button>${gLink(p)}</div>`;
 const node=p=>{const kids=D.people.filter(x=>x.father===p.id||x.mother===p.id);return line(p)+(p.spouses||[]).map(s=>line(P[s])).join('')+(kids.length?`<div class="famkids">${kids.map(node).join('')}</div>`:'')};
 const sibs=p=>D.people.filter(x=>x.id!==p.id&&((x.father&&x.father===p.father)||(x.mother&&x.mother===p.mother)));
 const b=P.benny,m=P.batya,h=s=>`<h3>${s}</h3>`;
 return`<h2 style="font-size:30px;margin-bottom:18px">${t('Family today')}</h2><p class="meta">${he?'השמות באים מאילן המשפחה ב־Geni. תאריכים של אנשים חיים לא מוצגים כאן. הם בדפים שלהם ב־Geni, וכדי לראות אותם צריך להתחבר שם לחשבון עם הרשאה.':'The names come from the family tree on Geni. Dates of living people are not shown here. They are on the Geni pages, which open only to a signed-in account with permission.'}</p>${h(he?'בני ובתיה, הילדים והנכדים':'Benny and Batya, children and grandchildren')}${node(b)}${h(he?'משפחת גראובארט: פאני, אחותה של פרימה, וצאצאיה':'The Graubart family: Fanny, Frima’s sister, and her descendants')}${node(P['feige-h'])}${h(he?'האחים של בני':'Benny’s brothers')}${sibs(b).map(node).join('')}${h(he?'האחיות של בתיה':'Batya’s sisters')}${sibs(m).map(node).join('')}`}
function misc(k){if(k==='inquiry')return go('simcha');const R=D.research||{};
 if(k==='family')show(famHtml());
 if(k==='leads')show(`<h2 style="font-size:30px;margin-bottom:18px">${t('Leads')}</h2><p class="meta">${t('None of these is in the family tree. They are here so they can be tested.')}</p>${leads.map(leadHtml).join('')||`<p>${t('No leads yet.')}</p>`}`);
 if(k==='open')show(`<h2 style="font-size:30px;margin-bottom:18px">${t('Open questions')}</h2>${(R.open||[]).map(o=>`<div class="ev"><b>${esc(o.slot)}</b><p style="margin:4px 0">${esc(o.next)}</p><div class="meta">${esc(o.where)}</div></div>`).join('')}`);
 if(k==='proofs')show(`<h2 style="font-size:30px;margin-bottom:18px">${t('Proof briefs')}</h2>${(R.proofs||[]).map(o=>`<h3>${esc(o.title)} ${grade(o.grade)}</h3>${paras(o.text)}${(o.sources||[]).map(s=>`<button class="src" data-a="${s}">${esc(A[s].title)}</button>`).join('<br>')}`).join('')}`);
 if(k==='log')show(`<h2 style="font-size:30px;margin-bottom:18px">${t('Research log')}</h2>${(R.log||[]).map(r=>`<h3>${esc(r.title)}</h3>${paras(r.text)}${r.blocked?.length?`<h3>${t('Blocked')}</h3>${r.blocked.map(b=>`<div class="ev"><b>${esc(b.site)}</b><div class="meta">${esc(b.why)} ${esc(b.action)}</div></div>`).join('')}`:''}${r.negative?.length?`<h3>${t('Searched without result')}</h3>${r.negative.map(b=>`<div class="ev"><b>${esc(b.site)}</b><div class="meta">${esc(b.what)}<br>${esc(b.result)}</div></div>`).join('')}`:''}`).join('')}`)}

/* ---- tree ---- */
let focusN=0,G=+store.get('gens2',0),showLeads=store.get('leads','1')==='1';const tree={};
function vTree(){const geni=(D.geni||[]).map(x=>he?{...x,name:x.he,years:x.yearsHe,born:x.bornHe,died:x.diedHe}:x),lead=by(geni,'slot'),maxG=Math.max(...Object.keys(slot).map(n=>gen(+n)),...geni.map(x=>gen(x.slot)-1));if(!G||G>maxG+1)G=maxG+1;
 $('#view').innerHTML='<div class="stage"><svg class="fan" role="group" aria-label="'+t('Family fan chart')+'"></svg></div><div class="legend"></div>';
 $('.legend').innerHTML=Object.entries(B).filter(([k])=>k!=='root').map(([,b])=>`<div><i style="background:${b.color}"></i>${b.name}</div>`).join('')+'<div>'+t('Paler colour: probable, not proven')+'</div>';
 $('#tools').innerHTML=`<div class="pill"><select id="gs" aria-label="${t('Generations')}">${d3.range(2,maxG+2).map(g=>`<option value="${g}" ${g===G?'selected':''}>${g+1} ${t('generations')}</option>`).join('')}</select></div>${zoomPill}${fsBtn}`;
 const svg=d3.select('.fan'),g=svg.append('g');svg.append('defs').html('<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#f6f4ed"/><line x1="0" y1="0" x2="0" y2="7" stroke="#a9a28c" stroke-width="2.2"/></pattern>');
 const R0=74,W=132,ri=k=>k?R0+(k-1)*W:0,arc=d3.arc();
 let nodes;
 const geom=n=>{const k=gen(n),i=n-2**k,w=Math.PI/2**k;return{k,a0:-Math.PI/2+i*w,a1:-Math.PI/2+(i+1)*w,r0:ri(k),r1:ri(k)+W}};
 const brOf=n=>{while(n>1){if(slot[n])return P[slot[n]].branch;n>>=1}return'root'};
 const nameAt=n=>slot[n]?P[slot[n]].name:lead[n]?.name,rows=x=>[['Dates',x.years],['Born in',x.born],['Died in',x.died],['Geni cites this, not checked',x.cites]].filter(q=>q[1]).map(q=>`<p><b>${t(q[0])}:</b> <bdi>${esc(q[1])}</bdi></p>`).join('');
 const geniShow=n=>{const x=lead[n],c=n>>1,f=n%2,kid=P[slot[c]]||(lead[c]&&{sex:c%2?'f':'m'}),lk=k=>nameAt(k)?`<button class="gk" data-n="${k}">${esc(nameAt(k))}</button>`:'';
  show(`<p class="meta">${t('Only on Geni')}</p><h2 style="font-size:30px;margin-bottom:12px">${esc(x.name)}</h2><p>${he?`${f?(kid.sex==='f'?'אמה':'אמו'):(kid.sex==='f'?'אביה':'אביו')} של`:`${f?'Mother':'Father'} of`} ${lk(c)}</p>${rows(x)}<div class="note"><p>${grade('Possible')}</p><p>${t('No record of this person has been seen. The name comes from trees that other users built on Geni.')}</p></div>${lead[2*n]||lead[2*n+1]?`<p>${he?'הורים':'Parents'}: ${[lk(2*n),lk(2*n+1)].filter(Boolean).join(', ')}</p>`:''}<p><a style="color:var(--accent)" href="${x.url}" target="_blank" rel="noopener">${t('Open on Geni')}</a></p>`);
  document.querySelectorAll('.gk').forEach(b=>b.onclick=()=>{const k=+b.dataset.n;slot[k]?person(slot[k]):geniShow(k);tree.focus(k)})};
 function draw(){g.selectAll('*').remove();nodes=[];for(let n=2;n<2**(G+1);n++){const q=geom(n);if(!slot[n]&&gen(n)>2&&!slot[n>>1]&&!(showLeads&&lead[n]))continue;nodes.push({n,...q,p:P[slot[n]],lead:!slot[n]&&showLeads?lead[n]:null})}
  const s=g.selectAll('path').data(nodes).join('path').attr('class',d=>'seg'+(d.p?'':d.lead?' lead':' empty')).attr('d',d=>arc({innerRadius:d.r0,outerRadius:d.r1,startAngle:d.a0,endAngle:d.a1})).attr('tabindex',0).attr('role','button')
   .attr('aria-label',d=>d.p?`${d.p.name}, ${rel(d.p)}`:d.lead?`${t('Only on Geni')}: ${d.lead.name}`:he?'הורה לא ידוע':`Unknown parent of ${P[slot[d.n>>1]]?.name||'an unknown ancestor'}`)
   .style('fill',d=>d.p?B[d.p.branch].color:d.lead?'url(#hatch)':null).style('fill-opacity',d=>d.p?(d.p.link?.grade==='Proven'||!d.p.link||d.p.living?1:.62):1);
  const act=(e,d)=>{if(e.defaultPrevented)return;if(d.p)person(d.p.id);else if(d.lead)geniShow(d.n);else{const c=P[slot[d.n>>1]];show(`<h2 style="font-size:28px;margin-bottom:12px">${he?(d.n%2?'האם עוד לא נמצאה':'האב עוד לא נמצא'):(d.n%2?'Mother':'Father')+' not found yet'}</h2>${c?`<p>${he?`${d.n%2?'אמו':'אביו'}/ה של ${esc(short(c))}.`.replace('אמו/ה',c.sex==='f'?'אמה':'אמו').replace('אביו/ה',c.sex==='f'?'אביה':'אביו'):`The ${d.n%2?'mother':'father'} of ${esc(short(c))}.`}</p>`:''}${((D.research?.open)||[]).filter(o=>o.child===c?.id).map(o=>`<div class="note"><p>${esc(o.next)}</p><p class="meta">${esc(o.where)}</p></div>`).join('')}${c?`<div class="who">${chip(c.id)}</div>`:''}`)}
   svg.selectAll('.seg').classed('on',x=>x?.n===d.n)};
  s.on('click',act).on('keydown',(e,d)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(e,d)}});
  s.on('mousemove',(e,d)=>{const p=$('#tip');p.hidden=false;p.textContent=d.p?d.p.name:d.lead?d.lead.name+(d.lead.years?', '+d.lead.years:'')+'. '+t('Only on Geni'):t('Not found yet');p.style.left=e.clientX+'px';p.style.top=e.clientY+'px'}).on('mouseleave',()=>$('#tip').hidden=true);
  nodes.forEach(d=>{const m=(d.a0+d.a1)/2,r=(d.r0+d.r1)/2,x=Math.sin(m)*r,y=-Math.cos(m)*r,chord=(d.a1-d.a0)*r,deg=m*180/Math.PI,radial=chord<96;
   const rot=radial?deg+(m<0?90:-90):deg,room=radial?W-14:Math.min(chord-14,190),hgt=radial?chord:W;
   const tx=g.append('g').attr('transform',`translate(${x},${y})rotate(${rot})`);
   if(!d.p){const txt=d.lead?d.lead.name:t('unknown');const fs=Math.min(12,hgt*.4);const e=tx.append('text').attr('class',d.lead?'':'un').style('font-size',fs+'px').attr('dy','.35em').text(txt);if(d.lead)e.attr('stroke','#f6f4ed').attr('stroke-width',4).attr('paint-order','stroke');fit(e,room,fs);if(d.lead?.years&&hgt>30){e.attr('y',-6);fit(tx.append('text').attr('class','dt').attr('y',11).style('font-size','9px').style('fill','#5d5848').attr('stroke','#f6f4ed').attr('stroke-width',3).attr('paint-order','stroke').text(d.lead.years),room,9)}return}
   const nm=d.p.name.replace(/, born.*/,'').replace(/^(.*?) \((.*?)\)(.*)/,'$1$3'),words=nm.split(' '),two=!radial&&words.length>1,fs=radial?Math.min(14,hgt*.3):16,sub=yrs(d.p);
   const lines=two?[words.slice(0,-1).join(' '),words.at(-1)]:[nm];const lh=fs*1.1,tot=lines.length*lh+(sub?lh*.85:0);let yy=-tot/2+lh*.78;
   lines.forEach(l=>{const e=tx.append('text').attr('y',yy).style('font-size',fs+'px').text(l);fit(e,room,fs);yy+=lh});
   if(sub){const e=tx.append('text').attr('class','dt').attr('y',yy-lh*.08).style('font-size',Math.min(10,fs*.68)+'px').text(sub);fit(e,room,Math.min(10,fs*.68))}});
  g.append('circle').attr('r',R0-6).attr('fill','#fffefa').attr('class','seg').datum({n:1}).on('click',()=>person(ROOT)).attr('tabindex',0).attr('role','button').attr('aria-label',P[ROOT].name).on('keydown',e=>e.key==='Enter'&&person(ROOT));
  const w=P[ROOT].name.split(' ');w.forEach((x,i)=>g.append('text').attr('y',(i-(w.length-1)/2)*20-10).attr('dy','.35em').style('font-size','19px').text(x))}
 function fit(e,room,fs){const w=e.node().getComputedTextLength();if(w>room)e.style('font-size',Math.max(3.5,fs*room/w)+'px')}
 const zoom=d3.zoom().scaleExtent([.15,8]).on('zoom',e=>{g.attr('transform',e.transform);$('#zn').textContent=Math.round(e.transform.k*100)+'%'});svg.call(zoom).on('dblclick.zoom',null);
 const size=()=>[innerWidth,innerHeight];
 const home=()=>{const[w,h]=size(),R=ri(G)+W,k=Math.min((w-50)/(2*R),(h-190)/(R+R0));return d3.zoomIdentity.translate(w/2,h-(w<820?160:112)-R0*k).scale(k)};
 const move=t=>reduce?svg.call(zoom.transform,t):svg.transition().duration(800).ease(d3.easeCubicInOut).call(zoom.transform,t);
 tree.focus=n=>{if(gen(n)>G){G=gen(n);draw();$('#gs').value=G}const d=geom(n),m=(d.a0+d.a1)/2,r=(d.r0+d.r1)/2,[w,h]=size(),k=1.5,pw=w>820?450:0,x=n===1?0:Math.sin(m)*r,y=n===1?0:-Math.cos(m)*r;move(d3.zoomIdentity.translate((he?pw:0)+(w-pw)/2-x*k,h/2-y*k).scale(k));svg.selectAll('.seg').classed('on',q=>q?.n===n)};
 draw();svg.call(zoom.transform,home());
 $('#zi').onclick=()=>svg.transition().duration(250).call(zoom.scaleBy,1.4);$('#zo').onclick=()=>svg.transition().duration(250).call(zoom.scaleBy,1/1.4);$('#zn').onclick=()=>move(home());$('#zn').title=t('Fit whole family');$('#zn').style.cursor='pointer';
 $('#gs').onchange=e=>{G=+e.target.value;store.set('gens2',G);draw();move(home())};void 0;
 onresize=()=>cur==='tree'&&svg.call(zoom.transform,home());
 if(focusN){const n=focusN;focusN=0;tree.focus(n)}}

/* ---- artifacts ---- */
let artMode='Gallery';const artSort=[...ARTS].sort((a,b)=>(!!a.undated-!!b.undated)||a.year-b.year);let gz=1;
const subnav=(opts,val,cb)=>{$('#sub').innerHTML=opts.map(o=>`<button data-o="${o}" aria-pressed="${o===val}">${t(o)}</button>`).join('');$('#sub').onclick=e=>{if(e.target.tagName==='BUTTON')cb(e.target.dataset.o)}};
function vArt(){subnav(['Gallery','Index'],artMode,m=>{artMode=m;vArt()});
 $('#view').innerHTML=`<div class="page">${artMode==='Gallery'?`<div class="gal" style="grid-template-columns:${gz===1?'':`repeat(auto-fill,minmax(${150*gz}px,1fr))`}">${artSort.map(a=>`<button data-a="${a.id}"><img loading="lazy" style="max-height:${210*gz}px" src="${gz>1.3?img(a):th(a)}" alt=""><span>${esc(a.title)}</span></button>`).join('')}</div>`:
 `<table><tbody>${artSort.map(a=>`<tr class="k" data-a="${a.id}" tabindex="0"><td class="meta">${esc(dt(a.date))}</td><td>${esc(a.title)}</td><td class="meta">${esc(a.kind)}</td><td class="meta">${a.people.slice(0,3).map(p=>esc(short(P[p]))).join(', ')}</td></tr>`).join('')}</tbody></table>`}</div>`;
 $('#view').querySelectorAll('tr.k').forEach(r=>r.onkeydown=e=>e.key==='Enter'&&openArt(r.dataset.a));
 $('#tools').innerHTML=(artMode==='Gallery'?zoomPill:'')+fsBtn;if($('#zi')){$('#zn').textContent=Math.round(gz*100)+'%';$('#zi').onclick=()=>{gz=Math.min(2.4,gz*1.25);vArt()};$('#zo').onclick=()=>{gz=Math.max(.7,gz/1.25);vArt()}}}
const vw=$('#viewer');let set=[],ix=0,prevF;
function openArt(id,s){stamp(id);prevF=vw.hidden?document.activeElement:prevF;set=A[id].inquiry?D.inquiry.docs.map(d=>A[d]):s?.startsWith('p:')?artSort.filter(a=>a.people.includes(s.slice(2))):artSort;ix=set.findIndex(a=>a.id===id);if(ix<0){set=artSort;ix=set.findIndex(a=>a.id===id)}drawArt()}
function drawArt(){const a=set[ix],pool=a.inquiry?set:artSort,all=pool.indexOf(a)+1,T=[['Original',a.text],['English',a.translation]].filter(x=>x[1]);
 vw.hidden=false;document.body.classList.add('lock');
 vw.innerHTML=`<div class="pic"><div class="cnt">${String(all).padStart(3,'0')} / ${pool.length}</div><div class="im"><img src="${img(a)}" alt="${esc(a.title)}" draggable="false"></div><div class="cap"><b>${esc(a.title)}</b><span>${esc(dt(a.date))} · ${esc(a.ref)}</span></div>${ix?`<button class="nx p" aria-label="${t('Previous')}">${he?'›':'‹'}</button>`:''}${ix<set.length-1?`<button class="nx n" aria-label="${t('Next')}">${he?'‹':'›'}</button>`:''}</div>
 <div class="side"><button class="x" aria-label="${t('Close viewer')}" id="vx">✕</button><div class="meta" style="color:#aba89d">${esc(a.kind)} · ${esc(dt(a.date))}</div><h2>${esc(a.title)}</h2><p>${mark(a.summary)}</p>
 ${a.facts?`<h3>${t('Key facts')}</h3><ul>${a.facts.map(f=>`<li><p style="margin:0">${mark(f)}</p></li>`).join('')}</ul>`:''}
 ${T.length?`<h3>${t('Transcription')}${a.lang?' · '+a.lang.split(', ').map(l=>he&&l==='English'?'אנגלית':t(l)).join(', '):''}</h3>${T.length>1?`<div class="tabs">${T.map((x,i)=>`<button aria-selected="${i===T.length-1}" data-i="${i}">${t(x[0])}</button>`).join('')}</div>`:''}<div class="tr" dir="auto">${mark(T.at(-1)[1])}</div><p style="font-size:12px;color:#aba89d">${t('Highlighted words are uncertain readings.')}</p>`:''}
 ${a.people.length?`<h3>${t('People')}</h3>${a.people.map(p=>`<button class="lnk" data-p="${p}">${esc(P[p].name)}</button>`).join('')}`:''}
 ${a.related?.length?`<h3>${t('Related documents')}</h3>${a.related.map(r=>`<button class="lnk" data-a="${r}">${esc(A[r].title)}</button>`).join('')}`:''}
 ${(ps=>ps.length?`<h3>${t(ps.length>1?'Places':'Place')}</h3>${ps.map(({g,n})=>`<div class="plcard">${pinOf(g)?`<button data-pl="${pinOf(g)}">${esc(plLabel(g,n))}</button>`:`<b data-nopl>${esc(plLabel(g,n))}</b>`}${nowHtml(g,n)}</div>`).join('')}`:'')(artPlaces(a))}<h3>${t('Source')}</h3><p>${a.url?`<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" style="color:inherit">${esc(a.ref)}</a>`:esc(a.ref)}</p></div>`;
 const tb=vw.querySelector('.tabs');if(tb)tb.onclick=e=>{const i=e.target.dataset.i;if(i==null)return;tb.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b===e.target));vw.querySelector('.tr').innerHTML=mark(T[i][1])};
 const step=d=>{if(set[ix+d]){ix+=d;drawArt()}};vw.step=step;vw.querySelector('.nx.p')?.addEventListener('click',()=>step(-1));vw.querySelector('.nx.n')?.addEventListener('click',()=>step(1));$('#vx').onclick=closeViewer;$('#vx').focus();
 const im=d3.select(vw).select('.im'),el=im.select('img');im.call(d3.zoom().scaleExtent([1,9]).on('zoom',e=>el.style('transform',`translate(${e.transform.x}px,${e.transform.y}px) scale(${e.transform.k})`).style('transform-origin',`${-el.node().offsetLeft+im.node().offsetLeft}px ${-el.node().offsetTop+im.node().offsetTop}px`)))}
function closeViewer(){if(vw.hidden)return;vw.hidden=true;document.body.classList.remove('lock');prevF?.focus?.({preventScroll:true})}

/* ---- timeline ---- */
let tlMode='Stories';
function vTime(){subnav(['Stories','All events'],tlMode,m=>{tlMode=m;vTime();scrollTo(0,0)});$('#tools').innerHTML=fsBtn;
 const list=tlMode==='Stories'?events.filter(e=>e.text):events;
 $('#view').innerHTML=`<div class="page tl">${d3.groups(list,e=>e.y).map(([y,es])=>`<section class="y"><h2>${y}</h2><div>${es.map(e=>{if(tlMode!=='Stories')return`<div class="allev"><b>${esc(e.title)}</b><span class="meta">${esc(dt(e.date||y))}${e.place?' · '+esc(L[e.place].name):''}</span><div class="who">${e.people.map(chip).join('')}</div>${(e.sources||[]).map(s=>`<button class="src" data-a="${s}">${esc(A[s].title)}</button>`).join(' · ')}</div>`;const s=A[e.image||e.sources?.[0]];
 return`<article class="st ${s?'':'one'}">${s?`<button data-a="${s.id}" aria-label="${esc(s.title)}"><img loading="lazy" src="${th(s)}" alt=""></button>`:''}<div><h3>${esc(e.title)}</h3><p>${mark(e.text)}</p><div class="who">${e.people.map(chip).join('')}${e.grade&&e.grade!=='Proven'?grade(e.grade):''}</div></div></article>`}).join('')}</div></section>`).join('')}</div>`}

/* ---- places ---- */
let pendingPlace=null,yF=[0,3000],mapGo,showMen=true,plSel=null;
const noEv=id=>!events.some(e=>e.place===id);
const plEv=(id)=>events.filter(e=>e.place===id&&e.y>=yF[0]&&e.y<=yF[1]);
function vPlaces(){const ys=events.filter(e=>e.place).map(e=>e.y),mn=Math.min(...ys),mx=Math.max(...ys);yF=[mn,mx];
 $('#view').innerHTML='<div class="stage"><svg class="map" role="group" aria-label="'+t('Map of family places')+'"></svg></div>';
 $('#tools').innerHTML=`<div class="pill"><label>${t('From')} <select id="y0">${d3.range(Math.floor(mn/10)*10,mx+1,10).map(y=>`<option>${y}</option>`).join('')}</select></label><label>${t('to')} <select id="y1">${d3.range(Math.floor(mn/10)*10+10,mx+11,10).map(y=>`<option ${y>mx-0&&y-10<=mx?'selected':''}>${y}</option>`).join('')}</select></label></div><div class="pill"><label><input type="checkbox" id="men" ${showMen?'checked':''}> ${t('Only mentioned')}</label></div><div class="pill"><button id="allpl">${t('All places')}</button></div>${zoomPill}${fsBtn}`;
 const svg=d3.select('.map'),w=innerWidth,h=innerHeight,g=svg.append('g'),mk=svg.append('g');
 const pr=d3.geoMercator().center([24,43.2]).scale(Math.min(w,h*1.3)*(w>820?.93:1.05)).translate([w/2,h/2-(w>820?4:0)]),path=d3.geoPath(pr);
 svg.insert('rect','g').attr('width',4000).attr('height',4000).attr('class','water');
 g.append('path').attr('class','land').attr('d',path(topojson.feature(GEO.world,GEO.world.objects.countries)));g.append('path').attr('class','river').attr('d',path({type:'GeometryCollection',geometries:GEO.rivers.features.map(f=>f.geometry)}));
 let T=d3.zoomIdentity;
 function marks(){const pts=PINS.map(p=>({p,c:p.g?0:plEv(p.id).length,xy:T.apply(pr([p.lon,p.lat]))})).filter(x=>x.c||(showMen&&(x.p.g||noEv(x.p.id)))).sort((a,b)=>b.c-a.c),cl=[];
  pts.forEach(q=>{const c=cl.find(c=>Math.hypot(c.xy[0]-q.xy[0],c.xy[1]-q.xy[1])<44);c?(c.m.push(q),c.c+=q.c):cl.push({xy:q.xy,m:[q],c:q.c})});
  const s=mk.selectAll('g').data(cl,d=>d.m.map(m=>m.p.id).join()).join(e=>{const n=e.append('g').attr('class','mk').attr('tabindex',0).attr('role','button');n.append('circle');n.append('text').attr('class','c').attr('dy','.35em');n.append('text').attr('class','l');return n});
  s.classed('men',d=>!d.c).classed('on',d=>d.m.some(m=>m.p.id===plSel)).attr('transform',d=>`translate(${d.xy})`).attr('aria-label',d=>`${d.m.map(m=>m.p.name).join(', ')}: ${d.c?`${d.c} ${t('events')}`:t('No family event is recorded here')}`);s.select('circle').attr('r',d=>d.c?11+Math.min(12,Math.sqrt(d.c)*2.4):6);s.select('.c').text(d=>d.c||'');s.select('.l').attr('y',d=>d.c?28+Math.min(12,Math.sqrt(d.c)*2.4):21).text(d=>d.m[0].p.name+(d.m.length>1?` + ${d.m.length-1}`:''));
  /* in a crowd, the place with fewer events gives up its label until it is pointed at */
  const bx=[];cl.forEach(d=>{const r=d.c?11+Math.min(12,Math.sqrt(d.c)*2.4):6,[x,y]=d.xy;bx.push([x-r,y-r,x+r,y+r,d])});
  [...cl].sort((a,b)=>b.c-a.c).forEach(d=>{const[x,y]=d.xy,n=d.m[0].p.name.length+(d.m.length>1?4:0),hw=n*3.3,ly=y+(d.c?28+Math.min(12,Math.sqrt(d.c)*2.4):21),b=[x-hw,ly-11,x+hw,ly+4,d,1];d.nol=bx.some(o=>o[4]!==d&&(!d.c||o[5])&&o[0]<b[2]&&b[0]<o[2]&&o[1]<b[3]&&b[1]<o[3]);if(!d.nol)bx.push(b)});s.classed('nol',d=>d.nol);
  const act=(e,d)=>{if(d.m.length>1&&T.k<60){const b=d3.geoBounds({type:'MultiPoint',coordinates:d.m.map(m=>[m.p.lon,m.p.lat])}),[x0,y1]=pr(b[0]),[x1,y0]=pr(b[1]),k=Math.min(70,Math.max(T.k*2,.5/Math.max((x1-x0)/w,(y1-y0)/h,.004)));move(d3.zoomIdentity.translate(w/2-k*(x0+x1)/2,h/2-k*(y0+y1)/2).scale(k))}else{plSel=d.m[0].p.id;placePanel(d.m.map(m=>m.p.id));mk.selectAll('.mk').classed('on',x=>x===d)}};
  s.on('click',act).on('keydown',(e,d)=>e.key==='Enter'&&act(e,d))}
 const z=d3.zoom().scaleExtent([.6,80]).on('zoom',e=>{T=e.transform;g.attr('transform',T);marks();$('#zn').textContent=Math.round(T.k*100)+'%'});svg.call(z);const move=t=>reduce?svg.call(z.transform,t):svg.transition().duration(750).call(z.transform,t);svg.call(z.transform,d3.zoomIdentity);
 $('#zi').onclick=()=>svg.transition().duration(250).call(z.scaleBy,1.7);$('#zo').onclick=()=>svg.transition().duration(250).call(z.scaleBy,1/1.7);
 $('#y0').onchange=$('#y1').onchange=()=>{yF=[+$('#y0').value,+$('#y1').value];marks()};yF=[0,3000];plSel=null;marks();
 $('#men').onchange=e=>{showMen=e.target.checked;marks()};$('#allpl').onclick=allPlaces;
 mapGo=id=>{const p=PIN[id],[x,y]=pr([p.lon,p.lat]),k=p.g?20:6,pw=w>900?440:0;plSel=id;if((p.g||noEv(id))&&!showMen)$('#men').checked=showMen=true;svg.interrupt().call(z.transform,d3.zoomIdentity.translate((he?pw:0)+(w-pw)/2-k*x,h/2-k*y).scale(k));placePanel([id])};
 if(pendingPlace){const id=pendingPlace;pendingPlace=null;mapGo(id)}}
function placePanel(ids){const one=id=>{if(PIN[id].g||noEv(id))return menHtml({...PIN[id],g:PIN[id].g||GP[id]});const p=L[id],ev=events.filter(e=>e.place===id&&e.y>=yF[0]&&e.y<=yF[1]),pp=[...new Set(ev.flatMap(e=>e.people))],im=ARTS.filter(a=>a.place===id),y=ev.map(e=>e.y);
 return`<h2 style="font-size:32px" data-nopl>${esc(p.name)}</h2>${nowHtml(GP[id],'')}<div class="meta" data-nopl>${esc(p.country)}${y.length?` · ${Math.min(...y)}–${Math.max(...y)}`:''}<br>${pp.length} ${t('people')} · ${ev.length} ${t('events')} · ${im.length} ${t('images')}</div>${p.note?`<p style="margin-top:14px">${esc(p.note)}</p>`:''}
 ${im.length?`<div class="strip" style="margin:18px 0">${im.map(a=>`<button data-a="${a.id}" aria-label="${esc(a.title)}"><img src="${th(a)}" alt=""></button>`).join('')}</div>`:''}${inCity(GP[id].id)}<h3>${t('People and events')}</h3><input class="filter" placeholder="${t('Filter by name, year or event')}" aria-label="${t('Filter by name, year or event')}">
 <div>${pp.map(q=>`<div data-f="${esc((P[q].name+' '+ev.filter(e=>e.people.includes(q)).map(e=>e.title+' '+e.y).join(' ')).toLowerCase())}"><button class="row" data-p="${q}">${ava(P[q])}<span><b>${esc(P[q].name)}</b><span class="meta">${rel(P[q])}</span></span></button>${ev.filter(e=>e.people.includes(q)).map(e=>`<div class="meta" style="margin:0 0 8px;margin-inline-start:54px">${esc(dt(e.date||e.y))} · ${esc(e.title)}</div>`).join('')}</div>`).join('')}</div>`};
 show(ids.map(one).join('<br>'));panel.querySelectorAll('.filter').forEach(f=>f.oninput=()=>f.nextElementSibling.querySelectorAll('[data-f]').forEach(r=>r.hidden=!r.dataset.f.includes(f.value.toLowerCase())))}

/* ---- where a place is today: data/gazetteer.json ---- */
const GZ=D.gazetteer,GI=by(GZ),GP=by(GZ.filter(g=>g.place),'place'),GF={};
GZ.forEach(g=>[...g.he,...g.en].forEach(f=>GF[f]=g));
const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),alt=f=>f.sort((a,b)=>b.length-a.length).map(rx).join('|');
/* Hebrew names may carry prefix letters, and a leading vav doubles after them */
const GR=new RegExp(`(?<![\\p{L}׳])(?:([והבכלמש]{0,3})(ו?)(${alt(GZ.flatMap(g=>g.he))})|((?:\\d+ )?)(${alt(GZ.flatMap(g=>g.en))}))( \\d+(?!\\d|\\.\\d))?(?![\\p{L}׳])`,'gu');
const findPl=s=>[...String(s||'').replace(/[⟨⟩]/g,'').matchAll(GR)].filter(m=>!m[2]||m[3][0]==='ו').map(m=>{const g=GF[m[3]||m[5]],n=g.street?(m[4]||m[6]||'').trim():'',lead=m[3]||(n&&m[4])?0:(m[4]||'').length;
 return{g,n,at:m.index+lead,end:m.index+m[0].length-(n?0:(m[6]||'').length)}});
const mapUrl=(g,n)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(n?`${g.street} ${n}, ${g.city}`:g.q);
const mapA=(g,n)=>g.q?`<a href="${esc(mapUrl(g,n))}" target="_blank" rel="noopener noreferrer">${t('Open in Google Maps')} ↗</a>`:'';
const nowHtml=(g,n)=>`<div class="now"><div>${t('Today')}: <bdi dir="${he?'rtl':'ltr'}">${esc(g.now[LANG])}</bdi></div>${g.note?`<div class="nt">${esc(g.note[LANG])}</div>`:''}${mapA(g,n)}</div>`;
/* every place named in a document, its own place first */
function artPlaces(a){const m=new Map;if(GP[a.place])m.set(GP[a.place].id,{g:GP[a.place],n:''});[a.title,a.summary,...(a.facts||[]),a.translation,a.text].forEach(x=>findPl(x).forEach(f=>{const o=m.get(f.g.id);if(!o||(!o.n&&f.n))m.set(f.g.id,f)}));return[...m.values()]}
const plLabel=(g,n)=>(g.place?L[g.place].name:g[LANG][0])+(n?' '+n:'');
const pop=document.body.appendChild(document.createElement('div'));pop.id='plpop';pop.hidden=true;pop.setAttribute('role','dialog');let popF;
function closePop(back){if(pop.hidden)return;pop.hidden=true;popF?.setAttribute('aria-expanded','false');if(back)popF?.focus({preventScroll:true})}
function openPop(el){closePop();popF=el;const g=GI[el.dataset.g],n=el.dataset.n;pop.innerHTML=`<b>${esc(plLabel(g,n))}</b>${nowHtml(g,n)}${pinOf(g)?`<button data-pl="${pinOf(g)}">${t('On the family map')}</button>`:''}`;pop.setAttribute('aria-label',plLabel(g,n));pop.hidden=false;el.setAttribute('aria-expanded','true');
 const b=el.getClientRects()[0],w=pop.offsetWidth,h=pop.offsetHeight;pop.style.left=Math.max(8,Math.min(innerWidth-w-8,b.left+b.width/2-w/2))+'px';pop.style.top=(b.bottom+h+14>innerHeight?Math.max(8,b.top-h-6):b.bottom+6)+'px';pop.querySelector('a,button')?.focus({preventScroll:true})}
document.addEventListener('click',e=>{const p=e.target.closest('.plc');if(p){e.stopPropagation();e.preventDefault();openPop(p)}else if(!pop.contains(e.target))closePop();else if(e.target.closest('[data-pl]'))setTimeout(closePop)},true);
document.addEventListener('keydown',e=>{if(e.target.classList?.contains('plc')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();openPop(e.target)}else if(e.key==='Escape'&&!pop.hidden){e.stopPropagation();closePop(true)}},true);
document.addEventListener('scroll',e=>{if(!pop.contains(e.target))closePop()},true);
/* every place on the map: those with family events, then those only named in the archive.
   A street or building sits under its city (in); regions, rivers and unidentified names have no pin; inquiry names stay off the family map */
const PINS=[...D.places,...GZ.filter(g=>g.ll&&!g.inquiry).map(g=>({id:g.id,name:g[LANG][0],lat:g.ll[0],lon:g.ll[1],g}))],PIN=by(PINS);
const pinOf=g=>g.inquiry?null:g.in?pinOf(GI[g.in]):g.place||(g.ll?g.id:null);
const inCity=id=>{const c=GZ.filter(g=>g.in===id&&!g.inquiry);return c.length?`<h3>${t('In the city')}</h3>${c.map(g=>`<div class="plrow"><b data-nopl>${esc(plLabel(g,''))}</b>${nowHtml(g,'')}</div>`).join('')}`:''};
let MEN;
function mentions(id){if(!MEN){MEN={};const add=(k,x,...ss)=>ss.flat().forEach(s=>typeof s==='string'&&findPl(s).forEach(f=>((MEN[f.g.id]??={})[k]??=new Set).add(x))),deep=o=>o&&typeof o==='object'?Object.values(o).flatMap(deep):[o],R=D.research||{};
 ARTS.forEach(a=>[...artPlaces(a),...findPl(a.ref)].forEach(f=>((MEN[f.g.id]??={}).a??=new Set).add(a.id)));D.people.forEach(p=>{const{id,en,he,name,aka,...o}=p;add('p',p.id,deep(o))});events.forEach(e=>add('e',e,e.title,e.text));add('m','leads',deep(leads));['open','proofs','log'].forEach(k=>add('m',k,deep(R[k])))}
 return MEN[id]||{}}
function menHtml(p){const ms=[p.g,...GZ.filter(g=>g.in===p.id&&!g.inquiry)].map(g=>mentions(g.id)),all=k=>[...new Set(ms.flatMap(m=>[...(m[k]||[])]))],a=all('a'),pp=all('p'),ev=all('e'),m=all('m'),M={leads:'Leads',open:'Open questions',proofs:'Proof briefs',log:'Research log'};
 return`<h2 style="font-size:32px" data-nopl>${esc(p.name)}</h2>${nowHtml(p.g,'')}<div class="meta">${t('No family event is recorded here')}</div>${inCity(p.id)}
 ${a.length?`<h3>${t('Artifacts')}</h3>${a.map(x=>`<button class="row" data-a="${x}"><span><b>${esc(A[x].title)}</b><span class="meta">${esc(dt(A[x].date))}</span></span></button>`).join('')}`:''}${pp.length?`<h3>${t('Family')}</h3>${pp.map(q=>`<button class="row" data-p="${q}">${ava(P[q])}<span><b>${esc(P[q].name)}</b><span class="meta">${rel(P[q])}</span></span></button>`).join('')}`:''}${ev.length?`<h3>${t('Timeline')}</h3>${ev.map(e=>`<div class="meta" data-nopl>${esc(dt(e.date||e.y))} · ${esc(e.title)}</div>`).join('')}`:''}${m.length?`<h3>${t('Research')}</h3>${m.map(k=>`<button class="row" data-m="${k}"><b>${t(M[k])}</b></button>`).join('')}`:''}`}
function allPlaces(){const r=GZ.filter(g=>!g.inquiry).sort((a,b)=>plLabel(a,'').localeCompare(plLabel(b,''),LANG));
 show(`<h2 style="font-size:32px">${t('All places')}</h2><div class="meta">${r.length}</div><input class="filter" placeholder="${t('Filter places')}" aria-label="${t('Filter places')}"><div>${r.map(g=>{const p=pinOf(g);return`<div class="plrow" data-f="${esc(fold([...g.he,...g.en,g.now.he,g.now.en].join(' ')))}">${p?`<button data-pl="${p}">${esc(plLabel(g,''))}</button>`:`<b data-nopl>${esc(plLabel(g,''))}</b> <span class="meta">(${t('not on the map')})</span>`}${nowHtml(g,'')}</div>`}).join('')}</div>`);
 const f=panel.querySelector('.filter');f.oninput=()=>panel.querySelectorAll('[data-f]').forEach(r=>r.hidden=!r.dataset.f.includes(fold(f.value)))}
/* turn place names in running text into buttons */
const NOPL='button,a,svg,input,select,h1,.plc,.now,.g,.cnt,[data-nopl]';
function gloss(root){if(root.nodeType!==1||root.closest(NOPL))return;const w=document.createTreeWalker(root,5,{acceptNode:n=>n.nodeType===3?1:n.matches(NOPL)?2:3}),ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const s=n.data,f=findPl(s);if(!f.length)return;const o=document.createDocumentFragment();let i=0;f.forEach(x=>{o.append(s.slice(i,x.at));const e=document.createElement('span');e.className='plc';e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-haspopup','dialog');e.setAttribute('aria-expanded','false');e.dataset.g=x.g.id;e.dataset.n=x.n;e.textContent=s.slice(x.at,x.end);o.append(e);i=x.end});o.append(s.slice(i));n.replaceWith(o)})}
const plObs=new MutationObserver(ms=>{closePop();ms.forEach(m=>m.addedNodes.forEach(gloss))});['#view','#panel','#viewer'].forEach(s=>plObs.observe($(s),{childList:true,subtree:true}));

/* ---- summary ---- */
function vSum(){const S=D.summary,fn=[];const ft=x=>mark(x).replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[\^([\w-]+)\]/g,(_,k)=>{let i=fn.indexOf(k);if(i<0)i=fn.push(k)-1;return`<sup><button data-fn="${i+1}" aria-label="Footnote ${i+1}">${i+1}</button></sup>`});
 const body=S.chapters.map((c,i)=>`<section id="ch${i}"><div class="kick">${esc(c.kicker)}</div><h2>${esc(c.title)}</h2>${c.blocks.map(b=>b.img?`<figure><button data-a="${b.img}"><img loading="lazy" src="${img(A[b.img])}" alt="${esc(A[b.img].title)}"></button><figcaption>${ft(b.cap)}</figcaption></figure>`:b.quote?`<blockquote>${ft(b.quote)}</blockquote>`:`<p>${ft(b)}</p>`).join('')}</section>`).join('');
 const note=k=>A[k]?`${esc(A[k].title)}, ${esc(dt(A[k].date))}. ${esc(A[k].ref)}. <button class="src" data-a="${k}">${t('Open')}</button>`:linkify(S.notes[k]);
 $('#view').innerHTML=`<article class="book"><h1>${esc(S.title)}</h1><p class="lead">${esc(S.lead)}</p>${body}<section id="notes"><div class="kick">${t('Notes')}</div><h2>${t('Sources')}</h2><ol>${fn.map((k,i)=>`<li id="fn${i+1}">${note(k)}</li>`).join('')}</ol></section></article><div class="rail" aria-label="${t('Sections')}">${[...S.chapters.map(c=>c.title),t('Sources')].map((x,i)=>`<button data-s="${i}" aria-label="${esc(x)}"><i></i><span>${esc(x)}</span></button>`).join('')}</div>`;
 const secs=[...document.querySelectorAll('.book section')],rb=[...document.querySelectorAll('.rail button')];rb.forEach((b,i)=>b.onclick=()=>secs[i].scrollIntoView({behavior:reduce?'auto':'smooth'}));
 onscroll=()=>{if(cur!=='summary')return;let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});rb.forEach((b,i)=>b.classList.toggle('on',i===k))};onscroll();
 $('#view').querySelectorAll('[data-fn]').forEach(b=>b.onclick=()=>$('#fn'+b.dataset.fn).scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'}));
 $('#tools').innerHTML=`<div class="pill"><button id="pdf">${t('Print or save as PDF')}</button><button id="md">${t('Download text')}</button></div>${fsBtn}`;$('#pdf').onclick=()=>{document.querySelectorAll('.book img').forEach(i=>i.loading='eager');setTimeout(print,400)};
 $('#md').onclick=()=>{const plain=x=>x.replace(/[⟨⟩]/g,''),md=`# ${S.title}\n\n${S.lead}\n\n`+S.chapters.map(c=>`## ${c.title}\n\n${c.kicker}\n\n`+c.blocks.map(b=>b.img?`[${he?'תמונה':'Image'}: ${A[b.img].title}. ${plain(b.cap)}]`:b.quote?'> '+b.quote:plain(b)).join('\n\n')).join('\n\n')+'\n\n'+fn.map(k=>`[^${k}]: ${A[k]?`${A[k].title}, ${dt(A[k].date)}. ${A[k].ref}`:S.notes[k]}`).join('\n');const u=URL.createObjectURL(new Blob([md],{type:'text/markdown'})),l=document.createElement('a');l.href=u;l.download='family-story.md';l.click();setTimeout(()=>URL.revokeObjectURL(u),1e3)}}
const linkify=x=>esc(x).replace(/https?:\/\/[^\s]+[^\s.,)]/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer" dir="ltr">${u.length>70?u.slice(0,67)+'…':u}</a>`);

/* ---- inquiry: kept outside the tree ---- */
function vInq(){const I=D.inquiry;$('#tools').innerHTML=fsBtn;
 $('#view').innerHTML=`<article class="book inq"><h1>${esc(I.title)}</h1><p style="text-align:center">${grade(I.grade)}</p><p class="lead">${esc(I.lead)}</p>${I.sections.map(c=>`<section><h2>${esc(c.title)}</h2>${(c.blocks||[]).map(b=>`<p>${mark(b)}</p>`).join('')}${c.list?`<ul>${c.list.map(b=>`<li>${mark(b)}</li>`).join('')}</ul>`:''}</section>`).join('')}<section><h2>${t('Documents')}</h2><div class="gal">${I.docs.map(d=>`<button data-a="${d}"><img loading="lazy" src="${th(A[d])}" alt=""><span>${esc(A[d].title)}</span></button>`).join('')}</div></section></article>`}

/* ---- search ---- */
const pal=$('#palette'),q=$('#q'),fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');let sel=0,palF;
const idx=[...D.people.map(p=>({t:p.name,s:rel(p),k:'p',id:p.id,x:[p.name,p.en,p.he,...(p.aka||[])].join(' ')})),...ARTS.map(a=>({t:a.title,s:dt(a.date),k:'a',id:a.id,x:[a.title,a.kind,a.summary,a.text,a.translation,a.date].join(' ')})),...D.places.map(p=>({t:p.name,s:p.country,k:'pl',id:p.id,x:p.name+' '+p.country})),...GZ.filter(g=>!g.place&&pinOf(g)).map(g=>({t:plLabel(g,''),s:g.now[LANG],k:'pl',id:pinOf(g),x:[...g.he,...g.en,g.now.he,g.now.en].join(' ')})),].map(o=>({...o,x:fold(o.x||''),ft:fold(o.t)}));
function openPal(){palF=document.activeElement;pal.hidden=false;q.value='';hits();q.focus()}function closePal(){if(pal.hidden)return;pal.hidden=true;palF?.focus?.({preventScroll:true})}
function hits(){const w=fold(q.value).split(/\s+/).filter(Boolean),r=idx.filter(o=>w.every(x=>o.x.includes(x))).sort((a,b)=>w.length?(b.ft.includes(w[0])-a.ft.includes(w[0])):0).slice(0,30);sel=0;$('#hits').innerHTML=r.map((o,i)=>`<button class="${i?'':'sel'}" data-${o.k}="${o.id}">${esc(o.t)}<small>${esc(o.s)}</small></button>`).join('')||`<p class="meta" style="padding:8px 16px">${t('Nothing matches. Try another spelling.')}</p>`}
q.oninput=hits;$('#searchbtn').onclick=openPal;pal.onclick=e=>e.target===pal&&closePal();
q.onkeydown=e=>{const b=[...$('#hits').querySelectorAll('button')];if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();b[sel]?.classList.remove('sel');sel=Math.max(0,Math.min(b.length-1,sel+(e.key==='ArrowDown'?1:-1)));b[sel]?.classList.add('sel');b[sel]?.scrollIntoView({block:'nearest'})}if(e.key==='Enter')b[sel]?.click()};
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.hidden?openPal():closePal()}else if(e.key==='Escape'){if(!pal.hidden)closePal();else if(!vw.hidden)closeViewer();else if(!panel.hidden)closePanel();else $('#brandmenu').hidden=true}else if(!vw.hidden&&pal.hidden){if(e.key==='ArrowRight')vw.step(he?-1:1);if(e.key==='ArrowLeft')vw.step(he?1:-1)}});

const stamp=id=>{try{history.replaceState(null,'','#'+id)}catch(e){}};
function route(){const v=(location.hash.slice(1)||'tree');const isView=v==='simcha'||VIEWS.map(x=>x.toLowerCase()).includes(v);const deep=isView?'':v;cur=isView?v:'tree';document.querySelectorAll('#nav button').forEach(b=>b.dataset.v===cur?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));$('#sub').innerHTML='';$('#tip').hidden=true;if(!focusN)panel.hidden=true;closeViewer();scrollTo(0,0);({tree:vTree,artifacts:vArt,timeline:vTime,places:vPlaces,summary:vSum,simcha:vInq})[cur]();if(deep){if(P[deep])person(deep);else if(A[deep]&&!A[deep].inquiry)openArt(deep)}}
addEventListener('hashchange',route);(document.fonts?.load?Promise.race([Promise.all([document.fonts.load('16px News'),document.fonts.load('14px Int')]),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(route,route);
})();
