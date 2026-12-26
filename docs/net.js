(()=>{const Real=Date,now=Real.now.bind(Real);let off=0;try{off=+localStorage.getItem('net_off')||0}catch(e){}
window.Date=class extends Real{constructor(...a){a.length?super(...a):super(now()+off)}static now(){return now()+off}};
try{const base=(localStorage.getItem('pb_db')||'').replace(/\/+$/,''),u=localStorage.getItem('pb_user'),t0=now();
 if(base&&u)fetch(`${base}/clock/${u}.json`,{method:'PUT',body:'{".sv":"timestamp"}'}).then(r=>r.ok?r.json():null).then(t=>{if(t){off=Math.round(t-(t0+now())/2);localStorage.setItem('net_off',off)}}).catch(()=>{})}catch(e){}
// reuse recent reads; hidden tabs reuse them for longer
const F=window.fetch.bind(window),cache=new Map();
window.fetch=async(url,o)=>{if(o&&(o.method&&o.method!=='GET'||o.headers)){cache.clear();return F(url,o)}
 const hit=cache.get(url),ttl=window.frameElement?.hidden?30000:1000;if(hit&&now()-hit.t<ttl)return(await hit.p).clone();
 const p=F(url,o);cache.set(url,{t:now(),p});p.then(r=>{if(!r.ok)cache.delete(url)},()=>cache.delete(url));return(await p).clone()}})();
window.SK=(()=>{
const PATHS={Artist:['Painter','Musician'],Trader:['Shopkeeper','Investor'],Builder:['Architect','Realtor'],Lawyer:['Advocate','Notary'],Entertainer:['Performer','Journalist']};
const HOMES={Cabin:{price:5000,rooms:0,space:6,xp:0,tax:0},Cottage:{price:20000,rooms:1,space:10,xp:.1,tax:0},House:{price:75000,rooms:2,space:16,xp:.2,tax:1},Mansion:{price:300000,rooms:4,space:30,xp:.4,tax:2}};
const HOODS={Harbor:'Trader',Gardens:'Builder',Hills:'Artist','Old Town':'Lawyer',Downtown:'Entertainer'};
const NAMES={Artist:['Sketcher','Painter','Master Painter','Musician','Composer','Visionary'],Trader:['Peddler','Shopkeeper','Merchant','Investor','Financier','Tycoon'],Builder:['Handyman','Architect','City Planner','Realtor','Developer','Founder of Towns'],Lawyer:['Clerk','Advocate','Barrister','Notary','Arbiter','Chief Justice'],Entertainer:['Busker','Performer','Headliner','Journalist','Editor','Living Legend']};
const NODES={};for(const[p,n]of Object.entries(NAMES)){const q=i=>p+i;[[0,1,[],0,0],[1,1,[0],.1,0],[2,2,[1],.15,2],[3,1,[0],0,2],[4,2,[3],.15,2],[5,3,[2,4],.25,4]].forEach(([i,cost,need,xp,space])=>NODES[q(i)]={path:p,name:n[i],cost,need:need.map(q),xp,space})}
for(const[k,name,a,b,space]of[['h0','Gallery Owner','Artist','Trader',2],['h1','Property Mogul','Builder','Trader',6],['h2','Showrunner','Entertainer','Artist',2],['h3','Town Judge','Lawyer','Builder',3]])NODES[k]={path:a,also:b,name,cost:2,all:[a+'1',b+'1'],need:[],xp:.2,space};
const owned=u=>Object.keys(all().skills?.[u]?.nodes||{}).map(k=>NODES[k]).filter(Boolean);
const space=u=>owned(u).reduce((a,n)=>a+n.space,0),boost=(u,path)=>owned(u).reduce((a,n)=>a+(n.path===path||n.also===path?n.xp:0),0);
const week=()=>Math.floor((Date.now()/864e5+3)/7),all=()=>{try{return JSON.parse(localStorage.getItem('net_sk'))||{}}catch(e){return{}}};
const load=async(base,F)=>{const g=async p=>await(await F(`${base}/${p}.json`)).json();const[skills,homes,last]=await Promise.all([g('skills'),g('homes'),g('hoods/'+(week()-1))]);
 const winner=Object.entries(last||{}).sort((a,b)=>b[1]-a[1])[0]?.[0]||null;localStorage.setItem('net_sk',JSON.stringify({skills,winner,deeds:Object.fromEntries(Object.entries(homes||{}).map(([u,h])=>[u,h?._deed||null]))}))};
const points=(u,path)=>all().skills?.[u]?.pts?.[path]||0;
// after money or creations move, give XP to whoever did the thing
function xp(body,base,F){const d=all(),out={};const give=(u,path,n)=>{if(!u)return;const deed=d.deeds?.[u],h=HOMES[deed?.type];let m=1+(h?.xp||0)+boost(u,path);if(deed&&HOODS[deed.hood]===path)m+=.25;if(deed&&d.winner===deed.hood)m+=.1;const v=Math.round(n*m),add=(k,x)=>out[k]={'.sv':{increment:(out[k]?.['.sv'].increment||0)+x}};add(`skills/${u}/xp/${path}`,v);if(deed)add(`hoods/${week()}/${deed.hood}`,v)};
 for(const[k,v]of Object.entries(body)){if(!v)continue;if(k.startsWith('owned/')&&(v.img||v.song)&&Object.keys(body).some(x=>x.startsWith('supplies/')))give(k.split('/')[1],'Artist',10);
  if(!k.startsWith('ledger/'))continue;const t=v.note||'';
  if(/shop:|Auction sale|^Auction: |Trade|Stall sale|Installment|Stock/.test(t))give(v.to||v.from,'Trader',5);
  else if(/house|Bought a|Town goal|Rent/i.test(t))give(v.from||v.to,'Builder',8);
  else if(/Court|Loan repaid|Commission/.test(t))give(v.to||v.from,'Lawyer',6);
  else if(/Chess win|Festival|Copy sold|Ad income|Newspaper/.test(t))give(v.to||v.from,'Entertainer',6)}
 if(Object.keys(out).length)F(base+'/.json',{method:'PATCH',body:JSON.stringify(out)}).catch(()=>{})}
// lower tax for skilled earners and nicer homes: nobody else pays more
function taxCut(u,note){const h=HOMES[all().deeds?.[u]?.type],path=/Auction/.test(note)?'Trader':/Pay from|Job:|Rent/.test(note)?'Lawyer':/Commission|Copy|Ad income/.test(note)?'Entertainer':/house/i.test(note)?'Builder':null;return(h?.tax||0)+(path?points(u,path):0)}
return{NODES,space,PATHS,HOMES,HOODS,week,all,load,points,xp,taxCut}})();
window.claimItem=async url=>{const r=await fetch(url,{headers:{'X-Firebase-ETag':'true'}}),tag=r.headers.get('ETag'),x=await r.json();if(!x||!(await fetch(url,{method:'DELETE',headers:{'if-match':tag}})).ok)throw new Error('That item is already gone.');return x};
window.certify=(x,maker,buyer)=>{const c=x.cert||{serial:Date.now()+Math.random().toString(36).slice(2,6),maker,owners:{}};return{...x,cert:{...c,owners:{...c.owners,['o'+Date.now()]:buyer}}}};
(()=>{
const G=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},P=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const E=(t,x,a)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;Object.assign(e,a||{});return e};
const D={classic:null,neon:['#0d0b1e','#18143a','#f1eaff','#ff2e93',"'Orbitron',sans-serif",'10px'],paper:['#f4ecd8','#fffaf0','#3b2f2a','#b5562f',"Georgia,serif",'6px'],terminal:['#000','#07140a','#4dff88','#128a3e',"'Courier New',monospace",'0'],sleek:['#eef1f6','#ffffff','#172033','#3457ff',"system-ui,sans-serif",'16px']};
const hx=(h,s,l)=>'#'+[0,8,4].map(n=>{const k=(n+h/30)%12;return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')}).join('');
window.THEMES=['Frost','Ember','Ocean','Forest','Candy','Desert','Galaxy','Sunset','Mint','Royal','Cherry','Storm','Honey'].flatMap((a,i)=>['Dawn','Noon','Dusk','Night'].map((b,j)=>[i*4+j,a+' '+b])).map(x=>x[1]);
const week=n=>{const h=(Math.floor(n/4)*83+n%4*9)%360,m=n%4,dark=m>1;return[hx(h,.45,dark?.08:.93),hx(h,.4,dark?.15:.98),dark?'#f4f4f8':'#1c1c28',hx((h+(m%2?150:0))%360,.7,.45),["system-ui,sans-serif","Georgia,serif","'Trebuchet MS',sans-serif","'Courier New',monospace"][m],['14px','4px','20px','0'][n%4]]};
const style=E('style');
function design(){const v=G('net_design')||'neon',d=v[0]==='w'?week(+v.slice(1)):D[v];style.textContent=!d?'':`body{background:${d[0]}!important;color:${d[2]}!important;font-family:${d[4]}!important}
 section,.t,.co,.item,.panel{background:${d[1]}!important;color:${d[2]}!important;border:1px solid ${d[3]}66!important;border-radius:${d[5]}!important;box-shadow:0 4px 18px ${d[3]}33}
 h1,nav{background:${d[1]}!important;color:${d[2]}!important;border-bottom:3px solid ${d[3]}}h2{border-color:${d[3]}!important}
 button:not(.c):not(.sw):not(.sq){background:${d[3]}!important;color:#fff!important;border-radius:${d[5]}!important;transition:transform .1s}button:hover{transform:translateY(-1px)}
 input,select,textarea{background:${d[1]}!important;color:${d[2]}!important;border:1px solid ${d[3]}88!important;border-radius:${d[5]}!important}`};
style.id='netd';document.head.append(style,E('style',`#tables:empty:after,#list:empty:after,#aucs:empty:after,#shops:empty:after,#sale:empty:after,#own:empty:after,.list:empty:after{content:'Nothing here yet.';opacity:.6}
.netbusy button{pointer-events:none;opacity:.6}.netbusy:before{content:'';position:fixed;top:0;left:0;height:3px;width:100%;background:#f2b134;z-index:99999;animation:nb 1s infinite}@keyframes nb{from{transform:translateX(-100%)}to{transform:translateX(100%)}}`));
design();addEventListener('storage',design);
document.head.append(E('style','body{line-height:1.5;font-size:16px}section{padding:14px;margin:12px auto;max-width:900px}button{padding:8px 14px;margin:3px;cursor:pointer}input,select,textarea{padding:7px;margin:3px}h1,h2,h3{line-height:1.2}.item{padding:8px;margin:6px 0}button.c,button.sw{padding:0;margin:0}'));
// spinner and no double clicks while saving
const F=window.fetch.bind(window);let n=0;
window.CFG=()=>{let c={};try{c=JSON.parse(localStorage.getItem('net_cfg'))||{}}catch(e){}return{tax:c.tax??5,goal:c.goal??5000,paper:c.paper||[1,10,100]}};
// 5% tax on wages and sales goes to the bank
function tax(u){const inc=v=>v?.['.sv']?.increment,add=(k,n)=>u[k]={'.sv':{increment:(inc(u[k])||0)+n}};let total=0;const market=Object.keys(u).some(k=>k.startsWith('sold/'));
 for(const[k,v]of Object.entries(u)){let m=k.match(/^companies\/([^/]+)\/sales\//);
  if(m&&v){const c=`companies/${m[1]}/cash`,t=Math.round(v.price*CFG().tax/100);if(t&&inc(u[c])>=t){add(c,-t);total+=t}continue}
  if(!(m=k.match(/^ledger\/(.+)$/))||!v?.to)continue;const bal=`accounts/${v.to}/balance`;
  if(!((market&&v.from)||/^(Auction: |Auction sale|Sold company|Rent from|Pay from|Job: |Commission won|Copy sold|Ad income)|shift bonus$/.test(v.note||'')))continue;
  const t=Math.round(v.amt*Math.max(0,CFG().tax-SK.taxCut(v.to,v.note||''))/100);if(!t||!(inc(u[bal])>=t))continue;add(bal,-t);total+=t;const h=`history/${v.to}/${m[1]}`;if(u[h])u[h]={...u[h],amt:v.amt-t,note:(v.note||'Sale')+' (after tax)'}}
 if(total)add('treasury/balance',total);return u}
window.fetch=async(u,o)=>{if(o?.method==='PATCH'&&/\/\.json$/.test(u))o={...o,body:JSON.stringify(tax(JSON.parse(o.body)))};const w=o&&o.method&&o.method!=='GET';if(w&&n++===0)document.documentElement.classList.add('netbusy');try{const res=await F(u,o);if(res.ok&&o?.method==='PATCH'&&/\/\.json$/.test(u))SK.xp(JSON.parse(o.body),u.slice(0,-6),F);return res}finally{if(w&&--n===0)document.documentElement.classList.remove('netbusy')}};
// confirm panel with price, tax and balance
const RISK=/^(Buy|Delete|Sell|Borrow|Bid|Place bid|Join|Approve|Remove|Repay|Lend|Pay|Send (money|bill|offer)|Offer company|Accept raise|Contribute|Received, pay)\b/;let pass=null;
async function ask(b){const old=document.getElementById('netask');old?.remove();const text=b.textContent,m=(text+' '+(b.closest('.item,.t,div')?.textContent||'')).match(/\$([\d,]+\.?\d*)/),box=E('div',null,{id:'netask',className:'panel'});
 box.style.cssText='position:fixed;left:50%;top:20%;transform:translateX(-50%);width:min(340px,92vw);z-index:99998;background:Canvas;color:CanvasText;border:3px solid;border-radius:12px;padding:14px';
 box.append(E('h3',text+'?'));const info=E('div');box.append(info,E('button','Yes',{onclick:()=>{box.remove();pass=b;b.click();pass=null}}),E('button','Cancel',{onclick:()=>box.remove()}));document.body.append(box);
 if(!m)return;const price=Math.round(+m[1].replace(/,/g,'')*100),$=c=>'$'+(c/100).toFixed(2),tax=Math.round(price*CFG().tax/100);
 if(/^Sell/.test(text)){info.textContent=`Price ${$(price)}. Tax ${$(tax)}, you get ${$(price-tax)}.`;return}
 info.textContent=`Amount shown: ${$(price)}. Sales tax (${CFG().tax}%) comes out of the seller’s share.`;
 try{const a=await(await fetch(`${G('pb_db').replace(/\/+$/,'')}/accounts/${G('pb_user')}.json`)).json();if(/^(Buy|Join|Bid|Place|Pay|Repay|Lend|Contribute|Send money|Received)/.test(text))info.append(E('div',`Balance ${$(a.balance)} → about ${$(a.balance-price)}`))}catch(e){}}
addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b===pass||b.closest('#netask')||b.textContent==='Join chat'||!RISK.test(b.textContent))return;e.stopImmediatePropagation();e.preventDefault();ask(b)},true);
// Enter presses the next button
addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||e.defaultPrevented||t.tagName!=='INPUT'||t.onkeydown||/^(db|un|pw|name|msgIn)$/.test(t.id))return;let b=t;while((b=b.nextElementSibling)&&b.tagName!=='BUTTON');b?.click()});
const GUIDE={'paper-bank':'Your cash. Send money and see your history.','the-net':'Wallet and contracts.','stock-market':'Buy and sell shares and found companies.',market:'Buy things players made. Make yours in the Studio.',bazaar:'Auctions and company shops.',street:'Step into storefronts, run yours and bid on the billboard.',trade:'Swap with players, commission work, order, subscribe and borrow.',company:'Manage companies, staff and payroll.',business:'Jobs, ranks, shifts, contracts, franchises and mergers.',money:'Credit scores, player loans, CDs and savings goals.',town:'Live auctions, newspaper, messages and friend activity.',goals:'Chip in to unlock themes and suggest features.',studio:'Buy paper, make art and music, and manage your inventory.',chess:'Start or join a game. The winner takes the pot.',poker:'Five card draw for stakes.','pixel-wall':'Place one pixel a minute.',chat:'Talk with other players.',home:'Decorate and visit homes.',extras:'Savings, loans, jobs and friends.',court:'File and vote on cases.',terminal:'Mine NetCoin and run commands.',park:'Walk around and meet people.',sites:'Build and visit player websites.',news:'Headlines and leaderboards.',ads:'Buy advertising.',admin:'Admin tools.'};
let lastError='';addEventListener('error',e=>lastError=e.message);addEventListener('unhandledrejection',e=>lastError=String(e.reason));
function help(){const page=location.pathname.split('/').pop().replace('.html','');if(!GUIDE[page])return;const bar=E('div');bar.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9000';
 bar.append(E('button','How this works',{onclick:()=>alert(GUIDE[page])}),E('button','Report a problem',{onclick:async()=>{const text=prompt('What went wrong?');if(!text)return;try{const r=await fetch(`${G('pb_db').replace(/\/+$/,'')}/reports/${Date.now()}.json`,{method:'PUT',body:JSON.stringify({by:G('pb_user')||'?',page,text:text.slice(0,300),error:(lastError||document.getElementById('msg')?.textContent||'').slice(0,200),ts:Date.now()})});alert(r.ok?'Sent to the admin.':'Could not send. Ask the admin to check the reports rule.')}catch(e){alert('Could not send. Check your connection.')}}}));document.body.append(bar)}
function extras(){help();{const b=G('pb_db').replace(/\/+$/,'');if(b)SK.load(b,F).catch(()=>{})}
 if(/market\.html/.test(location.pathname))for(const i of['keep','make','tkeep','tsell']){const b=document.getElementById(i);if(b){b.disabled=true;b.textContent='Use the Studio tab'}}
 document.querySelectorAll('input[type=password]').forEach(i=>{const b=E('button','Show',{type:'button'});b.onclick=()=>{const s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Hide':'Show'};i.after(b)});
 const up=E('button','↑ Top',{onclick:()=>scrollTo({top:0,behavior:'smooth'})});up.style.cssText='position:fixed;right:10px;bottom:10px;display:none';document.body.append(up);addEventListener('scroll',()=>up.style.display=scrollY>500?'':'none');
 const off=E('div','You are offline. Changes will not save.');off.style.cssText='position:fixed;top:0;left:0;right:0;background:#b00;color:#fff;text-align:center;z-index:99999';document.body.append(off);const net=()=>off.hidden=navigator.onLine;addEventListener('online',net);addEventListener('offline',net);net();
 // name and company suggestions
 const base=G('pb_db').replace(/\/+$/,''),get=async p=>await(await F(`${base}/${p}.json`)).json();
 if(base)for(const[id,path,re]of[['netU','accounts',/user|player|\bwith\b|who/i],['netC','companies',/company|ticker/i]]){const l=E('datalist',null,{id});document.body.append(l);
  get(path).then(o=>l.append(...Object.keys(o||{}).map(k=>new Option(k)))).catch(()=>{});document.querySelectorAll('input[placeholder]').forEach(i=>{if(re.test(i.placeholder)&&!/^(un|name|db)$/.test(i.id))i.setAttribute('list',id)})}
 // sorting for listings
 for(const id of['sale','aucs','shops']){const box=document.getElementById(id);if(!box)continue;const s=E('select');s.append(new Option('Newest / default',''),new Option('Price: low to high','1'),new Option('Price: high to low','-1'));box.before(s);
  const sort=()=>{box.style.cssText='display:flex;flex-direction:column';[...box.children].forEach(c=>{const m=c.textContent.match(/\$([\d,.]+)/);c.style.order=s.value&&m?Math.round(+m[1].replace(/,/g,'')*100)*s.value:0})};s.onchange=sort;new MutationObserver(sort).observe(box,{childList:true})}
 // wallet on The Net page
 const u=G('pb_user');if(base&&u&&/the-net\.html/.test(location.pathname)){const w=E('section',null,{className:'panel'});w.style.padding='12px';document.body.append(w);
  const money=c=>'$'+((c||0)/100).toLocaleString(undefined,{minimumFractionDigits:2});
  const load=async()=>{const[a,s,l,c]=await Promise.all(['accounts/','savings/','loans/','btc/'].map(p=>get(p+u)));const sv=s?Math.floor(s.amt*(1+.01*Math.floor((Date.now()-s.since)/864e5))):0;
   w.replaceChildren(E('h2','Wallet'),...[`Cash: ${money(a?.balance)}`,`Savings: ${money(sv)}`,`Loan owed: ${money(l?.owed)}`,`NetCoin: ${c||0}`].map(t=>E('div',t)))};load().catch(()=>{});setInterval(()=>load().catch(()=>{}),10000)}
}
document.readyState==='loading'?addEventListener('DOMContentLoaded',extras):extras();
})();
