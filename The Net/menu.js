(()=>{
const E=(t,x,a)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;Object.assign(e,a||{});return e};
const nav=document.querySelector('nav'),money=c=>'$'+((c||0)/100).toLocaleString(undefined,{minimumFractionDigits:2});
// stay signed in across refreshes (until this tab is closed)
try{const s=JSON.parse(sessionStorage.getItem('net_s'));if(s){session=s;draw();reload()}}catch(e){}
for(const[label,names]of[['Money',['Bank','Credit & CDs','The Net','Stocks','Company','Business','Market','Bazaar','Trade','Ads']],['Play',['Poker','Chess','Pixels','Park','Terminal']],['Town',['Skills','Weekly','Festival','Goals','Studio','Town','Street','Chat','Home','Sites','Extras','Court']],['Info',['News','Admin']]]){
 const g=E('span');g.style.cssText='display:inline-block;margin:0 8px 4px 0';g.append(E('small',label+' '),...names.map(n=>buttons[apps.findIndex(a=>a[0]===n)]).filter(Boolean));document.getElementById('tabs').append(g)}
const tabs=n=>buttons[apps.findIndex(a=>a[0]===n)];
for(const[name,list]of[['Shop',['Market','Bazaar','Street','Trade']],['Companies',['Company','Business']]]){const kids=list.map(tabs).filter(Boolean);if(!kids.length)continue;const sub=E('span',null,{hidden:true}),main=E('button',name+' ▾',{onclick:()=>{sub.hidden=!sub.hidden;if(!sub.hidden)kids[0].click()}});kids[0].before(main,sub);sub.append(...kids)}
const panel=E('div' ,null,{className:'panel',hidden:true});panel.style.cssText='position:fixed;top:60px;right:10px;width:min(340px,92vw);max-height:70vh;overflow:auto;z-index:9000;background:Canvas;color:CanvasText;border:2px solid;padding:12px';
const chat=E('div',null,{className:'panel',hidden:true});chat.style.cssText='position:fixed;right:10px;bottom:10px;width:min(360px,94vw);height:min(480px,70vh);z-index:9001;background:Canvas;border:2px solid;display:flex;flex-direction:column';
document.body.append(panel,chat);chat.style.display='none';
const closeChat=E('button','Close chat',{onclick:()=>chat.style.display='none'});
function openChat(){if(!chat.children.length){const f=E('iframe',null,{src:'chat.html'});f.style.cssText='flex:1;border:0;width:100%';chat.append(closeChat,f)}chat.style.display=chat.style.display==='none'?'flex':'none';chat.hidden=false}
let view='',coming=[];
function open(v){if(view===v&&!panel.hidden){panel.hidden=true;return}view=v;panel.hidden=false;render()}
const bal=E('b'),bell=E('button','🔔 0',{onclick:()=>open('Inbox')});
const bar=E('div');bar.append(bal,' ',E('button','Dashboard',{onclick:()=>open('Dashboard')}),bell,E('button','Friends',{onclick:()=>open('Friends')}),E('button','Chat',{onclick:openChat}),E('button','Help',{onclick:()=>open('Help')}));
const look=E('select');for(const n of['neon','paper','terminal','sleek','classic'])look.append(new Option('Design: '+n,n));look.value=localStorage.getItem('net_design')||'neon';
look.onchange=()=>{localStorage.setItem('net_design',look.value);dispatchEvent(new Event('storage'))};
const mute=E('button'),ml=()=>mute.textContent=localStorage.getItem('net_mute')?'Ads: off':'Ads: on';mute.onclick=()=>{localStorage.getItem('net_mute')?localStorage.removeItem('net_mute'):localStorage.setItem('net_mute','1');ml()};ml();
nav.append(bar);
// clean top bar: balance, alerts and chat stay out, the rest goes under More
const more=E('div',null,{className:'panel',hidden:true});more.style.cssText='position:absolute;right:8px;top:48px;z-index:9100;display:flex;flex-direction:column;padding:8px;background:Canvas;color:CanvasText;border:1px solid;border-radius:12px';
const toggle=()=>more.style.display=more.style.display==='none'?'flex':'none';
const [dash,,friends,,help]=[...bar.querySelectorAll('button')];const full=document.getElementById('full');
more.append(dash,friends,help,look,mute,...(full?[full]:[]));more.hidden=false;more.style.display='none';
more.addEventListener('click',e=>{if(e.target.closest('button,a'))toggle()});
bar.append(E('button','☰ More',{onclick:toggle}),more);bar.style.cssText='margin-left:auto;display:flex;align-items:center;gap:6px';
const appBtn=n=>buttons[apps.findIndex(a=>a[0]===n)];more.append(appBtn('Map'),appBtn('Profile'));appBtn('Profile').hidden=true;
addEventListener('message',e=>{if(e.data?.net==='go')appBtn(e.data.tab)?.click()});
const favRow=E('div');favRow.style.cssText='order:4;width:100%';nav.append(favRow);
const favs=()=>{try{return JSON.parse(localStorage.getItem('net_favs'))||[]}catch(e){return[]}};
const drawFavs=()=>favRow.replaceChildren(...favs().filter(n=>appBtn(n)).map(n=>E('button','★ '+n,{onclick:()=>appBtn(n).click()})));
more.append(E('button','★ Pin or unpin this tab',{onclick:()=>{const i=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');if(i<0)return;const n=apps[i][0],f=favs();localStorage.setItem('net_favs',JSON.stringify(f.includes(n)?f.filter(x=>x!==n):[...f,n]));drawFavs()}}));drawFavs();
const tabBox=document.getElementById('tabs'),groups=[...tabBox.children],cats=E('div'),row=E('div');
const pick=g=>{groups.forEach((x,i)=>{x.style.display=x===g?'inline-flex':'none';cats.children[i].setAttribute('aria-pressed',x===g)})};
for(const g of groups){const label=g.querySelector('small');cats.append(E('button',label.textContent.trim(),{onclick:()=>pick(g)}));label.remove();g.style.cssText='flex-wrap:wrap;gap:2px'}
row.append(...groups);tabBox.append(cats,row);tabBox.style.cssText='order:3;width:100%';
nav.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;position:relative';
document.head.append(E('style',`html body nav button:not(.c):not(.sw):not(.sq){background:transparent!important;color:inherit!important;border:0!important;border-radius:999px!important;padding:5px 12px;margin:0;box-shadow:none}
html body nav button:not(.c):not(.sw):not(.sq):hover{background:#8883!important}
html body nav button[aria-pressed=true]:not(.c):not(.sw):not(.sq){background:#8884!important;font-weight:700}
#tabs>div:first-child{border-bottom:1px solid #8884;padding-bottom:4px;margin-bottom:4px}nav [hidden]{display:none!important}`));
pick(groups.find(g=>g.querySelector('[aria-pressed=true]'))||groups[0]);
const get=async p=>await(await fetch(session.db+'/'+p+'.json')).json();
const HELP=['Bank: your cash. The Net: wallet and contracts.','Stocks and Company: invest, found, hire.','Market, Bazaar, Home: make, buy, auction and decorate.','Poker, Chess, Pixels, Park, Terminal: games.','Extras: savings, loans, jobs, friends.','If Friends shows nobody online, add to your Firebase rules: "presence": { ".read": true, ".write": true }'];
let landed='';
const TRY=[['Make something in the Studio','Studio'],['Chip in to the town goal','Goals'],['Visit the shopping street','Street'],['Start a chess game','Chess'],['Read the newspaper','Town'],['Look for a job','Business']];
async function settings(out){const c=window.CFG(),fields=[['Tax %',c.tax],['Town goal ($)',c.goal/100],['Basic paper ($)',c.paper[0]/100],['Premium paper ($)',c.paper[1]/100],['Best paper ($)',c.paper[2]/100]].map(([n,v])=>{const l=E('label',n+' '),i=E('input',null,{type:'number',value:v,step:'0.01'});l.style.display='block';l.append(i);out.push(l);return i});
 out.push(E('button','Save settings',{onclick:async()=>{const[tax,goal,...p]=fields.map(i=>+i.value);if(!(tax>=0&&tax<=25&&goal>0&&p.every(v=>v>0)))return alert('Tax is 0 to 25. Other values must be above 0.');const r=await fetch(session.db+'/config.json',{method:'PUT',body:JSON.stringify({tax,goal:Math.round(goal*100),paper:p.map(v=>Math.round(v*100))})});alert(r.ok?'Saved.':'Add the config rule in Firebase first.')}}),E('h4','Problem reports'));
 for(const[k,x]of Object.entries(await get('reports')||{}).reverse())out.push(E('div',`${x.by} on ${x.page}: ${x.text}${x.error?' ['+x.error+']':''}`),E('button','Resolved',{onclick:async()=>{await fetch(`${session.db}/reports/${k}.json`,{method:'DELETE'});render()}}))}
async function render(){if(panel.hidden)return;const out=[E('h3',view),E('button','Close',{onclick:()=>panel.hidden=true})],line=t=>out.push(E('div',t));
 if(view==='Help'){HELP.forEach(line);out.push(E('button','Replay tutorial',{onclick:()=>{panel.hidden=true;tour()}}))}
 else if(!session)line('Sign in first.');
 else if(view==='Settings')await settings(out);
  else{const u=session.u,list=window.inbox||[];
  if(view==='Friends'){const[f,p]=await Promise.all([get('friends/'+u),get('presence')]);for(const n of Object.keys(f||{}))line((Date.now()-(p?.[n]||0)<60000?'🟢 ':'⚪ ')+n);if(!f)line('Add friends on the Extras tab.')}
  else{if(view==='Dashboard'){const[a,s]=await Promise.all([get('accounts/'+u),get('stocks/'+u)]);line('Cash: '+money(a?.balance));line('Stocks: '+(Object.entries(s||{}).filter(([,q])=>q>0).map(([k,q])=>q+' '+k).join(', ')||'none'));
     const[mail,bills]=await Promise.all([get('mail/'+u),get('bills')]),todo=[];if(turns)todo.push(`${turns} chess move(s) waiting`);const asks=Object.values(mail||{}).filter(m=>m.ask&&!m.paid||m.item).length;if(asks)todo.push(`${asks} message(s) on the Town tab need you`);const owed=Object.values(bills||{}).filter(b=>b.who?.[u]===false).length;if(owed)todo.push(`${owed} bill(s) to pay on the Trade tab`);
     out.push(E('h4','Needs attention'));todo.length?todo.forEach(line):line('All caught up.');const[idea,tab]=TRY[Math.floor(Date.now()/864e5)%TRY.length];out.push(E('h4','Try today'),E('button',idea,{onclick:()=>{panel.hidden=true;tabs(tab)?.click()}}));out.push(E('h4','Coming up'));coming.length?coming.forEach(line):line('Nothing scheduled.');out.push(E('h4','Alerts'))}
   list.length?list.slice(-12).reverse().forEach(([,t])=>line(t)):line('No alerts.')}}
 panel.replaceChildren(...out)}
let turns=0;
// welcome tutorial for new accounts
const TOUR=[['Welcome to The Net','This is a town run by its players. Money here is play money. Here is a quick tour.'],
['Your money','Your balance is at the top. The Bank holds your cash, and 5% of wages and sales goes to it as tax.','Bank'],
['Earn something','Take a job or add friends on Extras. Companies also take job applications on the Business tab.','Extras'],
['Make something','Buy paper in the Studio, make art or music, then sell it from your inventory.','Studio'],
['Go shopping','Walk the shopping street and step into any storefront.','Street'],
['Play together','Chess, poker, the park and the pixel wall are under Play.','Chess'],
['Pitch in','Chip in to the weekly town goal to unlock new themes, and suggest features.','Goals'],
['Stay safe','Check a player’s credit score before making a deal. You can replay this tour from Help.','Credit & CDs']];
function tour(n=0){document.getElementById('tour')?.remove();if(n>=TOUR.length)return;const[t,x,tab]=TOUR[n],box=E('div',null,{id:'tour',className:'panel'});
 box.style.cssText='position:fixed;left:50%;bottom:16px;transform:translateX(-50%);width:min(420px,92vw);z-index:9500;background:Canvas;color:CanvasText;border:3px solid;border-radius:12px;padding:14px';
 box.append(E('h3',t),E('p',x),E('small',`Step ${n+1} of ${TOUR.length} `));
 if(n)box.append(E('button','Back',{onclick:()=>tour(n-1)}));
 if(tab)box.append(E('button','Show me',{onclick:()=>{const i=apps.findIndex(a=>a[0]===tab);if(i>=0)show(i)}}));
 box.append(E('button',n===TOUR.length-1?'Finish':'Next',{onclick:()=>tour(n+1)}),E('button','Skip tour',{onclick:()=>tour(TOUR.length)}));document.body.append(box)}
let greeted='';
async function welcome(){const u=session.u;if(greeted===u)return;greeted=u;
 try{if(localStorage.getItem('net_tour_'+u)||await get('tutorial/'+u))return;const hist=await get('history/'+u);
  localStorage.setItem('net_tour_'+u,'1');fetch(`${session.db}/tutorial/${u}.json`,{method:'PUT',body:'true'}).catch(()=>{});
  if(Object.keys(hist||{}).length<=1)tour()}catch(e){greeted=''}}
// gifts arrive wrapped
async function gift(){if(document.getElementById('gift'))return;const u=session.u,first=Object.entries(await get('gifts/'+u)||{})[0];if(!first)return;const[k,g]=first;
 const box=E('div',null,{id:'gift'});box.style.cssText='position:fixed;inset:0;z-index:99990;background:#000b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px';
 const art=E('div','🎁');art.style.fontSize='120px';art.animate([{transform:'rotate(-8deg)'},{transform:'rotate(8deg)'}],{duration:400,iterations:Infinity,direction:'alternate'});
 const text=E('h2','A gift from '+g.from),open=E('button','Open it',{onclick:async()=>{open.disabled=true;const url=`${session.db}/gifts/${u}/${k}.json`,r=await fetch(url,{headers:{'X-Firebase-ETag':'true'}}),tag=r.headers.get('ETag');if(!await r.json()||!(await fetch(url,{method:'DELETE',headers:{'if-match':tag}})).ok)return box.remove();
  const p={};if(g.amt){const n=Date.now()+'g',rec={type:'issue',from:null,to:u,amt:g.amt,note:'Gift',ts:{'.sv':'timestamp'}};p[`accounts/${u}/balance`]={'.sv':{increment:g.amt}};p[`history/${u}/${n}`]=rec;p['ledger/'+n]=rec}if(g.item)p[`owned/${u}/${g.key}`]=g.item;
  const w=await fetch(session.db+'/.json',{method:'PATCH',body:JSON.stringify(p)});if(!w.ok){await fetch(url,{method:'PUT',body:JSON.stringify(g)});return box.remove()}
  art.getAnimations().forEach(a=>a.cancel());art.textContent='🎉';art.animate([{transform:'scale(.2) rotate(-180deg)'},{transform:'scale(1.3)'},{transform:'scale(1)'}],{duration:700});
  text.textContent=[g.amt&&money(g.amt),g.item?.name].filter(Boolean).join(' and ')+(g.msg?` · “${g.msg}”`:'');open.replaceWith(E('button','Lovely',{onclick:()=>box.remove()}))}});
 box.append(art,text,open);document.body.append(box)}
let themes=0;
async function themeList(){const n=Object.keys(await get('town/unlocked')||{}).length;for(;themes<n;themes++)look.append(new Option('Design: '+window.THEMES[themes],'w'+themes));look.value=localStorage.getItem('net_design')||'neon'}
async function tick(){if(session)themeList().catch(()=>{});if(session){gift().catch(()=>{});welcome();const cfg=await get('config');if(cfg)localStorage.setItem('net_cfg',JSON.stringify(cfg));
  if(landed!==session.u){landed=session.u;view='Dashboard';panel.hidden=false;render();if(await get('meta/admin')===session.u)more.append(E('button','Settings',{onclick:()=>open('Settings')}))}}if(!session){bal.textContent='';return}sessionStorage.setItem('net_s',JSON.stringify(session));
 fetch(`${session.db}/presence/${session.u}.json`,{method:'PUT',body:JSON.stringify({'.sv':'timestamp'})}).catch(()=>{});
 const u=session.u,[a,ch,au]=await Promise.all([get('accounts/'+u),get('chess'),get('auctions')]);bal.textContent=money(a?.balance);
 turns=Object.values(ch||{}).filter(g=>!g.over&&g.b&&g[g.turn]===u).length;
 coming=Object.values(au||{}).filter(x=>x.end>Date.now()&&(x.seller===u||x.bid?.by===u)).map(x=>`Auction ${x.name} ends ${new Date(x.end).toLocaleString()}`);
 const [p2,cd,sch]=await Promise.all([get('p2p'),get('cds/'+u),get('companies')]),at=t=>new Date(t).toLocaleString();
 coming.push(...Object.values(p2||{}).filter(l=>l.borrower===u).map(l=>'Loan to '+l.lender+' due '+at(l.due)),...Object.values(cd||{}).map(c=>'CD matures '+at(c.end)),...Object.entries(sch||{}).flatMap(([t,k])=>Object.values(k.sched||{}).filter(s=>s.u===u&&!s.done&&s.at>Date.now()).map(s=>t+' shift '+at(s.at))));
 const count=(window.inbox||[]).filter(([k])=>!/^[0-9]/.test(k)).length+turns;bell.textContent='🔔 '+count;
 const dot=(n,on)=>{const b=buttons[apps.findIndex(x=>x[0]===n)];if(b)b.textContent=n+(on?' 🔴':'')},has=w=>(window.inbox||[]).some(([,t])=>t.includes(w+' tab'));
 dot('Chess',turns);dot('Company',has('Company'));dot('Court',has('Court'));dot('Sites',has('Sites'))}
const out=window.draw;window.draw=m=>{out(m);if(!session)sessionStorage.removeItem('net_s')};
setInterval(()=>tick().catch(()=>{}),10000);tick().catch(()=>{});
})();

// forced updates: when the hosted copy changes, every open Net reloads itself
(()=>{if(!location.protocol.startsWith('http'))return;let mine=null,busy=false;
 async function check(){if(busy)return;const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim();
  if(mine===null){mine=localStorage.getItem('net_ver')||'';}
  if(v===mine)return;busy=true;
  const b=document.createElement('div');b.textContent='Updating The Net…';b.style.cssText='position:fixed;inset:0;z-index:999999;background:#000d;color:#fff;display:flex;align-items:center;justify-content:center;font-size:28px';document.body.append(b);
  const files=[location.pathname,'net.js','menu.js','chat.html',...apps.map(a=>a[1])];
  await Promise.all(files.map(f=>fetch(f,{cache:'reload'}).catch(()=>{})));
  localStorage.setItem('net_ver',v);location.reload()}
 check().catch(()=>{});setInterval(()=>check().catch(()=>{}),60000)})();
