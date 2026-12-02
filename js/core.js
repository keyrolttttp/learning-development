/* CORE: data + files. Prototype uses localStorage (text) + IndexedDB (uploaded files).
   To go real: replace save()/the D object with API calls, and putFile() with secure file storage. */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PREV=new URLSearchParams(location.search).has('preview'),K='leap_v1';
const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
const PC=['#102E53','#2463A5','#3b78b5','#1b4a7e'];
const PH=(t,i=0)=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${PC[i%4]}'/><stop offset='1' stop-color='#9fc1e3'/></linearGradient></defs><rect width='800' height='500' fill='url(#g)'/><text x='400' y='255' text-anchor='middle' font-family='Arial' font-size='30' fill='#fff' opacity='.9'>DEMO IMAGE</text><text x='400' y='300' text-anchor='middle' font-family='Arial' font-size='18' fill='#fff' opacity='.75'>${esc(t).slice(0,38)}</text></svg>`);
const CATS=['Leadership Development','Professional Development','Digital Skills','Technical Skills','Banking Knowledge','Compliance & Governance','Personal Development'];
const RC=['Banking Knowledge','Leadership','Digital Skills','Soft Skills','Compliance','Personal Development'];
const VC=['Training Recordings','Webinar Recordings','Learning Tutorials','Event Highlights'];
const VS=['https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4','https://www.w3schools.com/html/mov_bbb.mp4'];
function seed(){
const pn=['Leadership Essentials','Effective Communication','Digital Productivity Tools','Credit Analysis Basics','Banking Fundamentals','Governance & Integrity','Resilience & Wellbeing'];
return{settings:{tagline:'Empowering People. Inspiring Growth.',heroText:'Discover learning opportunities, enhance your professional capabilities and grow through continuous development.',heroVideo:'media/videos/hero/hero.mp4',aboutIntro:'Sample text: the Learning & Development team helps colleagues build skills and careers.',aboutWho:'Sample text: we are the team that designs and delivers learning for employees.',mission:'Sample text: to enable every employee to learn, grow and contribute.',vision:'Sample text: a continuously learning organisation.',objectives:'Build future-ready skills\nSupport career growth\nStrengthen a culture of learning',approach:'Sample text: blended learning that combines classroom, digital and on-the-job experiences.',commitment:'Sample text: we are committed to accessible, relevant and high-quality development for all.',contactEmail:'learning@example.com',contactPhone:'+60 3-0000 0000',address:'Placeholder address, Kuala Lumpur',footerNote:'Prototype with demonstration content. Not an official SME Bank website.'},
programmes:pn.map((t,i)=>({id:'p'+(i+1),status:'published',title:t,category:CATS[i],phase:i<4?'Upcoming':i<6?'Ongoing':'Completed',date:day(i<4?14+i*10:i<6?-3:-40),time:'9:00 AM - 5:00 PM',location:'Training Room (sample)',description:'Demonstration content showing how a programme appears in the catalogue. Replace with real details.',objectives:'Understand the key concepts\nApply the skills in daily work\nShare learning with the team',audience:'All employees (sample)',image:'media/images/programmes/p'+(i+1)+'.jpg'})),
events:['Employee Learning Week','Leadership Conference','Learning Webinar Series','Staff Development Day'].map((t,i)=>({id:'e'+(i+1),status:'published',title:t,date:day(i<2?30+i*20:-20-i*30),location:i==2?'Online':'Main Auditorium (sample)',description:'Demonstration content for an L&D event. Replace with real event details.',image:'media/images/events/e'+(i+1)+'.jpg'})),
gallery:Array.from({length:8},(_,i)=>({id:'g'+(i+1),status:'published',title:'Sample event photo '+(i+1),event:'e'+(i%4+1),image:'media/images/gallery/g'+(i+1)+'.jpg'})),
resources:RC.map((c,i)=>({id:'r'+(i+1),status:'published',title:'Sample '+c+' Guide',category:c,type:'PDF',description:'Demonstration document. Upload a real PDF in the admin to replace it.',file:'media/documents/sample-document.pdf'})),
videos:Array.from({length:6},(_,i)=>({id:'v'+(i+1),status:'published',title:['Welcome to L&D (sample)','How to Enrol (sample)','Leadership Talk (sample)','Digital Tools Tutorial (sample)','Learning Week Highlights (sample)','Compliance Webinar (sample)'][i],category:VC[i%4],duration:'0:20',description:'Sample clip for demonstration only. Replace with your own video or link.',url:VS[i%2],image:'media/images/videos/v'+(i+1)+'.jpg'})),
announcements:[{id:'a1',status:'published',title:'Registration opens for upcoming programmes',date:day(-2),description:'Sample announcement. Edit it in the admin dashboard.'},{id:'a2',status:'published',title:'New Video Library now available',date:day(-8),description:'Sample announcement showing how news appears.'},{id:'a3',status:'published',title:'Growth Challenge quiz is live',date:day(-12),description:'Sample announcement. Try the weekly quiz.'}]}}
let D;try{D=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!D){D=seed2();save()}
function save(){try{localStorage.setItem(K,JSON.stringify(D));return true}catch(e){alert('Browser storage is full.');return false}}
const vis=k=>D[k].filter(x=>PREV||x.status==='published');
const M={};
const IDB=()=>new Promise((ok,no)=>{const r=indexedDB.open('leap_files',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function putFile(f){const id='idb:'+Math.random().toString(36).slice(2,10),db=await IDB();await new Promise((ok,no)=>{const t=db.transaction('f','readwrite');t.objectStore('f').put(f,id);t.oncomplete=ok;t.onerror=no});M[id]=URL.createObjectURL(f);return id}
async function loadFiles(){try{const db=await IDB(),refs=[...new Set(JSON.stringify(D).match(/idb:[a-z0-9]+/g)||[])];await Promise.all(refs.map(id=>new Promise(ok=>{const q=db.transaction('f').objectStore('f').get(id);q.onsuccess=()=>{if(q.result)M[id]=URL.createObjectURL(q.result);ok()};q.onerror=ok})))}catch(e){}}
const U=v=>M[v]||v||'';
/* ===== LEAP HUB extra sample data (all editable in Admin). Figures are illustrative samples only. ===== */
function seed2(){const s=seed();
Object.assign(s.settings,{siteName:'LEAP HUB',aboutImage:'media/images/about/about.jpg',commitmentImage:'media/images/about/commitment.jpg',siteSub:'Learning & Development',tagline:'Learn. Evolve. Aspire. Perform.',totalHours:'12,345.60',avgHours:'28.40',sustHours:'950.50',certifiedStaff:'42',certTarget:'100',progPlanned:'48',progConducted:'41',partInstances:'1,250',avgSatisfaction:'4.5 / 5',inHouseSteps:'Log in to Lifexcess\nGo to L&D > Calendar\nClick your preferred programme',publicSteps:'Log in to Lifexcess\nGo to L&D > Adhoc > Create New\nSubmit your application at least 14 days before the programme date\nAttach the relevant supporting documents',regNote:'This website is for INFORMATION ONLY. All registrations are done in Lifexcess, not on this website.'});
const L=(p,a,f)=>a.map((x,i)=>({id:p+(i+1),status:'published',...f(x,i)}));
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const CT=['Certified Internal Auditor (CIA)','Certified Public Accountant (CPA)','Project Management Professional (PMP)','ITIL 4 Foundation','Certificate in Credit (CCR)','Islamic Finance Professional Certificate','Professionalism & Ethics (PET)','Cloud Security Certificate'];
Object.assign(s,{
perfMonthly:L('m',[820,910,1040,1180,1105,990,1055,1120,1000,1010,960,1155],(v,i)=>({title:MN[i],value:v})),
perfCats:L('c',[['Leadership',2900],['Technical',3200],['Digital',2400],['Compliance',1700],['Sustainability',950],['Soft Skills',1195]],x=>({title:x[0],value:x[1]})),
certTypes:L('t',[3,4,5,2,6,3,2,1],(v,i)=>({title:CT[i],value:v})),
certTrack:L('k',CT.concat(CT.slice(0,2)),(c,i)=>({title:'Sample Employee '+String(i+1).padStart(2,'0'),description:c,stage:i%3?'Ongoing':'Completed',date:day(i%3?20+i*9:-15-i)})),
progCats:L('q',[['Leadership',8],['Technical',10],['Digital',7],['Compliance',6],['Sustainability',5],['Soft Skills',5]],x=>({title:x[0],value:x[1]})),
flagships:L('f',[['Employee Learning Week',320],['National Training Week',280],['Credit Bootcamp',95],['Leadership Series',140],['Sustainability Series',110]],(x,i)=>({title:x[0],participants:x[1],description:'Sample description for '+x[0]+'. Replace with real details.',image:'media/images/flagship/f'+(i+1)+'.jpg'})),
plan:L('n',[['Q1','Employee Learning Week 2027','Sample: company-wide learning week.'],['Q1','Leadership Series: Session 1','Sample leadership workshop.'],['Q2','Credit Bootcamp','Sample intensive credit programme.'],['Q2','Digital Skills Sprint','Sample digital training.'],['Q3','Sustainability Series','Sample sustainability sessions.'],['Q3','National Training Week','Sample national training week.'],['Q4','Leadership Series: Session 2','Sample leadership workshop.'],['Q4','Year-End Learning Review','Sample review and planning.']],x=>({quarter:x[0],title:x[1],description:x[2]})),
pathways:L('w',[['Developmental Banker',1,'Foundation'],['Developmental Banker',2,'Practitioner'],['Developmental Banker',3,'Expert'],['Green Finance',1,'Foundation'],['Green Finance',2,'Practitioner'],['Green Finance',3,'Expert']],x=>({track:x[0],level:x[1],title:x[2],description:'Sample description of '+x[0]+' Level '+x[1]+'. Replace with real content.'})),
questions:L('z',[['What does KYC stand for?','Know Your Customer','Keep Your Cash','Key Yearly Charge','A'],['A strong password should be…','Shared with colleagues','Unique and hard to guess','Your birthday','B'],['What is an NPL?','New Payment Limit','Non-Performing Loan','Net Profit Level','B'],['Continuous learning helps you…','Stay relevant','Avoid feedback','Skip training','A'],['ESG stands for…','Easy Savings Growth','Environmental, Social, Governance','Economic Staff Group','B'],['Collateral is…','An asset pledged for a loan','A type of interest','A bank fee','A'],['Good feedback is…','Vague','Specific and constructive','Only negative','B'],['Liquidity means…','How easily assets become cash','Bank profit','Staff headcount','A']],x=>({title:x[0],a:x[1],b:x[2],c:x[3],answer:x[4]})),
terms:L('y',[['KYC','Know Your Customer'],['NPL','Non-performing loan'],['ESG','Environmental, Social, Governance'],['Liquidity','How easily assets turn into cash'],['Collateral','Asset pledged for a loan'],['Compliance','Following rules and regulations'],['ROI','Return on investment'],['Audit','Independent review of records']],x=>({title:x[0],description:x[1]})),
tf:L('u',[['Sharing your password with a colleague is safe.','False'],['Learning should continue throughout your career.','True'],['KYC means Know Your Customer.','True'],['Feedback should always be vague.','False'],['Collateral is an asset pledged for a loan.','True'],['Compliance means ignoring regulations.','False'],['ESG includes Environmental factors.','True'],['An audit is an independent review.','True']],x=>({title:x[0],answer:x[1]})),
faq:L('x',[['Can I register on this website?','No. This website is information only. Register through Lifexcess.'],['How early must I apply for a public programme?','At least 14 days before the programme date, with supporting documents.'],['Where do I find in-house programmes?','Lifexcess > L&D > Calendar.'],['Who do I contact for help?','Use the contact details on the How to Register page (sample).']],x=>({title:x[0],description:x[1]}))});
return s}

/* ===== 2027 TRAINING PLAN DATA (paste at the VERY BOTTOM of js/core.js) ===== */
function seed3(){
const R=(i,t,m,q,y,dep,ph,date)=>({id:'t'+i,status:'published',title:t,mandatory:m,quarter:q,year:y,department:dep,phase:ph,date,time:'9:00 AM - 5:00 PM',location:'Training Room (sample)',audience:m=='Yes'?'All employees (sample)':'Selected employees (sample)',description:'Demonstration content. Replace with the real training details.',objectives:'Understand the key requirements\nApply what you learn in your daily work\nKnow where to get support',image:'media/images/training/t'+i+'.jpg'});
return[
R(1,'Anti-Money Laundering Refresher','Yes','Q1','2027','Compliance','Upcoming','2027-02-10'),
R(2,'Code of Ethics & Integrity','Yes','Q1','2027','Human Capital','Upcoming','2027-03-04'),
R(3,'Leadership Essentials','No','Q1','2027','Learning & Development','Upcoming','2027-02-24'),
R(4,'Information Security Awareness','Yes','Q2','2027','Information Technology','Upcoming','2027-04-14'),
R(5,'Business Continuity Essentials','Yes','Q2','2027','Risk Management','Upcoming','2027-05-20'),
R(6,'Credit Bootcamp','No','Q2','2027','Credit','Upcoming','2027-05-11'),
R(7,'Digital Productivity Tools','No','Q2','2027','Information Technology','Upcoming','2027-06-02'),
R(8,'Personal Data Protection (PDPA)','Yes','Q3','2027','Compliance','Upcoming','2027-07-15'),
R(9,'Green Finance Foundation','No','Q3','2027','Sustainability','Upcoming','2027-08-18'),
R(10,'National Training Week','No','Q3','2027','Learning & Development','Upcoming','2027-09-06'),
R(11,'Occupational Safety & Health','Yes','Q4','2027','Human Capital','Upcoming','2027-10-12'),
R(12,'Leadership Series: Session 2','No','Q4','2027','Learning & Development','Upcoming','2027-11-09'),
R(13,'Employee Learning Week 2026','No','Q3','2026','Learning & Development','Completed','2026-09-14'),
R(14,'Credit Analysis Basics','No','Q4','2026','Credit','Completed','2026-10-20'),
R(15,'Leadership Series: Session 1','No','Q2','2026','Learning & Development','Completed','2026-06-17')]}
if(!D.trainings){D.trainings=seed3();save()}

/* ===== GAME + LIBRARY DATA (paste at the VERY BOTTOM of js/core.js) ===== */
function seed4(){
const S=(i,t,a,b,c,best,why)=>({id:'s'+i,status:'published',title:t,a,b,c,best,why});
const R=(i,t,a,w1,w2,w3)=>({id:'r'+i,status:'published',title:t,a,w1,w2,w3});
return{scenarios:[
S(1,'A customer asks you to share another customer\'s account balance "just this once". What do you do?','Share it quietly to be helpful','Politely decline and explain the privacy policy','Ask a colleague to share it instead','B','Customer information is confidential. Always follow the privacy policy and verify identity.'),
S(2,'You get an email from an unknown sender asking you to click a link to "verify your staff account".','Click the link and log in','Do not click. Report it to IT security','Forward it to your whole team','B','Suspicious links can be phishing. Report them and never enter your credentials.'),
S(3,'You notice confidential documents left on the printer.','Leave them, someone will collect them','Collect them safely and return them to the owner','Throw them in the normal bin','B','Protect confidential information. Secure it and let the owner know.'),
S(4,'A deadline is tomorrow, but you realise you need more time to do the work properly.','Say nothing and rush it','Tell your manager early and propose a realistic plan','Submit it late without telling anyone','B','Raise the issue early so your manager can help and expectations stay clear.'),
S(5,'A customer is upset about a delayed application.','Explain that delays are normal','Listen, apologise sincerely, explain next steps and follow up','Pass the customer to another team','B','Empathy, clear next steps and follow-up rebuild trust.'),
S(6,'You find a mistake in a report that has already been sent.','Hope nobody notices','Tell your manager immediately and send a correction','Quietly edit your own copy only','B','Own the mistake quickly. Transparency limits the impact.')],
rush:[
R(1,'Know Your Customer','KYC','NPL','ROI','ESG'),
R(2,'A loan that is not being repaid on schedule','NPL','KYC','ESG','AML'),
R(3,'Investing with environmental, social and governance factors','ESG','KPI','ROI','NPL'),
R(4,'Rules that stop illegal money being passed off as legitimate','AML','KYC','ESG','ROI'),
R(5,'Return on investment','ROI','NPL','KYC','KPI'),
R(6,'An asset pledged to secure a loan','Collateral','Dividend','Overdraft','Premium'),
R(7,'How easily an asset can be turned into cash','Liquidity','Equity','Inflation','Yield'),
R(8,'An independent review of records','Audit','Budget','Forecast','Ledger')]}}
if(!D.scenarios||!D.rush){const x=seed4();if(!D.scenarios)D.scenarios=x.scenarios;if(!D.rush)D.rush=x.rush;save()}
