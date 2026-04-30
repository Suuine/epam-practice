document.addEventListener('DOMContentLoaded',()=>{
const hamburger=document.querySelector('.hamburger'),navLinks=document.querySelector('.nav-links');
if(hamburger)hamburger.addEventListener('click',()=>{navLinks.classList.toggle('active');const s=hamburger.querySelectorAll('span');if(navLinks.classList.contains('active')){s[0].style.transform='rotate(45deg) translate(5px,5px)';s[1].style.opacity='0';s[2].style.transform='rotate(-45deg) translate(5px,-6px)';}else{s[0].style.transform='none';s[1].style.opacity='1';s[2].style.transform='none';}});
document.querySelectorAll('.nav-links a').forEach(l=>l.addEventListener('click',()=>{navLinks.classList.remove('active');hamburger.querySelectorAll('span').forEach(s=>{s.style.transform='none';s.style.opacity='1';});}));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',function(e){e.preventDefault();const t=document.querySelector(this.getAttribute('href'));if(t){const n=document.querySelector('.navbar').offsetHeight;window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-n,behavior:'smooth'});}}));
const sections=document.querySelectorAll('section'),navItems=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{let c='';sections.forEach(s=>{if(scrollY>=s.offsetTop-100)c=s.id;});navItems.forEach(i=>{i.classList.toggle('active',i.getAttribute('href')==='#'+c);});document.querySelector('.navbar').style.boxShadow=window.scrollY>50?'0 4px 20px rgba(0,0,0,0.1)':'0 2px 15px rgba(0,0,0,0.05)';});
const pf=document.querySelector('.progress-fill');
if(pf){const obs=new IntersectionObserver(e=>{e.forEach(en=>{if(en.isIntersecting){setTimeout(()=>pf.style.width=pf.dataset.width,300);obs.unobserve(en.target);}});},{threshold:0.5});obs.observe(pf.closest('.progress-container'));}

// === INTERACTIVE DEMOS ===
const demoMap={
'Reflection':demoReflection,
'XML Serialization':demoXML,
'JSON Serialization':demoJSON,
'Threads and Thread Pool':demoThreads,
'Synchronization':demoSync,
'Task Parallel Library (TPL)':demoTPL,
'Asynchronous Programming':demoAsync,
'SQL Querying':demoSQLQuery,
'Practice: SQL DML':demoDML,
'ADO.NET':demoADO,
'Entity Framework Core':demoEF
};
document.querySelectorAll('.topic-block').forEach(block=>{
const h4=block.querySelector('h4');if(!h4)return;
const title=h4.textContent.trim().replace(/\s*—.*$/,'');
const fn=Object.keys(demoMap).find(k=>title.startsWith(k));
if(!fn)return;
const btn=document.createElement('button');
btn.className='demo-toggle';btn.textContent='🎮 Спробувати інтерактивно';
const panel=document.createElement('div');
panel.className='demo-panel';
btn.addEventListener('click',()=>{
btn.classList.toggle('active');panel.classList.toggle('open');
if(panel.classList.contains('open')&&!panel.dataset.init){panel.dataset.init='1';demoMap[fn](panel);}
});
block.appendChild(btn);block.appendChild(panel);
});

function demoReflection(p){
p.innerHTML=`<div class="demo-row"><div class="demo-col"><label>Введіть JS-вираз для інспекції:</label>
<select id="rSel"><option value='str'>"Привіт, світ!"</option><option value='arr'>[1, 2, 3, 4, 5]</option><option value='obj'>{name:"Олена",age:22,active:true}</option><option value='date'>new Date()</option><option value='math'>Math</option></select>
<button class="demo-btn demo-btn-primary" id="rBtn">🔍 Inspect</button></div>
<div class="demo-col"><div class="demo-output" id="rOut">Оберіть об'єкт і натисніть Inspect</div></div></div>`;
p.querySelector('#rBtn').onclick=()=>{
const v={str:"Привіт, світ!",arr:[1,2,3,4,5],obj:{name:"Олена",age:22,active:true},date:new Date(),math:Math}[p.querySelector('#rSel').value];
let o=`<span class="key">Тип:</span> ${typeof v}\n<span class="key">Конструктор:</span> ${v.constructor?.name||'—'}\n<span class="key">Значення:</span> ${JSON.stringify(v)}\n\n<span class="key">Властивості/Методи:</span>\n`;
const props=Object.getOwnPropertyNames(Object.getPrototypeOf(v)||v).slice(0,12);
props.forEach(k=>{try{const t=typeof v[k];o+=`  → <span class="${t==='function'?'bool':'str'}">${k}</span> (${t})\n`;}catch(e){}});
if(props.length>=12)o+=`  ... та ще ${Object.getOwnPropertyNames(Object.getPrototypeOf(v)||v).length-12}`;
p.querySelector('#rOut').innerHTML=o;};
}

function demoXML(p){
p.innerHTML=`<div class="demo-row"><div class="demo-col"><label>Ім'я:</label><input type="text" id="xName" value="Олена">
<label>Вік:</label><input type="number" id="xAge" value="22">
<label>Місто:</label><input type="text" id="xCity" value="Івано-Франківськ">
<label class="demo-checkbox"><input type="checkbox" id="xPretty" checked> Форматований вивід</label></div>
<div class="demo-col"><div class="demo-output" id="xOut"></div></div></div>`;
const upd=()=>{const n=p.querySelector('#xName').value,a=p.querySelector('#xAge').value,c=p.querySelector('#xCity').value,pr=p.querySelector('#xPretty').checked;
const t=pr?'  ':'',nl=pr?'\n':'';
p.querySelector('#xOut').textContent=`<?xml version="1.0" encoding="utf-8"?>${nl}<Student>${nl}${t}<Name>${n}</Name>${nl}${t}<Age>${a}</Age>${nl}${t}<City>${c}</City>${nl}</Student>`;};
p.querySelectorAll('input').forEach(i=>i.addEventListener('input',upd));upd();
}

function demoJSON(p){
p.innerHTML=`<div class="demo-row"><div class="demo-col"><label>Назва:</label><input type="text" id="jName" value="Laptop">
<label>Ціна:</label><input type="number" id="jPrice" value="29999">
<label>В наявності:</label><select id="jStock"><option value="true">Так</option><option value="false">Ні</option><option value="null">null</option></select>
<label class="demo-checkbox"><input type="checkbox" id="jIndent" checked> WriteIndented</label>
<label class="demo-checkbox"><input type="checkbox" id="jCamel" checked> camelCase</label>
<label class="demo-checkbox"><input type="checkbox" id="jNull"> IgnoreNull</label></div>
<div class="demo-col"><div class="demo-output" id="jOut"></div></div></div>`;
const upd=()=>{const obj={};const cc=p.querySelector('#jCamel').checked;
const nk=cc?'name':'Name',pk=cc?'price':'Price',sk=cc?'inStock':'InStock';
obj[nk]=p.querySelector('#jName').value;obj[pk]=parseFloat(p.querySelector('#jPrice').value)||0;
const sv=p.querySelector('#jStock').value;obj[sk]=sv==='null'?null:sv==='true';
const ig=p.querySelector('#jNull').checked;
if(ig)Object.keys(obj).forEach(k=>{if(obj[k]===null)delete obj[k];});
const ind=p.querySelector('#jIndent').checked?2:0;
p.querySelector('#jOut').textContent=JSON.stringify(obj,null,ind);};
p.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',upd));upd();
}

function demoThreads(p){
p.innerHTML=`<button class="demo-btn demo-btn-primary" id="tSeq">▶ Послідовно</button>
<button class="demo-btn demo-btn-secondary" id="tPar">⚡ Паралельно (ThreadPool)</button>
<button class="demo-btn demo-btn-danger" id="tRst">↺ Скинути</button>
<div class="demo-timer" id="tTime"></div>
<div id="tBars"></div>`;
const colors=['#F9A8C9','#C4B5FD','#93C5FD','#fbbf24','#6ee7b7'];
const names=['Thread 1','Thread 2','Thread 3','Thread 4','Thread 5'];
let bars=[];
function mkBars(){p.querySelector('#tBars').innerHTML='';bars=names.map((n,i)=>{
const r=document.createElement('div');r.className='demo-progress-row';
r.innerHTML=`<div class="demo-progress-label">${n}</div><div class="demo-progress-track"><div class="demo-progress-bar" style="background:${colors[i]}"></div></div>`;
p.querySelector('#tBars').appendChild(r);return r.querySelector('.demo-progress-bar');});}
mkBars();
function anim(bar,dur){return new Promise(r=>{let s=0;const iv=setInterval(()=>{s+=2;bar.style.width=Math.min(s,100)+'%';if(s>=100){clearInterval(iv);r();}},dur/50);});}
p.querySelector('#tSeq').onclick=async()=>{mkBars();const t0=Date.now();
for(let i=0;i<5;i++)await anim(bars[i],600);
p.querySelector('#tTime').textContent=`⏱ Послідовно: ${Date.now()-t0}мс`;};
p.querySelector('#tPar').onclick=async()=>{mkBars();const t0=Date.now();
await Promise.all(bars.map((b,i)=>anim(b,600+i*100)));
p.querySelector('#tTime').textContent=`⏱ Паралельно: ${Date.now()-t0}мс (швидше!)`;};
p.querySelector('#tRst').onclick=()=>{mkBars();p.querySelector('#tTime').textContent='';};
}

function demoSync(p){
p.innerHTML=`<div class="demo-row"><div class="demo-col" style="text-align:center">
<h4 style="color:#ef4444">Без lock (race condition)</h4>
<div style="font-size:48px;font-weight:700" id="sNo">0</div>
<button class="demo-btn demo-btn-danger" id="sNoBtn">Запустити 10 потоків</button>
<div style="font-size:12px;color:#999" id="sNoInfo"></div></div>
<div class="demo-col" style="text-align:center">
<h4 style="color:#22c55e">З lock (безпечно)</h4>
<div style="font-size:48px;font-weight:700" id="sYes">0</div>
<button class="demo-btn demo-btn-primary" id="sYesBtn">Запустити 10 потоків</button>
<div style="font-size:12px;color:#999" id="sYesInfo"></div></div></div>`;
p.querySelector('#sNoBtn').onclick=()=>{let c=0;const el=p.querySelector('#sNo');el.textContent='0';
let done=0;for(let t=0;t<10;t++){let local=0;const iv=setInterval(()=>{
const old=parseInt(el.textContent);el.textContent=old+(Math.random()>0.3?1:0);local++;
if(local>=100){clearInterval(iv);done++;if(done===10)p.querySelector('#sNoInfo').textContent=`Очікувалось: 1000, Отримано: ${el.textContent} ❌`;}
},1);}};
p.querySelector('#sYesBtn').onclick=()=>{let c=0;const el=p.querySelector('#sYes');el.textContent='0';
let q=[],running=false;
function process(){if(running||q.length===0)return;running=true;const fn=q.shift();fn();running=false;if(q.length>0)setTimeout(process,0);}
let done=0;for(let t=0;t<10;t++){let local=0;const iv=setInterval(()=>{
q.push(()=>{c++;el.textContent=c;});process();local++;
if(local>=100){clearInterval(iv);done++;if(done===10)p.querySelector('#sYesInfo').textContent=`Очікувалось: 1000, Отримано: ${c} ✅`;}
},1);}};
}

function demoTPL(p){
p.innerHTML=`<div><label>Масив чисел для обробки (квадрат):</label>
<div id="pNums" style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0"></div>
<button class="demo-btn demo-btn-primary" id="pSeq">Послідовно (ForEach)</button>
<button class="demo-btn demo-btn-secondary" id="pPar">Паралельно (Parallel.ForEach)</button>
<div class="demo-timer" id="pTime"></div>
<div class="demo-output" id="pOut" style="min-height:30px"></div></div>`;
const nums=[3,7,2,9,5,8,1,6,4,10];
const nd=p.querySelector('#pNums');
nums.forEach(n=>{const s=document.createElement('span');s.style.cssText='padding:6px 14px;background:#e8e4ff;border-radius:8px;font-weight:700;';s.textContent=n;s.id='pn'+n;nd.appendChild(s);});
async function proc(n,el){return new Promise(r=>{el.style.background='#F9A8C9';el.style.color='#fff';
setTimeout(()=>{el.textContent=n+'²='+n*n;el.style.background='#a6e3a1';r(`${n}² = ${n*n}`);},300+Math.random()*400);});}
p.querySelector('#pSeq').onclick=async()=>{nums.forEach(n=>{const e=p.querySelector('#pn'+n);e.textContent=n;e.style.background='#e8e4ff';e.style.color='#000';});
const t0=Date.now(),res=[];for(const n of nums){res.push(await proc(n,p.querySelector('#pn'+n)));}
p.querySelector('#pOut').textContent=res.join('\n');p.querySelector('#pTime').textContent=`⏱ Послідовно: ${Date.now()-t0}мс`;};
p.querySelector('#pPar').onclick=async()=>{nums.forEach(n=>{const e=p.querySelector('#pn'+n);e.textContent=n;e.style.background='#e8e4ff';e.style.color='#000';});
const t0=Date.now();const res=await Promise.all(nums.map(n=>proc(n,p.querySelector('#pn'+n))));
p.querySelector('#pOut').textContent=res.join('\n');p.querySelector('#pTime').textContent=`⏱ Паралельно: ${Date.now()-t0}мс (швидше!)`;};
}

function demoAsync(p){
p.innerHTML=`<div class="demo-row"><div class="demo-col">
<button class="demo-btn demo-btn-danger" id="aSync">🐌 Синхронний запит (блокує)</button>
<button class="demo-btn demo-btn-primary" id="aAsync">⚡ Асинхронний запит (async/await)</button>
<div class="demo-timer" id="aTime"></div>
<label>Спробуйте друкувати під час запиту:</label>
<input type="text" id="aInput" placeholder="Друкуйте тут..."></div>
<div class="demo-col"><div class="demo-output" id="aOut">Натисніть кнопку для запиту...</div></div></div>`;
p.querySelector('#aSync').onclick=()=>{const el=p.querySelector('#aOut');el.textContent='⏳ Завантаження (синхронно)...';
const t0=Date.now();const end=t0+2000;while(Date.now()<end){}
el.textContent=`✅ Дані отримано!\n⏱ Час: 2000мс\n\n❌ UI був заморожений — ви не могли друкувати!`;};
p.querySelector('#aAsync').onclick=async()=>{const el=p.querySelector('#aOut');el.textContent='⏳ Завантаження (асинхронно)...\n\n✍ Спробуйте друкувати — UI працює!';
const t0=Date.now();await new Promise(r=>setTimeout(r,2000));
el.textContent=`✅ Дані отримано!\n⏱ Час: ${Date.now()-t0}мс\n\n✅ UI залишався активним — async/await!`;};
}

function demoSQLQuery(p){
const data=[{id:1,name:'Олена',group:'КНМ-11',score:92},{id:2,name:'Іван',group:'КНМ-11',score:85},
{id:3,name:'Марія',group:'КНМ-12',score:95},{id:4,name:'Петро',group:'КНМ-12',score:78},{id:5,name:'Анна',group:'КНМ-11',score:88}];
p.innerHTML=`<label>Оберіть тип запиту:</label>
<select id="qSel"><option value="all">SELECT * FROM Students</option>
<option value="where">SELECT * WHERE score > 85</option>
<option value="order">SELECT * ORDER BY score DESC</option>
<option value="group">SELECT group, AVG(score) GROUP BY group</option>
<option value="count">SELECT group, COUNT(*) GROUP BY group</option></select>
<button class="demo-btn demo-btn-primary" id="qRun">▶ Виконати</button>
<div class="demo-output" id="qSQL" style="margin:8px 0;min-height:20px"></div>
<div id="qRes"></div>`;
p.querySelector('#qRun').onclick=()=>{const q=p.querySelector('#qSel').value;let rows,cols;
const sql=p.querySelector('#qSQL');
if(q==='all'){cols=['ID','Name','Group','Score'];rows=data.map(d=>[d.id,d.name,d.group,d.score]);sql.textContent='SELECT StudentID, FullName, GroupName, Score\nFROM Students;';}
else if(q==='where'){cols=['ID','Name','Group','Score'];rows=data.filter(d=>d.score>85).map(d=>[d.id,d.name,d.group,d.score]);sql.textContent='SELECT * FROM Students\nWHERE Score > 85;';}
else if(q==='order'){cols=['ID','Name','Group','Score'];rows=[...data].sort((a,b)=>b.score-a.score).map(d=>[d.id,d.name,d.group,d.score]);sql.textContent='SELECT * FROM Students\nORDER BY Score DESC;';}
else if(q==='group'){cols=['Group','AVG(Score)'];const g={};data.forEach(d=>{if(!g[d.group])g[d.group]=[];g[d.group].push(d.score);});rows=Object.entries(g).map(([k,v])=>[k,(v.reduce((a,b)=>a+b)/v.length).toFixed(1)]);sql.textContent='SELECT GroupName, AVG(Score) AS AvgScore\nFROM Students\nGROUP BY GroupName;';}
else{cols=['Group','COUNT(*)'];const g={};data.forEach(d=>{g[d.group]=(g[d.group]||0)+1;});rows=Object.entries(g).map(([k,v])=>[k,v]);sql.textContent='SELECT GroupName, COUNT(*) AS Total\nFROM Students\nGROUP BY GroupName;';}
let t=`<table class="demo-table"><tr>${cols.map(c=>'<th>'+c+'</th>').join('')}</tr>`;
rows.forEach(r=>{t+=`<tr>${r.map(c=>'<td>'+c+'</td>').join('')}</tr>`;});
t+='</table><div style="font-size:12px;color:#999;margin-top:4px">Рядків: '+rows.length+'</div>';
p.querySelector('#qRes').innerHTML=t;};p.querySelector('#qRun').click();
}

function demoDML(p){
let data=[{id:1,name:'Олена',group:'КНМ-11'},{id:2,name:'Іван',group:'КНМ-11'},{id:3,name:'Марія',group:'КНМ-12'}];
let nextId=4;
p.innerHTML=`<div class="demo-row"><div class="demo-col">
<label>Ім'я:</label><input type="text" id="dName" value="Петро">
<label>Група:</label><input type="text" id="dGroup" value="КНМ-13">
<button class="demo-btn demo-btn-primary" id="dIns">INSERT</button>
<button class="demo-btn demo-btn-secondary" id="dUpd">UPDATE обраний</button>
<button class="demo-btn demo-btn-danger" id="dDel">DELETE обраний</button></div>
<div class="demo-col"><div id="dTable"></div><div class="demo-output" id="dSQL" style="min-height:20px;margin-top:8px"></div></div></div>`;
let sel=null;
function render(){let t=`<table class="demo-table"><tr><th>ID</th><th>Name</th><th>Group</th></tr>`;
data.forEach(r=>{t+=`<tr class="${sel===r.id?'highlight':''}" data-id="${r.id}"><td>${r.id}</td><td>${r.name}</td><td>${r.group}</td></tr>`;});
t+='</table>';p.querySelector('#dTable').innerHTML=t;
p.querySelectorAll('#dTable tr[data-id]').forEach(tr=>tr.onclick=()=>{sel=parseInt(tr.dataset.id);render();});}
render();
p.querySelector('#dIns').onclick=()=>{const n=p.querySelector('#dName').value,g=p.querySelector('#dGroup').value;
data.push({id:nextId,name:n,group:g});p.querySelector('#dSQL').textContent=`INSERT INTO Students (StudentID, FullName, GroupName)\nVALUES (${nextId}, '${n}', '${g}');`;nextId++;render();};
p.querySelector('#dUpd').onclick=()=>{if(!sel)return;const r=data.find(d=>d.id===sel);if(!r)return;
r.name=p.querySelector('#dName').value;r.group=p.querySelector('#dGroup').value;
p.querySelector('#dSQL').textContent=`UPDATE Students\nSET FullName='${r.name}', GroupName='${r.group}'\nWHERE StudentID=${sel};`;render();};
p.querySelector('#dDel').onclick=()=>{if(!sel)return;data=data.filter(d=>d.id!==sel);
p.querySelector('#dSQL').textContent=`DELETE FROM Students\nWHERE StudentID=${sel};`;sel=null;render();};
}

function demoADO(p){
p.innerHTML=`<div><button class="demo-btn demo-btn-primary" id="adoRun">▶ Запустити ADO.NET Pipeline</button>
<button class="demo-btn demo-btn-danger" id="adoRst">↺ Скинути</button>
<div id="adoSteps" style="margin-top:12px"></div>
<div class="demo-output" id="adoOut" style="min-height:30px"></div></div>`;
const steps=['SqlConnection.Open()','new SqlCommand("SELECT ...")','ExecuteReaderAsync()','Read() → Рядок 1: Nancy Davolio','Read() → Рядок 2: Andrew Fuller','Read() → Рядок 3: Janet Leverling','Connection.Close()'];
function mkSteps(){p.querySelector('#adoSteps').innerHTML=steps.map((s,i)=>`<div style="padding:8px 12px;margin:4px 0;background:#eee;border-radius:8px;opacity:0.4;transition:all 0.3s" id="as${i}">⬜ ${s}</div>`).join('');p.querySelector('#adoOut').textContent='';}
mkSteps();
p.querySelector('#adoRun').onclick=async()=>{mkSteps();const out=p.querySelector('#adoOut');out.textContent='';
for(let i=0;i<steps.length;i++){await new Promise(r=>setTimeout(r,500));
const el=p.querySelector('#as'+i);el.style.opacity='1';el.style.background=i<3?'#dbeafe':'#dcfce7';el.innerHTML='✅ '+steps[i];
out.textContent+='> '+steps[i]+'\n';}
out.textContent+='\n✅ Всі дані отримано! Pipeline завершено.';};
p.querySelector('#adoRst').onclick=mkSteps;
}

function demoEF(p){
const emps=[{fn:'Nancy',ln:'Davolio',orders:123},{fn:'Andrew',ln:'Fuller',orders:96},{fn:'Janet',ln:'Leverling',orders:127},
{fn:'Margaret',ln:'Peacock',orders:156},{fn:'Steven',ln:'Buchanan',orders:42},{fn:'Robert',ln:'King',orders:72}];
p.innerHTML=`<div class="demo-row"><div class="demo-col">
<label class="demo-checkbox"><input type="checkbox" id="efWhere" checked> .Where(Orders > <input type="number" id="efMin" value="50" style="width:60px;display:inline;margin:0">)</label>
<label class="demo-checkbox"><input type="checkbox" id="efOrder" checked> .OrderByDescending(Orders)</label>
<label class="demo-checkbox"><input type="checkbox" id="efTake"> .Take(<input type="number" id="efTake2" value="3" style="width:50px;display:inline;margin:0">)</label>
<button class="demo-btn demo-btn-primary" id="efRun">▶ Виконати LINQ</button>
<div class="demo-output" id="efLinq" style="min-height:30px;margin-top:8px"></div></div>
<div class="demo-col"><div id="efRes"></div></div></div>`;
p.querySelector('#efRun').onclick=()=>{let r=[...emps],linq='context.Employees\n';
if(p.querySelector('#efWhere').checked){const m=parseInt(p.querySelector('#efMin').value)||0;r=r.filter(e=>e.orders>m);linq+=`    .Where(e => e.Orders.Count > ${m})\n`;}
if(p.querySelector('#efOrder').checked){r.sort((a,b)=>b.orders-a.orders);linq+='    .OrderByDescending(e => e.Orders.Count)\n';}
if(p.querySelector('#efTake').checked){const t=parseInt(p.querySelector('#efTake2').value)||3;r=r.slice(0,t);linq+=`    .Take(${t})\n`;}
linq+='    .ToListAsync();';p.querySelector('#efLinq').textContent=linq;
let t=`<table class="demo-table"><tr><th>FirstName</th><th>LastName</th><th>Orders</th></tr>`;
r.forEach(e=>{t+=`<tr><td>${e.fn}</td><td>${e.ln}</td><td>${e.orders}</td></tr>`;});
t+=`</table><div style="font-size:12px;color:#999">Результатів: ${r.length}</div>`;
p.querySelector('#efRes').innerHTML=t;};p.querySelector('#efRun').click();
}
});
