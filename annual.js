'use strict';
const $ = s => document.querySelector(s);
const views = { web: 'Web', h5: 'H5', app: 'App' };
const pages = { home:'首页', review:'年度回顾', poll:'年度 TOP 10', search:'搜索作品', vip:'我的 VIP', play:'内容详情' };
const chapters = ['观影时光','偏爱分类','观影时段','我的最爱','年度画像'];
const genres = [
  ['原创混剪',34,91,0,'你总能在熟悉的镜头里，发现新的故事。'],
  ['AI 短剧',21,56,1,'平行世界里的另一种可能，你一集也没落下。'],
  ['旅行记录',17,46,3,'从海岛到山谷，你跟着镜头走了很远。'],
  ['生活日常',13,35,4,'你喜欢的故事，也藏在普通人的一天里。'],
  ['音乐现场',9,24,2,'灯光亮起的那一刻，你也在台下。'],
  ['其他',6,16,16,'绘画、宠物与意外发现，也装进了你的播放记录。']
];
const films = [
  ['城市夜行计划','city',0,12842,'阿澈的镜头','沿着末班车的路线，收集一座城市熄灯前的十种声音。'],
  ['平行来信','letter',1,11608,'风铃工作室','一封从十年后寄来的信，改写了樱花树下的约定。'],
  ['深夜电台 2026','radio',4,9840,'无眠频道','在末班地铁开走前，把最后一首歌留给陌生人。'],
  ['海边的约定','sea',2,8264,'海盐日记','一张旧照片，带两个朋友回到分别那天的海岸。'],
  ['镜头之外','lens',3,7421,'一帧慢放','一年里，摄影师第一次把镜头对准自己的生活。'],
  ['今晚去看星星','stars',0,6308,'银河放映室','将十二个无人打扰的夜晚，剪进同一片星空。'],
  ['林间有回声','forest',3,5972,'小满在路上','住进山林的第一周，没有闹钟，只有水声和鸟鸣。'],
  ['公路尽头','road',0,5210,'慢速行星','把旅人们开向不同终点的公路剪成一条长路。'],
  ['蓝色假日','blue',2,4591,'海盐日记','在岛上过没有行程表的三天，迷路也有好风景。'],
  ['凌晨零点的车站','neon',1,4116,'第七格','每到零点，站台上都会多出一班开往昨天的列车。'],
  ['山湖之间','lake',2,4116,'远山来客','翻过最后一座山口，湖边那间小屋终于亮起了灯。'],
  ['下一首，夏天','concert',4,3889,'回声计划','校园乐队毕业前的最后一次合奏，所有人都在唱副歌。'],
  ['一只猫的周末','forest',5,3520,'毛球观察局','记录一只猫在老房子里度过的慢悠悠周末。'],
  ['画给清晨的一封信','letter',5,3370,'纸上星球','插画师从一封旧信开始，画出十二个清晨。'],
  ['沿河骑行的人','road',5,3205,'慢速行星','沿着河流向前，寻找城市地图以外的路。'],
  ['雨后便利店','neon',5,3048,'第七格','雨夜里的便利店，留着一盏温暖的灯。'],
  ['小岛餐桌','blue',5,2917,'海盐日记','岛上的食材、厨房和每一位来吃饭的朋友。'],
  ['把旧信折成船','sea',5,2770,'风铃工作室','一群孩子让旧信漂向看不见的远方。'],
  ['楼下的鸟朋友','lake',5,2634,'小满在路上','每天清晨，窗台旁都会有鸟儿停留。'],
  ['城市最后一班车','city',5,2490,'阿澈的镜头','末班车停靠前，司机记得每一站的故事。'],
  ['十公里的海风','sea',2,2310,'海盐日记','沿着海岸走十公里，收集没有滤镜的蓝色。'],
  ['周末收集计划','forest',3,1980,'小满在路上','把周末交给森林、旧书和一场临时出发。'],
  ['从第一封信开始','letter',1,1765,'纸上星球','一封迟到的信，串起一段被忘记的夏天。'],
  ['城市，下一站','city',5,1490,'阿澈的镜头','每一站都有人下车，也有人刚刚出发。']
].map(([name,img,type,votes,author,story],id)=>({name,img,type,votes,author,story,id}));
const times = [15,9,5,2,1,2,5,9,12,7,7,10,20,16,10,9,11,18,20,25,38,47,68,57];
const publicDates = ['12月18日','12月16日','12月12日','12月09日','12月05日','12月02日','11月28日','11月24日','11月20日','11月16日','11月12日','11月08日','11月04日','10月30日','10月26日','10月22日','10月18日','10月14日','10月10日','10月06日','09月28日','09月22日','09月16日','09月10日'];
const publicHeats = [98,95,91,88,84,81,78,75,72,69,67,64,61,58,55,52,49,46,43,40,37,34,31,28];
const publicComments = [286,241,198,176,159,143,128,116,104,96,89,83,76,69,63,58,52,47,42,38,34,29,25,21];
const extra = {
  arrow:'M4 12h16m-6-6 6 6-6 6',back:'m15 5-7 7 7 7',close:'m6 6 12 12M18 6 6 18',
  share:'M12 15V3m-4 4 4-4 4 4M7 10H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2',
  crown:'m2 6 5 5 5-8 5 8 5-5-3 12H5ZM6 21h12',
  moon:'M20.8 14.2A9 9 0 0 1 9.8 3.3 9 9 0 1 0 20.8 14.2ZM17 2v6m-3-3h6',
  radar:'m12 2 10 7-4 12H6L2 9zM12 2v10m10-3-10 3 6 9m-12 0 6-9L2 9m10-2 5.2 3.7-2 6.1H8.8l-2-6.1z',
  search:'m20 20-4.2-4.2M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
  book:'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22zM4 5.5V22m0-14h16',
  community:'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.87M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8m8-7.87a4 4 0 0 1 0 7.75',
  copy:'M9 9h12v12H9zM15 5V3H3v12h2',more:'M5 12h.1m6.9 0h.1m6.9 0h.1',
  down:'m6 9 6 6 6-6',screen:'M2 4h20v13H2zM12 17v4M8 21h8',
  clock:'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  ticket:'M2 5h20v5a2 2 0 1 0 0 4v5H2v-5a2 2 0 1 0 0-4zM15 5v3m0 3v2m0 3v3',
  film:'M2 4h20v16H2zM6 4v16M18 4v16M2 9h4m12 0h4M2 15h4m12 0h4M6 12h12',
  star:'M12 0Q13 11 24 12 13 13 12 24 11 13 0 12 11 11 12 0Z',
  sound:'m4 9 5 0 5-5v16l-5-5H4zM17 8q4 4 0 8m3-11q6 7 0 14'
};
function icon(name,size=19) {
  const nodes = extra[name] ? '<path d="'+extra[name]+'"/>' : localIcons[name].map(([tag,a])=>'<'+tag+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('');
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${name==='star'?'currentColor':'none'}" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="${name==='more'?3.5:name==='star'?0:1.8}">${nodes}</svg>`;
}
const storageKey='51-annual-2026-v3';
const empty=()=>({picks:[],submitted:false,submittedAt:0,voteHistory:[],claimed:0,extraDays:0,referrals:[],quality:'720P',adFree:false,queue:[],favorite:null,background:false,account:'guest',accountPromptSeen:false,favoriteTab:'post'});
function readData(){
  try {const data=JSON.parse(localStorage.getItem(storageKey));if(data&&Array.isArray(data.picks)&&data.picks.length<=3&&data.picks.every(id=>films[id])){const next={...empty(),...data};if(!Array.isArray(next.voteHistory))next.voteHistory=[];if(next.submitted&&next.voteHistory.length===0)next.voteHistory=[{year:2026,at:next.submittedAt||0,picks:[...next.picks]}];return next}}catch{}
  return empty();
}
let user=readData();
const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(user))}catch{}};
const params=new URLSearchParams(location.search);
const small=matchMedia('(max-width: 720px), (max-width: 1024px) and (max-height: 540px)');
const handheld=matchMedia('(pointer:coarse) and (max-width: 1180px)');
const initialView=params.get('view');
const widths=[360,375,393,430],heights=[800,812,852,932];
const previewWidth={h5:375,app:393};
let manual=Object.hasOwn(views,initialView);
let mode=manual?initialView:small.matches?'h5':'web';
const app=()=>mode==='app';
function route(target){
 if(!app())return target==='home'?'home':target==='search'?'search':'poll';
 return Object.hasOwn(pages,target)?target:'home';
}
function readRoute(){
 const raw=location.hash.slice(1),next=route(raw||'home');
 if(raw&&raw!==next)history.replaceState(history.state,'','#'+next);
 return next;
}
let page=readRoute();
let chapter=0,genre=0,pollTab='current',searchQuery='',activeHour=22,modal='',lastFocus,notice,previewId=0,activeWork=0,activeContent=null,originPage='review',generationTimer=0;
const mobile=()=>mode!=='web'||small.matches;
const active=()=>user.claimed>0&&Date.now()<user.claimed+(7+(user.extraDays||0))*864e5;
const favoritesByType={
 post:{type:'帖子',id:0,title:'城市夜行计划',img:'city',views:18},
 community:{type:'社区',id:2,title:'夜行放映厅',img:'neon',views:26},
 comic:{type:'漫画',id:1,title:'平行来信·特别篇',img:'letter',views:12},
 novel:null
};
const watchHistory={0:18,1:14,2:7,3:12,4:8,5:11,6:5,7:6,8:4,9:3,10:5,11:3,12:7,13:6,14:5,15:4,16:3,17:3,18:2,19:2};
const lateWatch={filmId:5,time:'02:17'};
const photo=f=>'assets/'+f.img+'.webp';
const filmTag=f=>genres[f.type][0];
const logo='<button class="logo" data-page="home" aria-label="51视频活动首页"><i>51</i>视频</button>';
const act=(action,text,cls='primary')=>`<button class="btn ${cls}" data-do="${action}">${text}</button>`;
const round=(action,name,label)=>`<button class="round" data-do="${action}" aria-label="${label}" title="${label}">${icon(name,20)}</button>`;
const switcher=()=>`<div class="switch" role="group" aria-label="切换演示端">${Object.entries(views).map(([key,val])=>`<button data-view="${key}" aria-pressed="${mode===key}">${val}</button>`).join('')}</div>`;
function nav(tabs=false){
 const items=tabs?['review','poll','vip']:['home','review','poll','vip'];
 return `<nav class="${tabs?'tabs':'sections'}" aria-label="活动页面">${items.map(key=>`<button data-page="${key}" ${page===key?'aria-current="page"':''}>${tabs?icon(key==='review'?'Sparkles':key==='poll'?'Trophy':'crown',20):pages[key]}${tabs?({'review':'年度回顾','poll':'Top 10 投票','vip':'我的 VIP'})[key]:''}${key==='vip'&&user.submitted&&!user.claimed?'<i class="dot"></i>':''}</button>`).join('')}</nav>`;
}
function resizePreview(){
 const label=$('#previewSize');if(!label)return;
 const device=$('#device'),width=previewWidth[mode];
 device.style.setProperty('--pw',width+'px');
 device.style.setProperty('--ph',heights[widths.indexOf(width)]+'px');
 label.textContent=views[mode]+' · '+device.clientWidth+' × '+device.clientHeight;
}
function header(){
 const emulate=!small.matches&&!handheld.matches&&mobile();
 document.body.dataset.mode=mode;
 document.body.classList.toggle('mobile',mobile());
 document.body.classList.toggle('emulate',emulate);
 document.body.dataset.page=page;
 $('#preview').innerHTML=emulate&&app()?`<div>${logo}<span>年度活动演示</span></div>${switcher()}<div><label class="sizePicker"><span id="previewSize"></span>${icon('down',14)}<select aria-label="选择手机预览宽度">${widths.map(w=>'<option '+(w===previewWidth[mode]?'selected':'')+' value="'+w+'">'+w+' px</option>').join('')}</select></label>${round('reset','RefreshCw','重置演示')}</div>`:'';
 resizePreview();
 $('#status').innerHTML=emulate&&app()?'<b>9:41</b><span></span><svg aria-hidden="true" viewBox="0 0 85 16" width="73" height="17" fill="currentColor"><path d="M2 10h3v5H2zM7 7h3v8H7zM12 4h3v11h-3zM17 1h3v14h-3zM26 5q10-9 21 0l-2.2 2q-8-7-16.5 0zM30 9q7-6 13 0l-2.3 2Q37 7 32 11zM34 12q3-3 5 0l-2.5 3Z"/><rect x="54" y="2" width="25" height="12" rx="3" fill="none" stroke="currentColor"/><rect x="56" y="4" width="21" height="8" rx="1.5"/><path d="M81 6v4q4-2 0-4"/></svg>':'';
 if(!app()){
  $('#header').innerHTML=`<div class="frame publicHeader">${logo}<div class="publicHeaderActions">${switcher()}${act('download',icon('Download',16)+' 下载 App')}</div></div>`;
  return;
 }
 $('#header').innerHTML=`<div class="mobileHead">${page==='home'?logo:round('back','back','返回')}<b>${page==='review'?'我的年度回顾':pages[page]}</b><div>${page==='review'||page==='poll'?round('share','share','分享'):''}${round('menu','more','活动菜单与切换端')}</div></div>`;
}
function rewardAction(compact=false){
 if(user.claimed)return act('vip',active()?'查看我的 VIP':'查看会员记录');
 if(user.submitted)return act('claim','领取 7 天 VIP '+icon('arrow'));
 return act('poll',(compact?'去投票':'去投票，领 7 天 VIP')+' '+icon('arrow'));
}
function eyebrow(name,label){return `<div class="eyebrow">${icon(name,18)}${label}</div>`}
function constellation(){
 return `<svg class="constellation" aria-hidden="true" viewBox="0 0 540 310" fill="none">
 <defs><radialGradient id="halo"><stop stop-color="white"/><stop offset=".18" stop-color="#d1c7ff" stop-opacity=".6"/><stop offset="1" stop-color="#b1a4ff" stop-opacity="0"/></radialGradient></defs>
 <path d="M50 160 141 108 243 139 296 79 416 54 479 135 380 160 296 79" stroke="#eee4ff" stroke-width="1" opacity=".52"/>
 ${[[50,160,5],[141,108,10],[243,139,6],[296,79,13],[416,54,8],[479,135,6],[380,160,10]].map(([x,y,r])=>`<g transform="translate(${x} ${y})"><circle r="${r*2}" fill="url(#halo)"/><path d="M0 -${r}Q1 -1 ${r} 0Q1 1 0 ${r}Q-1 1 -${r} 0Q-1 -1 0 -${r}" fill="white"/></g>`).join('')}</svg>`;
}
function hero(){
 return `<section class="hero story"><div class="mountains"></div><div class="frame heroIn">
 ${constellation()}
 <div class="heroCopy">
 <div class="overline">${icon('star',18)} 2026 年度观影报告 <i></i></div>
 <h1>星河，这一年你看了</h1>
 <div class="duration"><em>86</em>小时<em>42</em>分钟</div>
 <p>这一年有 <strong>156</strong> 天，你和 51 视频一起度过。<span>看过 <strong>268</strong> 部作品，收藏了 <strong>42</strong> 部。</span></p>
 <div class="actions">${app()?act('next','翻开我的回顾 '+icon('arrow')):mobile()?act('explore','看我的偏好 '+icon('down',16)):rewardAction()}${act('share',icon('share',17)+' 分享回顾','outline')}</div>
 </div>
 ${app()?'':'<div class="signature">2026 <span>／</span> 51 VIDEO</div>'}
 </div></section>`;
}
function radar(){
 const coords=(i,r)=>{const a=(i*60-90)*Math.PI/180;return [170+Math.cos(a)*r,132+Math.sin(a)*r]};
 const poly=p=>genres.map((g,i)=>coords(i,typeof p==='number'?p:g[1]*2.55).join(',')).join(' ');
 return `<svg class="radar" viewBox="0 0 340 256" role="group" aria-label="六维分类偏好雷达图，展示观看最多的五个分类和其他分类">
 <defs><linearGradient id="webfill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#cc9bff" stop-opacity=".65"/><stop offset="1" stop-color="#686aff" stop-opacity=".22"/></linearGradient></defs>
 ${[20.4,40.8,61.2,81.6,102].map(r=>`<polygon points="${poly(r)}" fill="#999cff" fill-opacity=".025" stroke="#8387c1" stroke-opacity=".38"/>`).join('')}
 ${genres.map((_,i)=>`<line x1="170" y1="132" x2="${coords(i,102)[0]}" y2="${coords(i,102)[1]}" stroke="#8584b1" stroke-opacity=".42"/>`).join('')}
 <polygon points="${poly()}" stroke="#b59aff" fill="url(#webfill)" stroke-width="2.3" stroke-linejoin="round"/>
 ${genres.map(([label,p],i)=>{const [x,y]=coords(i,p*2.55),[tx,ty]=[[170,17],[300,79],[300,202],[170,247],[40,202],[40,79]][i];return `<g class="axis" role="button" tabindex="0" aria-pressed="${i===genre}" aria-label="${label} ${p}%" data-genre="${i}"><circle cx="${x}" cy="${y}" r="13" fill="transparent"/><circle cx="${x}" cy="${y}" r="${i===genre?5.6:3.4}" fill="${i===genre?'#f9c6ff':'#b7a0ff'}" stroke="#faf5ff" stroke-width="1.4"/><rect x="${tx-38}" y="${ty-16}" width="76" height="43" fill="transparent"/><text x="${tx}" y="${ty}" text-anchor="middle">${label}</text><text class="pct" x="${tx}" y="${ty+17}" text-anchor="middle">${p}%</text></g>`}).join('')}</svg>`;
}
function taste(){
 const [name,p,n,,desc]=genres[genre];
 const f=films.filter(item=>item.type===genre&&watchHistory[item.id]>0).sort((a,b)=>b.votes-a.votes)[0]||films[0];
 return `<article class="panel taste story">${eyebrow('radar','我的分类偏好')}
 <h2>${genre===0?'最爱看的，是':'你也喜欢'}<strong>${name}</strong></h2>
 <div class="chartHint">点选下方分类，看看你的代表作</div>
 <div class="tasteIn">${radar()}<div class="pick"><div class="genreCount"><b>${n}</b> 部 <span>占比 ${p}%</span></div>
 <p>${desc}</p><button class="miniFilm" data-open-film="${f.id}" aria-label="查看作品 ${f.name}"><img src="${photo(f)}" alt=""><span>${f.name}</span>${icon('CirclePlay',22)}</button>
 </div></div></article>`;
}
function hours(){
 return `<article class="panel hours story">${eyebrow('moon','我的观影时钟')}
 <h2>你的黄金时段在 <strong>22 点后</strong></h2>
 <p class="timeInsight" aria-live="polite">有 <b>${times[activeHour]}</b> 天，你在 <b>${String(activeHour).padStart(2,'0')}:00 — ${String(activeHour).padStart(2,'0')}:59</b> 看过视频。</p>
 <div class="hourGraph"><div class="hourBars">${times.map((v,i)=>`<button data-hour="${i}" aria-label="${i} 点，${v} 天" aria-pressed="${activeHour===i}"><span style="height:${v/68*100}%"></span></button>`).join('')}
 <output style="--x:${Math.max(12,Math.min(88,(activeHour+.5)/24*100))}%;--h:${times[activeHour]/68*100}%">${String(activeHour).padStart(2,0)}:00 · ${times[activeHour]} 天</output></div>
 <div class="ticks">${['00','04','08','12','16','20','24'].map(t=>'<span>'+t+'</span>').join('')}</div></div>
 <div class="lateMoment"><div class="moment">${icon('moon',16)}<span>最晚的一次，<b>${lateWatch.time}</b> 你还在看</span></div><button class="lateItem" data-open-film="${lateWatch.filmId}"><img src="${photo(films[lateWatch.filmId])}" alt=""><span>${films[lateWatch.filmId].name}</span>${icon('CirclePlay',21)}</button></div>
 </article>`;
}
function year(){
 const tabs=[['post','帖子','film'],['community','社区','community'],['comic','漫画','book'],['novel','小说','book']];
 return `<article class="panel favorites story">${eyebrow('star','我的最爱')}<h2>这一年，常看的<strong>都在这里</strong></h2>
 <div class="favoriteGrid" role="list" aria-label="帖子、社区、漫画和小说观看偏好">${tabs.map(([key,label,ic])=>{
  const item=favoritesByType[key];
  return `<article class="favoriteTile" role="listitem" data-favorite-type="${key}"><div class="favoriteTileHead">${icon(ic,17)}<b>${label}</b>${item?`<span>${item.views} 次观看</span>`:''}</div>
   ${item?`<button class="favoriteCard" data-open-favorite="${key}" aria-label="打开${label}年度最常观看内容《${item.title}》"><img src="assets/${item.img}.webp" alt=""><span class="favoriteMeta"><b>${item.title}</b><em>打开内容 ${icon('arrow',14)}</em></span></button>`:`<div class="favoriteEmpty">${icon(ic,22)}<b>今年还没有${label}观看记录</b><span>有观看记录后，会展示你最常看的内容。</span></div>`}
  </article>`;
 }).join('')}</div></article>`;
}
function personaForYear(){
 const nightShare=.37,nightDays=48;
 if(nightShare>=.35&&nightDays>=20)return {title:'夜间探索者',description:'你有超过三分之一的观看发生在 22:00 至次日 05:59 之间，常在夜深时发现新故事。',share:Math.round(nightShare*100),days:nightDays};
 return {title:'日常观影家',description:'你把喜欢的内容放进日常节奏里，认真记录每一次停留。',share:Math.round(nightShare*100),days:nightDays};
}
function portrait(){
 const persona=personaForYear();
 return `<article class="panel portrait story"><div>${eyebrow('Sparkles','我的年度观影人格')}<h2>${persona.title}</h2><p>${persona.description}</p>
 <div class="facts">${[[persona.share+'%','观看发生在 22:00—05:59'],[String(persona.days),'个夜间观影日'],['18','次重温《城市夜行计划》'],['47','天连续观看']].map(([n,t])=>`<div><b>${n}</b>${t}</div>`).join('')}</div></div>
 <div class="actions">${act('share',icon('share',17)+' 生成年度海报','outline')}${!mobile()||app()?rewardAction():''}</div></article>`;
}
function review(){
 const scenes=[hero,taste,hours,year,portrait];
 if(app())return `<div class="storyBook ch${chapter}"><div class="pages">${chapters.map((name,i)=>`<button data-chapter="${i}" aria-label="${name}" aria-current="${i===chapter?'step':'false'}"></button>`).join('')}</div>
 <div class="chIndex">0${chapter+1} / 05　${chapters[chapter]}</div>${scenes[chapter]()}
 <div class="paging">${chapter?act('prev',icon('back',16)+' 上一页','flat'):'<span>左右滑动翻页</span>'}${chapter===4?act('restart','再看一次 '+icon('RefreshCw',15),'flat'):act('next',chapters[chapter+1]+' '+icon('arrow',17),'flat')}</div></div>`;
 return hero()+`<div class="frame grid">${taste()}${hours()}${year()}${portrait()}</div>
 <footer>数据统计周期　2026.01.01 — 2026.12.20 <button data-do="rules">活动规则</button><button data-do="reset">重置演示</button></footer>`;
}

function home(){
 const f=films[0];
 if(!app())return `<div class="frame homePage"><section class="homeIntro"><div>${eyebrow('star','51 视频 · 年度特别企划')}<h1>你的 2026，<strong>值得回看</strong></h1><p>从年度热门作品开始，看看今年有哪些故事值得再看一次。</p><div class="actions">${act('openBoard','查看年度 TOP 10 '+icon('arrow',16))}</div></div>
 <article class="homePost"><div class="homePostCover" aria-label="年度精选作品：${f.name}"><img src="${photo(f)}" alt="${f.name}封面"><span>年度精选作品 · 2026</span><b>${f.name}</b></div><div class="homePostText"><small>第一部年度精选作品</small><h2>从这一部开始，看看年度热门作品</h2><p>想参与评选，可前往 App 选择作品并领取 7 天 VIP。</p><button data-do="openBoard">浏览年度 TOP 10 ${icon('arrow',16)}</button></div></article>
 </section></div>`;
 return `<div class="frame homePage"><section class="homeIntro"><div>${eyebrow('star','51 视频 · 年度特别企划')}<h1>你的 2026，<strong>值得回看</strong></h1><p>从这一年看过的内容里，找回那些让你停留的瞬间。</p><div class="actions">${act('generate','生成我的年度回顾 '+icon('arrow',16))}${act('poll','参加年度 TOP 10','outline')}</div></div>
 <article class="homePost"><button class="homePostCover" data-do="generate" aria-label="打开第一条年度回顾示例"><img src="${photo(f)}" alt="城市夜行计划封面"><span>年度回顾示例 · 2026</span><b>${f.name}</b></button><div class="homePostText"><small>第一条年度回顾</small><h2>从这一部开始，看看你的年度故事</h2><p>点击打开后，系统会整理观看记录并生成专属回顾。</p><button data-do="generate">查看年度回顾 ${icon('arrow',16)}</button></div></article>
 <div class="homeLinks"><button data-page="review">${icon('Sparkles',20)}我的年度回顾</button><button data-page="poll">${icon('Trophy',20)}年度 TOP 10</button><button data-page="vip">${icon('crown',20)}我的 VIP</button></div></section></div>`;
}
function play(){
 const f=films[activeWork]||films[0];
 const title=activeContent?.title||f.name,type=activeContent?.type||filmTag(f),cover=activeContent?`assets/${activeContent.img}.webp`:photo(f);
 return `<div class="frame sub playPage"><article class="playCard"><img class="playCover" src="${cover}" alt="${title}封面"><div class="playInfo"><div class="eyebrow">${type} · ${f.author}</div><h1>${title}</h1><p>${f.story}</p><div class="playMeta">年度热度 ${f.votes.toLocaleString()} · 你的观看记录 ${watchHistory[f.id]||0} 次</div><div class="actions">${act('backToOrigin','返回上一页','outline')}${act('poll','参加年度投票 '+icon('arrow',16))}</div></div></article><p class="hint">作品详情为演示页面，视频播放内容未接入。</p></div>`;
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
function filmRow(f,rank){
 const votes=total(f).toLocaleString('zh-CN')+' 票';
 const publicMeta=app()?`<small>${filmTag(f)}<span> · ${f.author}</span></small>`:`<span class="publicMeta"><span>${filmTag(f)}</span><span>${publicDates[f.id]} · 热度 ${publicHeats[f.id]} · 评论 ${publicComments[f.id]}</span></span>`;
 return `<article class="row" data-work="${f.id}">
  <div class="rank r${rank}">${String(rank).padStart(2,'0')}</div>
  <button class="cover" data-film="${f.id}" aria-label="${app()?'查看':'播放预览'}${f.name}"><img src="${photo(f)}" alt="">${icon('CirclePlay',19)}</button>
  <button class="title" data-film="${f.id}"><b>${f.name}</b>${publicMeta}<small class="mcount">${votes}</small></button>
  <div class="count">${votes}</div>${selectBtn(f)}
 </article>`;
}
function searchResults(){
 const q=searchQuery.trim().toLocaleLowerCase('zh-CN');
 if(!q)return '<div class="searchEmpty">输入名称，搜索当前榜单和榜外提名作品。</div>';
 const list=ordered();
 const rows=list.map((f,i)=>f.name.toLocaleLowerCase('zh-CN').includes(q)?filmRow(f,i+1):'').filter(Boolean);
 if(!rows.length)return '<div class="searchEmpty">没有找到匹配作品，请试试其他关键词。</div>';
 return `<div class="resultHead">找到 ${rows.length} 部作品</div><div class="filmList">${rows.join('')}</div>`;
}
function search(){
 return `<div class="frame sub searchPage">${app()?`<div class="searchHead"><div class="eyebrow">${icon('search',18)}搜索年度候选作品</div><h1>喜欢的作品，<strong>也可以在这里找到</strong></h1><p>按作品名称搜索，当前榜单外的候选作品也可加入选票。</p></div>`:`<button class="backLink" data-do="backToPoll">${icon('back',16)}返回年度 TOP 10</button>`}
 <div class="searchBox">${icon('search',20)}<input id="titleSearch" type="search" aria-label="搜索作品" value="${escapeHtml(searchQuery)}" placeholder="输入作品名称" autocomplete="off"><button data-do="clearSearch" aria-label="清除搜索">${icon('close',17)}</button></div>
 <div class="searchResults" aria-live="polite">${searchResults()}</div>
 ${app()?`<button class="backLink" data-do="backToPoll">${icon('back',16)}返回当前榜单</button>`:''}</div>`;
}
function total(f){return f.votes+Number(user.submitted&&user.picks.includes(f.id))}
function ordered(){return [...films].sort((a,b)=>total(b)-total(a)||a.id-b.id)}
function selectBtn(f){
 if(!app())return `<button class="choose" data-vote="${f.id}" aria-label="为《${f.name}》投票">投票</button>`;
 const chosen=user.picks.includes(f.id);
 return user.submitted?`<span class="done">${chosen?icon('Check',14)+' 已投':'—'}</span>`:`<button class="choose" data-pick="${f.id}" aria-pressed="${chosen}" aria-label="${chosen?'取消选择':'选择'}${f.name}">${icon(chosen?'Check':'Plus',15)}${chosen?'已选':'选TA'}</button>`;
}
function ballot(tiny){
 const n=user.picks.length;
 const submit=user.submitted?rewardAction():`<button class="btn primary" data-do="submit" ${n!==3?'disabled':''}>提交投票${tiny?'':'，领 7 天 VIP'}</button>`;
 return `<div class="ballot bar"><div><b>${user.submitted?'投票已完成':'已选 '+n+' / 3'}</b><button data-do="selection">${user.submitted?'查看选票':'查看已选'} ${icon('ChevronRight',13)}</button></div>${submit}</div>`;
}
function currentBoard(){
 const list=ordered().slice(0,20);
 return `${app()?'<div class="boardIntro"><b>当前榜单</b><span>显示票数排名前 20 名 · 选择 3 部投票</span></div>':''}
 <div class="filmList">${list.map((f,i)=>filmRow(f,i+1)).join('')}</div>
 <p class="hint">票数为演示数据。活动结束时，排名前 10 名的作品进入年度榜单。</p>`;
}
function publicBoard(){
 return `<div class="frame publicBoard">
  <section class="campaign"><h1>2026 年度 <em>TOP 10</em></h1>
   <p>在 App 为 3 部作品投票，领 <strong>7 天 VIP</strong></p>
  </section>
  <section class="currentBoard" aria-label="当前榜单">
   <div class="boardHead"><h2>当前榜单 <small>前 20 名</small></h2></div>${currentBoard()}
  </section>
 </div>`;
}
function myHistory(){
 const records=[...user.voteHistory].reverse();
 if(!records.length)return `<div class="historyEmpty">${icon('clock',28)}<h2>还没有投票记录</h2><p>选出 3 部喜欢的作品并提交，之后可以在这里查看。</p><button class="btn primary" data-do="currentTab">去当前榜单选作品 ${icon('arrow',16)}</button></div>`;
 return `<div class="historyList">${records.map((record,i)=>`<article class="historyCard"><div class="historyMeta"><b>${record.year} 年度 TOP 10</b><span>${record.at?new Date(record.at).toLocaleString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'演示投票记录'}</span></div><div class="historyWorks">${record.picks.map(id=>{const f=films[id];return `<button data-film="${id}"><img src="${photo(f)}" alt=""><span>${f.name}</span></button>`}).join('')}</div><strong class="historyStatus">${i===0?'已提交':'已完成'}</strong></article>`).join('')}</div>`;
}
function poll(){
 if(!app())return publicBoard();
 return `<div class="frame sub"><section class="subhead"><div>${eyebrow('Trophy','2026 年度评选')}<h1>选出你的 <em>TOP 10</em></h1>
 <p>${user.submitted?'你的 3 票已计入榜单，感谢参与。':'从当前前 20 名中选择 3 部，投票领取 7 天 VIP。'} <button data-do="rules">活动规则</button></p></div></section>
 <div class="pollTabs" role="tablist" aria-label="榜单内容"><button role="tab" data-poll-tab="current" aria-selected="${pollTab==='current'}">当前榜单</button><button role="tab" data-poll-tab="history" aria-selected="${pollTab==='history'}">我的历史</button><button class="searchShortcut" data-do="search">${icon('search',17)}喜欢的作品不在榜上？搜索看看</button></div>
 ${pollTab==='current'?`<section class="currentBoard">${currentBoard()}</section>`:`<section class="myHistory">${myHistory()}</section>`}</div>`;
}
const benefits=[['screen','高清画质','切换到 1080P'],['BadgeCheck','免广告观看','跳过片头广告'],['Download','离线缓存','通勤也能看'],['Headphones','后台播放','锁屏继续听']];
function expiry(){return new Date(user.claimed+(7+(user.extraDays||0))*864e5).toLocaleString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false})}
function vip(){
 const unlocked=active();
 return `<div class="frame sub vip"><section class="pass"><div class="passInfo">${eyebrow('crown','51 视频 · 年度限定')}
 <h1>${unlocked?'7 天 VIP 已到账':user.claimed?'VIP 体验已结束':user.submitted?'7 天 VIP 待领取':'7 天 VIP 体验卡'}</h1>
 <p>${user.claimed?(unlocked?'有效期至 ':'已于 ')+expiry()+(unlocked?' · 到期不续费':' 到期'):user.submitted?'你已完成年度投票，领取后立即生效。':'已选 '+user.picks.length+' / 3 部作品，提交选票即可领取。'}</p>
 ${unlocked?act(app()?'demo':'openApp',(app()?'体验会员功能':'在 App 体验更多权益')+icon('arrow',17),'gold'):user.claimed?act('review','重温我的年度回顾','gold'):rewardAction()}</div>
 <div class="goldMark">${icon('crown',62)}<b>VIP</b></div></section>
 <h2>会员权益</h2><div class="benefits">${benefits.map(([ic,title,text],i)=>`<button data-benefit="${i}">${icon(ic,25)}<b>${title}</b><small>${text}</small><em>${i>=2?'App 专享':'全端可用'}</em></button>`).join('')}</div>
 <div class="recHead"><h2>${user.submitted?'你支持的作品':'会员精选'}</h2>${unlocked&&app()?act('demo','播放设置 '+icon('ChevronRight',15),'flat'):''}</div>
 <div class="recommend">${(user.submitted?user.picks:[0,1,5]).map(id=>`<button data-film="${id}"><img src="${photo(films[id])}" alt=""><b>${films[id].name}</b><small>${filmTag(films[id])}</small></button>`).join('')}</div>
 <footer>会员状态和播放设置仅用于演示 <button data-do="reset">重置演示</button></footer></div>`;
}
function draw(keep=false){
 const top=keep?$('#content').scrollTop:0;
 header();
 $('#content').innerHTML=({home,review,poll,search,vip,play})[page]();
 const canVote=(page==='poll'&&pollTab==='current')||page==='search';
 $('#dock').innerHTML=app()?(canVote?ballot(true):'')+nav(true):'';
 $('#content').scrollTop=top;
 document.title=pages[page]+' · 51视频 2026';
}
function go(target){
 target=route(target);
 close();
 if(page===target&&target==='review')chapter=0;
 page=target;
 if(location.hash!=='#'+target)location.hash=target;
 draw();
 if(target==='search')$('#titleSearch')?.focus();
 promptForAccount();
}
function startGeneration(){
 close();clearTimeout(generationTimer);
 const loading=$('#generation');loading.hidden=false;loading.setAttribute('aria-busy','true');
 generationTimer=setTimeout(()=>{loading.hidden=true;loading.removeAttribute('aria-busy');go('review')},1050);
}
function openFilmPage(id){originPage=page;activeWork=Number(id);activeContent=null;go('play')}
function activityURL(view,target,film){
 const url=new URL(location.href);
 url.searchParams.set('view',view);
 url.searchParams.delete('work');
 if(film)url.searchParams.set('work',film.id);
 url.hash=target;
 return url;
}
function setMode(next){
 if(next===mode)return close();
 location.assign(activityURL(next,'poll'));
}
function toast(message){
 const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(notice);notice=setTimeout(()=>t.classList.remove('show'),2100);
}
function close(){
 if(modal==='account'&&!user.accountPromptSeen){user.account='demo';user.accountPromptSeen=true;save()}
 modal='';$('#shade').hidden=true;$('#dialog').innerHTML='';
 for(const s of ['#header','#content','#dock','#preview'])$(s).inert=false;
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});lastFocus=null;
}
function popup(kind,title,body,style=''){
 if(!modal)lastFocus=document.activeElement;
 modal=kind;
 for(const s of ['#header','#content','#dock','#preview'])$(s).inert=true;
 $('#shade').hidden=false;
 const el=$('#dialog');el.className=style;
 el.innerHTML=`<div class="dialogHead"><h2 id="dialogTitle">${title}</h2>${round('close','close','关闭')}</div>${body}`;
 el.scrollTop=0;el.focus({preventScroll:true});
}
function rules(){
 popup('rules','活动规则',`<div class="rules"><h3>① 回顾你的 2026</h3><p>观看记录统计自 2026 年 1 月 1 日至 12 月 20 日。分类占比按观看内容计算，展示观看最多的五个分类和「其他」。</p><h3>② 投票选出年度 TOP 10</h3><p>12 月 21 日至 31 日，从当前榜单前 20 名中选 3 部，每部得 1 票。提交后不可更改。按票数取前十，同票按入围顺序排列。</p><h3>③ 领取 7 天 VIP</h3><p>每个账号限领一次。投票提交后可领取 7 天会员，从领取时起 168 小时内有效。分享邀请每有一位真实新用户打开并通过资格校验，可再获 1 天 VIP。离线缓存和后台播放限 App 使用。</p><p>本页为交互演示，投票、登录、邀请校验和会员状态均使用本地模拟数据。</p></div>${act('close','知道了')}`);
}
function promptForAccount(){
 if(!app()||!['poll','search'].includes(page)||user.account!=='guest'||user.accountPromptSeen||modal)return;
 popup('account','先登录或注册，保存你的选票',`<div class="accountPrompt"><p>登录后，选票和会员奖励会绑定到你的账号。避免换设备或清除浏览器数据后丢失参与记录，也能继续查看 VIP 专属内容。</p><p class="hint">本演示将以默认体验账号继续，不会连接真实账号服务。</p>${act('accountContinue','确认')}</div>`);
}
function menu(){
 popup('menu','年度活动',`<div class="menu">${nav()}<div class="settings">切换演示端 ${switcher()}</div>${act('rules','活动规则','flat')}${act('reset','重置演示','flat')}</div>`);
}
function download(film){
 const target=activityURL('app','poll',film);
 // QR tiles link to the public App prototype, one per work plus the generic entry.
 const tile=film?.id??films.length;
 const qr=mobile()?'':`<div class="appQr" role="img" aria-label="扫码打开 App 投票演示" style="background-position:${tile%5*25}% ${Math.floor(tile/5)*25}%"></div>`;
 popup('download','打开 App 投票演示',`
  ${film?`<div class="downloadWork"><img src="${photo(film)}" alt=""><b>${film.name}</b></div>`:''}
  <p>在 App 为 3 部作品投票，即可领取 <strong>7 天 VIP</strong>。</p>
  ${qr}
  ${mobile()?'':'<p class="scanTip">手机扫码进入 App 投票演示</p>'}
  <a class="btn primary" href="${escapeHtml(target.href)}">${mobile()?icon('ArrowUpRight',18)+' 打开 App 投票演示':'在此打开 App 演示 '+icon('arrow',17)}</a>
  ${mobile()?'<p class="hint">本次演示将直接打开 App 投票页，无需安装。</p>':''}`,'downloadGuide');
}
function showFilm(id){
 previewId=id;const f=films[id];
 if(!app()){
  popup('film',f.name,`<video controls playsinline autoplay muted preload="metadata" aria-label="${f.name}作品预览" poster="${photo(f)}" src="assets/previews/${id}.mp4"></video>
   <p>${filmTag(f)} · ${f.author} · 作品预览</p>
   <button class="btn primary" data-vote="${id}">为这部作品投票</button>`,'watch');
  const video=$('#dialog video');
  video.addEventListener('error',()=>video.replaceWith(Object.assign(document.createElement('p'),{textContent:'暂时无法播放预览，请稍后重试。'})));
  return;
 }
 popup('film',f.name,`<img class="detail" src="${photo(f)}" alt=""><p>${filmTag(f)} · ${f.author}　${total(f).toLocaleString()} 票</p><p>${f.story}</p>
 <div class="actions">${user.submitted?'':selectBtn(f)}${act(page==='vip'&&active()?'demo':'poll',page==='vip'&&active()?'会员播放设置':'查看投票榜单')}</div>`);
}
function pick(id){
 if(!app())return download(films[id]);
 if(user.submitted)return;
 const i=user.picks.indexOf(id);
 if(i>=0)user.picks.splice(i,1);
 else if(user.picks.length>=3){toast('已选满 3 部，可先取消一部再换选');return}
 else user.picks.push(id);
 const from=modal;
 if(from)close();
 save();draw(true);
 if(from==='selection')selection();
 else if(from==='film'){go('poll');toast(i>=0?'已从选票移除':'已加入选票，可继续选择')}
 else if(user.picks.length===3)toast('已选满 3 部，可以提交投票了');
}
function selection(){
 popup('selection',user.submitted?'我的选票':'已选 '+user.picks.length+' / 3 部',`<div class="selection">${user.picks.map(id=>`<div><img src="${photo(films[id])}" alt=""><b>${films[id].name}</b>${selectBtn(films[id])}</div>`).join('')||'<p>还没有选择作品，点「选TA」加入选票。</p>'}</div>${!user.submitted&&user.picks.length===3?act('submit','提交投票，领 7 天 VIP'):act('close',user.submitted?'返回榜单':'继续选择')}`);
}
function submit(){
 if(!app()||user.submitted||user.picks.length!==3)return;
 user.submitted=true;user.submittedAt=Date.now();user.voteHistory.push({year:2026,at:user.submittedAt,picks:[...user.picks]});save();close();draw(true);
 popup('reward','投票成功',`<div class="reward">${icon('crown',54)}<h2>7 天 VIP</h2><p>3 票都已计入榜单。现在领取，立即生效。</p>${act('claim','立即领取 7 天 VIP','gold')}${act('close','稍后在「我的 VIP」领取','flat')}</div>`,'prize');
}
function claim(){
 if(!app())return;
 if(user.submitted&&!user.claimed){user.claimed=Date.now();user.adFree=true;save()}
 go('vip');
}
function settings(index=0){
 if(!active()){
 popup('access',benefits[index][1],`<p>${user.claimed?'本次体验已结束。':user.submitted?'领取 7 天 VIP 后即可体验。':'投票选出 3 部作品，领取 7 天 VIP 后即可体验。'}</p>${user.claimed?act('close','知道了'):rewardAction()}`);return;
 }
 if(index>1&&!app()){
 popup('app','App 专享权益',`<p>${index===2?'将喜欢的作品缓存到手机，没网时也能继续看。':'锁屏或切换应用时，继续收听节目。'}</p><p>进入 App 演示，已领取的会员和选票会一并保留。</p>${act('appDemo','打开 App 演示 '+icon('arrow'))}`);return;
 }
 const f=films[previewId];
 popup('settings','会员播放设置',`<div class="demoCover" style="background-image:url('${photo(f)}')"><b>${f.name}</b><small>${user.quality} · ${user.adFree?'已免广告':'常规播放'}</small></div>
 <div class="settingRow">画质<div class="switch">${['720P','1080P'].map(q=>`<button data-quality="${q}" aria-pressed="${user.quality===q}">${q}</button>`).join('')}</div></div>
 <div class="settingRow">跳过片头广告<button class="toggle" data-do="ads" role="switch" aria-label="跳过片头广告" aria-checked="${user.adFree}"></button></div>
 ${app()?`<div class="settingRow">后台播放<button class="toggle" role="switch" aria-label="后台播放" aria-checked="${!!user.background}" data-do="background"></button></div>
 <div class="settingRow">离线缓存${act('cache',user.queue.includes(f.id)?'已缓存 · 移除':'加入缓存','flat')}</div>`:act('appDemo','在 App 体验离线缓存和后台播放 '+icon('arrow',16),'outline')}
 <p class="hint">模拟播放设置，不会下载视频或消耗流量。</p>`);
}

async function share(){
 const favorite=films[user.favorite];
 const campaign=page!=='review';
 const message=campaign?'我正在参加 51 视频年度 Top 10 评选，选 3 部作品，领 7 天 VIP！':'我的 2026 观影人格是「夜间探索者」，最爱原创混剪。'+(favorite?'我的年度最爱是《'+favorite.name+'》。':'')+'你的年度关键词是什么？';
 const inviteURL=new URL(location.href);
 inviteURL.searchParams.delete('view');inviteURL.searchParams.delete('work');
 inviteURL.hash='poll';inviteURL.searchParams.set('invite','annual-demo-2026');
 popup('share',campaign?'分享年度评选':'我的年度海报',`<img alt="年度海报预览" id="poster"><div class="actions">${act('copyInvite',icon('copy',16)+' 复制邀请链接','outline')}${act('save',icon('Download',16)+' 保存海报')}</div><div class="inviteReward"><b>邀请奖励</b><p>每有一位真实新用户打开邀请链接并通过资格校验，你可获得 1 天 VIP。</p><small>演示环境只模拟奖励和去重，线上需服务端校验用户身份。</small><button data-do="mockReferral">模拟新用户打开 · 已模拟 ${user.referrals.length} 次</button></div><p class="hint">海报可保存或分享，领奖不要求转发。</p>`);
 const image=$('#poster');image.dataset.message=message;
 image.dataset.invite=inviteURL.toString();
 $('#dialog [data-do="save"]').disabled=true;
 const c=document.createElement('canvas');c.width=750;c.height=1080;
 const ctx=c.getContext('2d'),bg=new Image();bg.src=posterPhoto;
 await bg.decode();if(!image.isConnected)return;
 ctx.drawImage(bg,0,0,750,1080);
 const grad=ctx.createLinearGradient(0,0,0,1080);
 for(const [t,v] of [[0,.5],[.39,.34],[.59,0],[1,.78]])grad.addColorStop(t,'rgba(11,13,37,'+v+')');
 ctx.fillStyle=grad;ctx.fillRect(0,0,750,1080);ctx.textAlign='center';
 function line(s,y,size,color='#fff',weight=600){ctx.fillStyle=color;ctx.font=weight+' '+size+'px "Microsoft YaHei", "PingFang SC", sans-serif';ctx.fillText(s,375,y,670)}
 line('51 视频     /     2 0 2 6',95,30);
 line(campaign?'由你选出':'我的年度观影人格',235,35,'#f3e6ff',400);
 line(campaign?'年度 TOP 10':'夜间探索者',360,98);
 line(campaign?'选 3 部好作品，领 7 天 VIP':'最爱原创混剪，常在 22 点相见',448,34);
 line(campaign?'20 部入围作品，等你投票':'86 小时 42 分钟  ·  268 部作品',868,39);
 line(campaign?'12.21 — 12.31':favorite?'年度最爱 · 《'+favorite.name+'》':'来 51 视频，翻开你的观影回忆',954,29,'#dacdff',400);
 line('2026    ✦    年度评选',1030,22,'#c5cee4',400);
 image.src=c.toDataURL('image/png');$('#dialog [data-do="save"]').disabled=false;
}
async function copy(){
 const message=$('#poster').dataset.message;
 try{await navigator.clipboard.writeText(message);toast('分享文案已复制')}
 catch{popup('copy','长按或选中复制',`<textarea readonly rows="4">${message}</textarea>${act('close','完成')}`);$('#dialog textarea').select()}
}
async function copyInvite(){
 try{await navigator.clipboard.writeText($('#poster').dataset.invite);toast('邀请链接已复制')}
 catch{popup('inviteLink','邀请链接',`<textarea readonly rows="3">${escapeHtml($('#poster').dataset.invite)}</textarea>${act('close','完成')}`);$('#dialog textarea').select()}
}
function mockReferral(){
 const receiver='demo-new-user-001';
 if(user.referrals.includes(receiver)){toast('同一演示用户已领取过奖励');return}
 user.referrals.push(receiver);user.extraDays=(user.extraDays||0)+1;save();close();draw(true);share();toast('演示奖励已增加 1 天 VIP');
}
function turn(i){
 if(i<0||i>4)return;
 chapter=i;draw();
}
function reset(){
 popup('reset','重置本次演示？','<p>清除浏览器内保存的选票、会员记录和播放设置，重新体验完整流程。</p><div class="actions">'+act('close','取消','outline')+act('confirmReset','确认重置')+'</div>');
}
const actions={
 share,copy,copyInvite,close,rules,menu,reset,submit,claim,selection,mockReferral,download,
 generate:startGeneration,search:()=>go('search'),backToPoll:()=>{pollTab='current';go('poll')},currentTab:()=>{pollTab='current';draw(true)},
 accountContinue:()=>{user.account='demo';user.accountPromptSeen=true;save();close();toast('已使用演示账号继续')},
 clearSearch:()=>{searchQuery='';draw();$('#titleSearch')?.focus()},
 backToOrigin:()=>go(originPage),
 explore:()=>$('.taste').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}),
 poll:()=>go('poll'),openBoard:()=>go('poll'),vip:()=>go('vip'),review:()=>go('review'),
 next:()=>turn(chapter+1),prev:()=>turn(chapter-1),restart:()=>turn(0),
 back:()=>page==='review'?(chapter?turn(chapter-1):menu()):page==='play'?go(originPage):page==='search'?go('poll'):go('home'),
 openApp:()=>{setMode('app');toast('已进入 App 演示，VIP 已同步')},
 demo:()=>settings(),appDemo:()=>{setMode('app');settings()},
 ads:()=>{user.adFree=!user.adFree;save();settings()},
 background:()=>{user.background=!user.background;save();settings()},
 cache:()=>{const i=user.queue.indexOf(previewId);if(i<0)user.queue.push(previewId);else user.queue.splice(i,1);save();settings();toast(i<0?'已模拟缓存到本机':'已移除模拟缓存')},
 confirmReset:()=>{user=empty();save();chapter=genre=previewId=activeWork=0;pollTab='current';searchQuery='';activeContent=null;activeHour=22;go('home');toast('已重置演示')},
 save:()=>{const link=document.createElement('a');link.download='51视频-2026年度'+(page==='review'?'回顾':'评选')+'.png';link.href=$('#poster').src;link.click()}
};
document.addEventListener('click',e=>{
 if(e.target===$('#shade'))return close();
 const b=e.target.closest('button,[data-genre]');if(!b||b.disabled)return;
 const d=b.dataset;
 if(d.view)setMode(d.view);
 else if(d.page)go(d.page);
 else if(d.do)actions[d.do]();
 else if('chapter' in d)turn(+d.chapter);
 else if('genre' in d){genre=+d.genre;$('.taste').outerHTML=taste()}
 else if('hour' in d){activeHour=+d.hour;$('.hours').outerHTML=hours()}
 else if('pollTab' in d){pollTab=d.pollTab;draw(true)}
 else if('openFilm' in d)openFilmPage(d.openFilm);
 else if('openFavorite' in d){const item=favoritesByType[d.openFavorite];if(item){originPage=page;activeWork=item.id;activeContent=item;go('play')}}
 else if('film' in d)showFilm(+d.film);
 else if('vote' in d)download(films[+d.vote]);
 else if('pick' in d)pick(+d.pick);
 else if('benefit' in d){previewId=user.picks[0]??0;settings(+d.benefit)}
 else if('quality' in d){user.quality=d.quality;save();settings()}
});
document.addEventListener('input',e=>{
 if(e.target.id==='titleSearch'){
  searchQuery=e.target.value;
  $('.searchResults').innerHTML=searchResults();
 }
});
document.addEventListener('keydown',e=>{
 if(modal){if(e.key==='Escape')close();return}
 if(e.target.matches('[data-genre]')&&[' ','Enter'].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));return}
 if(app()&&page==='review'&&['ArrowLeft','ArrowRight'].includes(e.key))turn(chapter+(e.key==='ArrowLeft'?-1:1));
});
let start;
$('#content').addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
$('#content').addEventListener('touchend',e=>{
 if(!start||!app()||page!=='review'||modal)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;start=null;
 if(Math.abs(dx)>48&&Math.abs(dx)>1.45*Math.abs(dy))turn(chapter+(dx<0?1:-1));
},{passive:true});
function adapt(){close();if(!manual)mode=small.matches?'h5':'web';draw();resizePreview()}
small.addEventListener('change',adapt);
handheld.addEventListener('change',adapt);
window.addEventListener('resize',resizePreview);
$('#preview').addEventListener('change',e=>{previewWidth[mode]=+e.target.value;resizePreview()});
window.addEventListener('hashchange',()=>{
 const next=readRoute();
 if(page===next)return;
 close();page=next;draw();promptForAccount();
});
window.addEventListener('storage',e=>{if(e.key===storageKey){user=readData();if(app())close();draw(true)}});
function initializeActivity(){
 // Pass the intended work, never a vote. Only an explicit App selection changes the ballot.
 const work=params.get('work');
 const film=app()&&page==='poll'&&/^\d+$/.test(work)&&films[Number(work)];
 if(film&&!ordered().slice(0,20).includes(film)){
  page='search';searchQuery=film.name;
  history.replaceState(history.state,'','#search');
 }
 draw();
 if(film){
  const row=$(`.row[data-work="${film.id}"]`);
  row?.classList.add('fromWeb');
  row?.scrollIntoView({block:'center'});
 }
 promptForAccount();
}
initializeActivity();
