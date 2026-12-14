'use strict';
const paths={map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',clock:'M3 6v5h5M3.5 10A9 9 0 1 1 4 16M12 7v5l3.5 2.5',users:'M3 21v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M15 4a4 4 0 0 1 0 8m3 3q4 1 3 6M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0',bookmark:'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-4z',search:'M17.7 10.1a7.6 7.6 0 1 1-15.2 0 7.6 7.6 0 1 1 15.2 0M15.5 15.5L21 21',info:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M12 11v6M12 7v.3',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',target:'M20 12A8 8 0 1 1 4 12a8 8 0 1 1 16 0M12 1v5m0 12v5M1 12h5m12 0h5M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',plus:'M4 12h16M12 4v16',minus:'M4 12h16',x:'M5 5l14 14M19 5L5 19',prev:'M5 4v16M20 4L8 12l12 8Z',next:'M19 4v16M4 4l12 8-12 8Z',play:'M6 3l14 9-14 9Z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',pin:'M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',share:'M12 15V2M7 7l5-5 5 5M6 10H4v11h16V10h-2',star:'M12 1l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z',arrow:'M3 12h17M14 5l7 7-7 7',save:'M12 3v12M6 10l6 6 6-6M3 17v4h18v-4',dice:'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1M7 7v1m10-1v1M12 12v1M7 16v1m10-1v1',check:'M4 12l5 5L20 6'};
const glyphs=['M2 10q7-1 10-7 3 6 10 7zM6 11v8m4-8v8m4-8v8m4-8v8M3 19h18M1 21h22M8 5h8M4 14h16','M2 5q10 3 20 0M3 8h18M3 11h18M8 7L6 21M16 7l2 14M12 8v3M3 21h5m8 0h5','M2 20h20M4 20V8l1-3 1 3v12m12 0V8l1-3 1 3v12M7 20v-7h10v7m-8 0v-2a3 3 0 0 1 6 0v2M8 13C4 9 12 7 12 4c0 3 8 5 4 9M12 4V2','M2 9l10-6 10 6zM5 11v7m5-7v7m4-7v7m5-7v7M3 19h18M2 21h20M12 6v1','M2 19h20M5 16a7 7 0 0 1 14 0zM12 9V2m-2 1h4m-5 2h6M8 20v-8m8 8v-8M6 14h12M3 16h18','M1 19L10 4l9 15zM10 4l2 15M14 9l2-3 7 13h-4M1 21h22','M2 20v-3h3v-3h3v-3h2V6h4v5h2v3h3v3h3v3zM9 6h6M9 11h6m-7 3h8m-8 3h8M11 11l-1 9m3-9 1 9'];
function icon(k,fill=false){return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" stroke="currentColor" fill="${fill||['play','next','prev','pause'].includes(k)?'currentColor':'none'}" stroke-width="${typeof k==='number'?1.1:1.65}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]||glyphs[k]}"/></svg>`}

Object.assign(paths,{
 book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
 calendar:'M6 3v4m12-4v4M3 10h18M4 5h16q1 0 1 1v14q0 1-1 1H4q-1 0-1-1V6q0-1 1-1M8 14h.2m4 0h.2m4 0h.2M8 17h.2m4 0h.2',
 palace:'M3 20h18M5 20v-8m14 8v-8m-10 8v-6h6v6M2 11h20M4 7h16M3 7q5 0 9-5 4 5 9 5M5 7v4m14-4v4',
 institute:glyphs[3], external:'M14 4h6v6M20 4l-9 9M10 5H5q-1 0-1 1v13q0 1 1 1h13q1 0 1-1v-5'
})

const D=document, $=s=>D.querySelector(s), $$=s=>[...D.querySelectorAll(s)]
const view=$('#view'), sheet=$('#sheet'), body=$('#body'), kw=$('#kw'), quick=$('#quick')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const {regions,periods,events,people,orgs,locations,sources}=DB
const bucket={p:people,o:orgs,r:periods,e:events}, category={p:'人物',o:'组织',r:'地区与时期',e:'历史事件',y:'年份',c:'世纪',l:'地点'}
const atlasYears=Object.keys(GEO).map(Number).sort((a,b)=>a-b)
for(const [k,items]of Object.entries(bucket))items.forEach((q,i)=>Object.assign(q,{key:k+'/'+i,k}))
const chron=events.slice().sort((a,b)=>a.y-b.y)
const portraits=['李白','杜甫','王维','查理曼','孔子','秦始皇','苏轼','达芬奇']
const persons=people.slice().sort((a,b)=>(portraits.includes(a.t)?portraits.indexOf(a.t):90)-(portraits.includes(b.t)?portraits.indexOf(b.t):90)||a.y-b.y)
const person=n=>people.find(x=>x.t===n)
let route='',parts=[],timeKey='y/744',indexKey='index/p',lastY=744,depth=0,stopMap=null
const btn=(act,label,cls='',title='')=>`<button type="button" data-act="${esc(act)}" class="${cls}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''}>${label}</button>`
const a=(key,label,cls='',more='')=>`<a href="#${esc(key)}" class="${cls}" ${more}>${label}</a>`
const url=(href,label)=>`<a rel="noopener noreferrer" target="_blank" href="${esc(href)}">${esc(label)} ${icon('external')}</a>`
const ic=(act,sym,title,cls='')=>btn(act,icon(sym),'ico '+cls,title)
const small=s=>`<p class="muted">${s}</p>`
const heading=(s,r='',symbol='')=>`<div class="sectionTitle"><h2>${symbol?icon(symbol):''}${s}</h2>${r}</div>`
const tag=(s,c='')=>`<span class="tag ${c}">${s}</span>`
const article=(title,html,r='',sym='',cls='')=>`<section class="block ${cls}">${heading(title,r,sym)}${html}</section>`
const next=()=>icon('right'),arrow=s=>s+icon('arrow')
const empty=(title,explain='')=>`<div class="empty"><b>${title}</b>${explain?small(explain):''}</div>`
const mapjoin=(ar,fn)=>ar.map(fn).join('')
const span=(x,y)=>!y?fy(x)+'年至今':x===y?year(x):fy(x)+' — '+fy(y)+' 年'
const fy=y=>(y<0?'前':'')+Math.abs(y),year=y=>fy(y)+'年',full=y=>(y<0?'公元前':'公元')+Math.abs(y)+'年'
const centuries=y=>Math.sign(y)*Math.ceil(Math.abs(y)/100)
const century=n=>fy(n)+'世纪'
const bounds=n=>n>0?[n*100-99,n*100]:[n*100,n*100+99]
const seq=y=>y<0?y:y-1, yearAt=i=>i<0?i:i+1, shift=(y,n)=>yearAt(seq(y)+n)
const overlap=(q,l,h)=>q.y<=h&&(!q.end||q.end>=l)
const atYear=(y,r=0)=>periods.find(q=>q.r===r&&overlap(q,y,y))
const era=y=>({744:'唐 · 天宝三载',745:'唐 · 天宝四载',742:'唐 · 天宝元年',743:'唐 · 天宝二年',755:'唐 · 天宝十四载',768:'唐 · 大历三年',1776:'清 · 乾隆四十一年',1799:'清 · 嘉庆四年',1492:'明 · 弘治五年',[-221]:'秦 · 始皇二十六年',800:'唐 · 贞元十六年',1840:'清 · 道光二十年',1914:'民国三年'}[y]||atYear(y)?.t||'')
const inRange=y=>Number.isInteger(y)&&!!y&&y>=-999999&&y<=new Date().getFullYear()
const validC=n=>Number.isInteger(n)&&!!n&&n>=-10000&&n<=centuries(new Date().getFullYear())
const fullTime=k=>k==='bce'?'前1000—前1年':k[0]==='y'?full(+k.split('/')[1]):century(+k.split('/')[1])
const thumb=(i,cl='')=>`<span role="img" aria-label="AI 示意画" class="plate ${cl}" style="--px:${[.5,33.5,66.5,99.5][i%4]}%;--py:${[.5,33.5,66.5,99.5][Math.floor(i/4)]}%"></span>`
function avatar(p){
 const i=portraits.indexOf(p.t)
 if(i>=0)return thumb(i,'face')
 return typeIcon(fieldId(p.fields[0]),'badge '+(p.k==='p'?'round':''))
}
const meta=q=>q.k==='p'?q.role:q.k==='o'?q.c+' · '+q.role:q.k==='r'?regions[q.r]+' · '+q.c:stampOf(q)+' · '+q.c
const whoRow=(q,compact=false)=>a(q.key,avatar(q)+`<span class="whoText"><b>${q.t}</b><span>${q.fields[0]} · ${q.k==='o'?q.c:q.role}</span></span><small>${fieldDate(q)}</small>`+next(),'who'+(compact?' compact':''))
const entryRow=(q,subtext='')=>a(q.key,`<span class="stamp">${q.k==='r'?regions[q.r]:stampOf(q)}</span><span><b>${q.t}</b><small>${subtext||q.c+(q.k==='r'?' · '+span(q.y,q.end):'')}</small></span>`+next(),'entry')
function followed(qs){return '<div class="chips">'+mapjoin(qs,q=>a(q.key,q.t+next(),'chip'))+'</div>'}
const agg=(list,limit,fn)=>mapjoin(list.slice(0,limit),fn)+(list.length>limit?'<details class="more"><summary>查看更多（'+(list.length-limit)+'）'+icon('down')+'</summary>'+mapjoin(list.slice(limit),fn)+'</details>':'')
const namesIn=(q)=>q.who.map(person).filter(Boolean)
function sourcesHTML(keys){
 const links=[...new Map(keys.flatMap(k=>sources[k]||[]).filter(l=>/^https?:\/\//.test(l[1])).map(l=>[l[1],l])).values()]
 return links.length?article('参考资料与延伸阅读',mapjoin(links,([label,href])=>url(href,label)),'','book','refs'):''
}
const idKey='qwd2:'+location.pathname.replace(/index\.html$/,'')
let saved=[],storage=true
try{
 let v=JSON.parse(localStorage.getItem(idKey)||'null')
 if(!v){const prev=JSON.parse(localStorage.getItem('qwd1:'+location.pathname)||'[]')
 v=prev.flatMap(k=>/^[eryi]-?\d+$/.test(k)?[(k[0]==='i'?'p':k[0])+'/'+k.slice(1)]:/^s-?\d+,/.test(k)?['y/'+k.slice(1).split(',')[0]]:[])}
 saved=Array.isArray(v)?[...new Set(v.filter(k=>k==='bce'||typeof k==='string'&&/^[yperocl]\/-?\d+$/.test(k)))]:[]
}catch{storage=false}
function bookmark(key,withText=false){
 const on=saved.includes(key),txt=on?'已收藏':'收藏'
 return btn('mark:'+key,icon('bookmark',on)+(withText?txt:''),(withText?'plain':'ico')+' mark'+(on?' on':''),on?'取消收藏':'收藏')
}
function toggle(key){
 saved=saved.includes(key)?saved.filter(k=>k!==key):[key,...saved]
 try{localStorage.setItem(idKey,JSON.stringify(saved))}catch{storage=false}
 if(parts[0]==='saved')render()
 else for(let b of $$('[data-act="mark:'+key+'"]'))b.outerHTML=bookmark(key,b.classList.contains('plain'))
 toast(storage?(saved.includes(key)?'已加入收藏':'已取消收藏'):'仅在本次访问中保存')
}
function toast(s){let b=$('#toast');(sheet.open?sheet:D.body).append(b);b.hidden=false;b.textContent=s;clearTimeout(toast.id);toast.id=setTimeout(()=>b.hidden=true,2100)}
function modal(t,html){
 $('#stitle').textContent=t;body.innerHTML=html;if(!sheet.open)sheet.showModal();body.scrollTop=0
}
const backLink=(def,label)=>btn('back:'+def,icon('left')+(depth?'返回':label),'back')
const rightTools=(key,card=false)=>`<div class="tools">${bookmark(key,true)}${btn('share',icon('share')+'分享','plain')}${card?btn('poster',icon('save')+'存图','plain'):''}</div>`



const topics={
 p:{politics:['政治','palace','#d1ab6f'],military:['军事','shield','#da8a76'],art:['艺术','art','#d096b5'],science:['科技','science','#79b7df'],literature:['文学','book','#7fc7a5'],thought:['思想','thought','#b6a6e2'],faith:['宗教','star','#d4c77f']},
 o:{state:['国家','palace','#d1ab6f'],religion:['宗教组织','star','#d4c77f'],alliance:['军事集团','shield','#da8a76'],gov:['政府机构','institute','#92b2bd'],party:['政治团体','users','#b6a6e2'],academic:['学术组织','science','#79b7df'],trade:['商业组织','trade','#7fc7a5'],international:['国际组织','globe','#80cacb']}
}
Object.assign(paths,{shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM12 3v18',art:'M14 21a9.5 9.5 0 1 1 7-11c1 5-3 5-6 5-2 0-3 1-1 3q2 2 0 3M6 11h1m1-4h1m3-1h1m3 3h1',science:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8m-5 3h1',thought:'M9 18c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zM10 21h4m-2-3v-7l-2-2m2 2 2-2',trade:'M3 11v9h18v-9M2 10l3-6h14l3 6q-2 4-5 0-2 4-5 0-2 4-5 0-3 4-5 0M10 20v-5h4v5'})
const fields={...topics.p,...topics.o},fieldId=label=>Object.keys(fields).find(k=>fields[k][0]===label)
const matchesField=(q,id)=>!id||id===q.k||q.fields.includes(fields[id]?.[0])
const yearsOf=q=>q.dateLabel||(q.period||'')+span(q.y,q.end)
const stampOf=q=>(q.approx?'约':'')+year(q.y)
const typeIcon=(field,cls='')=>{
 const [label,symbol,color]=fields[field]
 return `<span class="typeIcon ${cls}" style="--accent:${color}" title="${label}">${icon(symbol)}</span>`
}
function fieldLinks(q){
 const [, ,k,v]=indexKey.split('/'),{tk,l,h}=scopeFor(k,v)
 const suffix=tk&&overlap(q,l,h)?'/'+tk:''
 return '<div class="fieldLinks">'+mapjoin(q.fields,label=>a('index/'+fieldId(label)+suffix,typeIcon(fieldId(label))+label,'fieldLink'))+'</div>'
}
function facets(kind,arr,current,scope='',mini=false){
 const opts=[[kind,['全部']],...Object.entries(topics[kind])]
 return `<div class="facets ${kind} ${mini?'mini':''}" aria-label="${kind==='p'?'人物':'组织'}分类">`+mapjoin(opts,([key,[name]])=>{
  const count=arr.filter(q=>matchesField(q,key)).length
  const title=(key===kind?'':typeIcon(key))+name+'<small>'+count+'</small>',cls=(current||kind)===key?'active':''
  if(!count&&mini)return ''
  if(!count&&!cls)return '<span class="disabled">'+title+'</span>'
  return mini?btn('facet:'+key,title,cls):a('index/'+key+scope,title,cls,cls?'aria-current="true"':'')
 })+'</div>'
}
const centuriesBCE=[
 ['青铜与远航','西周册命铸进青铜器，腓尼基港市使用字母。太平洋上的拉皮塔航海者把家园迁到汤加一带。'],
 ['王权的记录','周厉王出奔，中国有了连续纪年。新亚述以宴会碑记录都城，拉文塔和安第斯的查文正在兴起。'],
 ['东西两端的城邦','平王东迁洛邑，诸侯力量上升。希腊祭典联结城邦，尼罗河上游的库施诸王北进。'],
 ['霸主与帝国','齐晋先后主持盟会。尼尼微的泥版库留下两河典籍，亚述都城却在世纪末陷落。'],
 ['改革与流亡','梭伦为雅典公民解债，巴比伦迁走犹大精英。居鲁士建立大帝国，孔子生活在鲁国。'],
 ['城邦的联盟','雅典从组织同盟走向支配盟邦。晋国卿族分权，南亚出现新宗教社群，瓦哈卡谷地兴建山城。'],
 ['从学园到帝国','商鞅改变秦国户籍与爵制，柏拉图创办学园。亚历山大东征后，继业者重分领土。'],
 ['谁来治理大国','阿育王用石刻颁诏，秦以郡县治理六国故地。罗马与迦太基的争夺从西西里延伸到北非。'],
 ['道路与疆域','汉使张骞带回中亚见闻，安息控制两河。罗马摧毁迦太基，扩张所得的分配成为内政难题。'],
 ['共和国之后','凯撒遇刺，屋大维逐步确立元首制。西汉设置西域都护，世纪末王莽再度掌权。']
]
function millennium(s){
 return `<div class="millIntro">${heading('十个世纪',btn('switch:events','按地区查大事'+next(),'learn'),'clock')}<p>${s.ev.length} 条大事 · ${s.groups.length} 个地区 · 点世纪展开</p></div><div class="eraList">`+centuriesBCE.map(([t,body],i)=>{
  const n=i-10,count=s.ev.filter(e=>centuries(e.y)===n).length
  return a('c/'+n,`<time>前 <strong>${-n}</strong> 世纪</time><b>${t}</b><small>${count} 条</small>${next()}<p>${body}</p>`,'eraRow')
 }).join('')+'</div>'
}
function centuryDigest(s){
 const [t,body]=centuriesBCE[(s.c?s.n:centuries(s.n))+10]
 return `<div class="digest">${heading(t,a('bce','十个世纪'+next(),'learn'))}<p>${body}</p></div>`
}

// Display buckets only for the thousand-year world view. A click opens the matching records.
const areas=[
 ['东亚',[0,1,16],113,35,.85,-.37],
 ['欧洲',[3,7],16,42,-.42,-1],
 ['西亚',[2,8],46,33,.06,-1],
 ['南亚',[4],80,23,-.28,1],
 ['北非',[5,9,10],25,23,-.64,.4],
 ['西非',[14],8,9,-.6,.85],
 ['东南亚',[12],106,15,.47,.8],
 ['中美洲',[6],-95,17,-.2,-1],
 ['安第斯',[11],-77,-11,.35,1],
 ['草原',[15],85,50,0,-1],
 ['大洋洲',[13],-173,-17,.76,.6]
]
const regionMatch=(subset,r)=>subset===''||(subset[0]==='a'?areas[+subset.slice(1)][1].includes(r):r===Number(subset))
const fieldDate=q=>q.dateLabel?q.dateLabel:q.period&&q.period!=='约'?'<span>'+q.period+'</span>'+span(q.y,q.end).replaceAll(' ',''):yearsOf(q).replaceAll(' ','')
const areaOptions=s=>!s.mill?'':'<optgroup label="地图分区">'+mapjoin(areas,([t,rs],i)=>'<option value="a'+i+'">'+t+' · '+s.ev.filter(e=>rs.includes(e.r)).length+' 条</option>')+'</optgroup>'


const regionalLabel=i=>({3:'希腊世界',5:'埃及',6:'中美洲'}[i]||regions[i])

// A time window counts only the recorded span (life, reign or attestation) of an entry.
function scopeFor(k,v){
 const tk=k==='bce'?k:(k==='y'&&inRange(+v)||k==='c'&&validC(+v))?k+'/'+Number(v):''
 const [l,h]=!tk?[-Infinity,Infinity]:k==='bce'?[-1000,-1]:k==='c'?bounds(+v):[+v,+v]
 const hit=q=>overlap(q,l,h)
 return {tk,l,h,ps:persons.filter(hit),os:orgs.filter(hit)}
}
function scopeSpot(q,s){
 if(q.indirect)return null
 const site=q.spot
 if(site&&s.l<=site.to&&s.h>=site.from&&overlap(q,Math.max(s.l,site.from),Math.min(s.h,site.to)))return site
 const e=s.ev.find(e=>q.k==='p'?e.who.includes(q.t):q.events.includes(events.indexOf(e)))
 return e?{c:e.c,x:e.x,z:e.z,r:e.r,source:e.t}:null
}
function scopeNote(kind,sel){
 const states=sel.filter(q=>matchesField(q,'state')).length
 return kind==='p'?'收录 '+sel.length+' 人，按生卒、在位或见载时段筛选。':
  (states===sel.length&&states?'收录 '+states+' 个政权，含诸侯国和城邦。':states?'收录 '+sel.length+' 个组织，其中 '+states+' 个政权，含诸侯国和城邦。':'当前分类收录 '+sel.length+' 个组织。')
}
function rosterRow(q,site){
 return '<div class="rosterRow">'+whoRow(q,true)+(site?btn('entryPin:'+q.key,icon('pin'),'rowPin','定位'+q.t+' · '+site.c):'')+'</div>'
}


// Keep related entries together when all representative sites are known for this window.
function byArea(list,tk){
 if(!tk||!list.length)return []
 const [k,v]=tk.split('/'),{l,h}=scopeFor(k,v)
 const groups=new Map()
 for(const q of list){
  if(!q.spot||l<q.spot.from||h>q.spot.to)return []
  const r=q.spot.r
  if(!groups.has(r))groups.set(r,[])
  groups.get(r).push(q)
 }
 return groups.size>1?[...groups].sort(([a],[b])=>a-b):[]
}
const regionName=r=>({0:'周王室与诸侯',2:'两河流域与周边',5:'埃及',8:'黎凡特',9:'北非西部'}[r]||regionalLabel(r))
function groupedList(list,tk,renderGroup){
 const groups=byArea(list,tk)
 if(!groups.length)return renderGroup(list)
 return groups.map(([r,items])=>'<div class="areaHeader">'+regionName(r)+'<b>'+items.length+'</b></div>'+renderGroup(items)).join('')
}


// Only one historical reference is drawn at once. All visible dates refer to that reference.
const frameStore=new Map(),pendingFrames=new Map()
function atlasFrame(y,rows){
 frameStore.set(y,rows)
 if(frameStore.size>12)frameStore.delete(frameStore.keys().next().value)
}
function requestFrame(y){
 if(!y)return Promise.resolve([])
 if(frameStore.has(y))return Promise.resolve(frameStore.get(y))
 if(pendingFrames.has(y))return pendingFrames.get(y)
 const load=new Promise((resolve,reject)=>{
  const s=D.createElement('script')
  s.src='assets/frames/'+y+'.js?v=6.4'
  const done=()=>{s.remove();pendingFrames.delete(y);if(frameStore.has(y))resolve(frameStore.get(y));else reject(Error('地图分期加载失败'))}
  s.onload=s.onerror=done;D.head.append(s)
 })
 pendingFrames.set(y,load);return load
}
// The date on a reconstruction and its display interval are separate. Explicit handovers prevent obsolete labels around turning points.
const handovers=[[-1046,-1001,-1000],[-911,-901,-900],[-770,-751,-750],[-608,-601,-600],[-221,-219,-218],[-209,-207,-210],[25,29,30],[220,223,224],[581,586,587],[618,622,623],[907,910,911],[1368,1374,1375],[1644,1644,1645]]
function mapAt(y){
 if(y<atlasYears[0])return 0
 const adjusted=handovers.find(([l,h])=>y>=l&&y<=h)
 if(adjusted)return adjusted[2]
 let i=atlasYears.findIndex(t=>t>y)
 return i<0?atlasYears.at(-1):atlasYears[i-1]
}
const geoWindows=new Map()
for(let t=atlasYears[0];t<=new Date().getFullYear();t++)if(t){
 const y=mapAt(t)
 if(!geoWindows.has(y))geoWindows.set(y,[t,t])
 geoWindows.get(y)[1]=t
}
const dateContext=s=>s.mill?-221:s.c?Math.min(new Date().getFullYear(),centuries(lastY)===s.n?lastY:s.l+(s.n<0?50:49)):s.y
const atlasColors=['#e2ad54','#7dc1b3','#cb806d','#93aad9','#d49db7','#84b88b','#bd9ada','#d8ce78','#58b8cb','#e18f56','#accfeb']
const powerColor=n=>({'Tang Dynasty':'#e3ac59','Zhou Dynasty':'#e1ae54','Qin Dynasty':'#dc8a54','Han Dynasty':'#ed996b','Neo-Assyrian Empire':'#67cfc2','New Kingdom of Egypt':'#cb8564','Umayyad Caliphate':'#71bea5','Tibetan Empire':'#bf96d2','Türgesh':'#88add7','Byzantine Empire':'#c98491','Roman Empire':'#cb735b'}[GEO_NAMES[n]?.[0]]||atlasColors[(Math.imul(n+119,2654435761)>>>8)%atlasColors.length])
const geoSpecial={
 'Umayyad Caliphate':'倭马亚王朝','Kingdom of the Franks':'法兰克王国','Abbasid Caliphate':'阿拔斯王朝','Qin Dynasty':'秦朝','Egypt':'埃及第二十二王朝','Antigonid Macedonia':'马其顿王国'
}
function titleAt(n,y){
 const [name,zh]=GEO_NAMES[n]
 if(name==='Han Dynasty')return y<=8?'西汉':'东汉'
 if(name==='Han'&&y>=-206&&y<0)return '汉国'
 if(name==='Zhou Dynasty')return y<=-771?'西周':'东周'
 if(name==='Later Zhou'&&y>0)return '后周'
 if(name==='New Kingdom of Egypt'&&y>=-1069)return y>=-945?'埃及第二十二王朝':'埃及'
 if(name==='Tang Dynasty'&&y>=690&&y<705)return '武周'
 if(name==='Kingdom of Italy'&&y<775)return '伦巴第王国'
 if(name==='Yamato'&&y<700)return '大和政权'
 if(name==='Mongol Empire'&&y>=1271&&y<=1293)return '蒙古帝国及元朝'
 if(name==='Later Jin Dynasty'&&y>=1636)return '清朝'
 if(name==='Great Yuan'&&y>1200)return '元朝'
 if(name==='Kingdom of Israel'&&y<-930)return '古以色列地区'
 if(name==='Kingdom of Kush'&&y<-760)return '努比亚地区'
 return zh||name
}
const corePlaces={
 '唐朝':['长安',108.94,34.26],'武周':['神都洛阳',112.46,34.62],'西周':['镐京',108.75,34.21],'东周':['洛邑',112.5,34.7],'西汉':['长安',108.94,34.26],'东汉':['洛阳',112.46,34.62],'秦朝':['咸阳',108.8,34.36],'秦国':['关中',108,34.45],'隋朝':['大兴城',108.94,34.26],'西晋':['洛阳',112.46,34.62],'东晋':['建康',118.8,32.05],'北宋':['开封',114.35,34.8],'南宋':['临安',120.15,30.26],'元朝':['大都',116.4,39.9],'明朝':['北京',116.4,39.9],'清朝':['北京',116.4,39.9],'江户幕府':['江户',139.75,35.68],'吐蕃':['逻些',91.13,29.65],'南诏':['洱海',100.19,25.68],
 '新亚述帝国':['亚述城',43.26,35.46],'巴比伦尼亚':['巴比伦',44.42,32.54],'新巴比伦王国':['巴比伦',44.42,32.54],'以色列北国':['撒马利亚',35.19,32.27],'犹大王国':['耶路撒冷',35.22,31.78],'埃及第二十二王朝':['塔尼斯',31.88,30.97],'埃兰':['苏萨',48.26,32.19],'乌拉尔图王国':['图什帕',43.33,38.5],'雅典城邦':['雅典',23.73,37.98],'斯巴达':['斯巴达',22.43,37.08],'马其顿王国':['佩拉',22.52,40.76],'阿契美尼德帝国':['波斯波利斯',52.89,29.94],'塞琉古王朝':['安条克',36.16,36.2],'托勒密王朝':['亚历山大港',29.9,31.2],'孔雀王朝':['华氏城',85.14,25.61],'迦太基':['迦太基',10.32,36.85],'罗马共和国':['罗马',12.48,41.9],'罗马帝国':['罗马',12.48,41.9],'东罗马帝国':['君士坦丁堡',28.98,41.01],'拜占庭帝国':['君士坦丁堡',28.98,41.01],'萨珊波斯':['泰西封',44.58,33.09],'倭马亚王朝':['大马士革',36.3,33.51],'阿拔斯王朝':['巴格达',44.4,33.32],'法兰克王国':['巴黎',2.35,48.86],'南越国':['番禺',113.25,23.13],'吴国':['姑苏',120.62,31.32],'越国':['会稽',120.58,30.0],'赵国':['邯郸',114.5,36.6],'魏国':['大梁',114.34,34.8],'韩国':['新郑',113.74,34.39],
 '法国':['巴黎',2.35,48.86],'中国':['北京',116.4,39.9],'俄罗斯':['莫斯科',37.62,55.75],'美国':['华盛顿',-77.04,38.91],'印度':['新德里',77.21,28.61],'德国':['柏林',13.4,52.52],'英国':['伦敦',-.12,51.5],'奥斯曼帝国':['君士坦丁堡',28.98,41.01]
}
function coreOf(name,y,q){
 if(name==='倭马亚王朝'&&y>=745)return ['哈兰',39.03,36.86]
 if(name==='日本'&&y>=740&&y<745)return y===744?['难波京',135.52,34.68]:['恭仁京',135.82,34.76]
 if(name==='明朝'&&y<1421)return ['南京',118.79,32.05]
 if(name==='阿拔斯王朝'&&y<762||name==='清朝'&&y<1644||name==='奥斯曼帝国'&&y<1453||name==='美国'&&y<1800)return null
 if(name==='日本')return y>=710&&y<784?['平城京',135.8,34.68]:y>=794&&y<1868?['京都',135.77,35]:y>=1868?['东京',139.77,35.68]:null
 if(name==='新亚述帝国'&&y>=-879)return y>=-705?['尼尼微',43.15,36.36]:['尼姆鲁德',43.32,36.1]
 if(name==='法兰克王国'&&y>=794)return ['亚琛',6.08,50.78]
 if(name==='以色列北国'&&y<-880)return null
 if(name==='郑国'&&y>=-770)return ['新郑',113.74,34.39]
 if(name==='楚国'&&y>=-680)return null
 return corePlaces[name]||(q?.spot?[q.spot.c,q.spot.x,q.spot.z]:null)
}
function geoArea(a){
 if(!a)return '中心点'
 if(a<10000)return '约'+a.toLocaleString('zh-CN')+' km²'
 return '约'+(a/10000).toLocaleString('zh-CN',{maximumFractionDigits:a<1000000?1:0})+'万 km²'
}
const areaNum=a=>a>=10000?(a/10000).toFixed(a<1e6?1:0).replace(/\.0$/,'')+'万':String(a)
function geoZone(x,z){
 if(x<-30)return z<13?'中南美洲':'北美洲'
 if(x>105&&z<-6)return '大洋洲'
 if(z>36&&x<40||z>46&&x<60)return '欧洲'
 if(z<36&&x<34||z<12&&x<52)return '非洲'
 return x<62?'西亚':x<95&&z<36?'南亚':x<105?'中亚':z>23?'东亚':'东南亚'
}


function preparePowers(data,s,at,ref){
 const profiles=s.os.filter(o=>matchesField(o,'state')&&overlap(o,at,at))
 const matched=new Set(),rows=[]
 for(const [id,area,x,z,x0,z0,x1,z1,paths] of data){
  const name=titleAt(id,at),en=GEO_NAMES[id][0]
  if(!paths.length||!name)continue
  const profile=profiles.find(o=>o.t===name||o.t===geoSpecial[en]||o.mapName===name)
  if(profile)matched.add(profile)
  let path=new Path2D()
  for(const ar of paths){
   path.moveTo(ar[0]/100,-ar[1]/100)
   for(let i=2;i<ar.length;i+=2)path.lineTo(ar[i]/100,-ar[i+1]/100)
   path.closePath()
  }
  const place=coreOf(name,at,profile)
  rows.push(studyPower({id,area,name,en,profile,place,x,z,x0,z0,x1,z1,path,col:powerColor(id),ref,region:geoZone(x,z)},at))
 }
 // A catalogue profile without a contemporary shape can only be shown as a point.
 for(const q of profiles){
  if(matched.has(q)||q.requiresShape)continue
  const point=coreOf(q.t,at,q)
  if(!point)continue
  const [city,x,z]=point,id=GEO_NAMES.length+orgs.indexOf(q)
  rows.push(studyPower({id,name:q.t,profile:q,place:point,x,z,x0:x,x1:x,z0:z,z1:z,area:0,region:geoZone(x,z),col:powerColor(id)},at))
 }
 const center=new Map()
 for(const r of rows)if(r.profile){
  const pos=r.place||[r.name,r.x,r.z]
  center.set(r.profile.key,{c:pos[0],x:pos[1],z:pos[2]})
 }
 return {rows,center}
}
function viewStats(s,count){
 const tools=[['powers','palace','政体',count],['events','book','事件',s.ev.length],['people','users','人物',s.ps.length],['orgs','institute','组织',s.os.length]]
 return tools.map(([key,ic,txt,n])=>btn('switch:'+key,icon(ic)+'<span>'+txt+'</span><b>'+n+'</b>','value '+key,key==='powers'?'本图的政体、区域与中心点':'本站在'+fullTime(s.tk)+'收录的'+txt)).join('')
}
function powerList(rows,s,ref,at,popMode=false,profileOnly=false){
 if(!ref)return empty('当前年份无可用疆域资料',a('y/-3400','查看最早参考图 · 前3400年','link'))
 const visible=profileOnly?rows.filter(r=>r.profile):rows
 const shapes=visible.filter(r=>r.path),dots=visible.filter(r=>!r.path),max=Math.max(1,...shapes.map(r=>r.area))
 const populated=rows.filter(r=>r.pop).length,profiles=rows.filter(r=>r.profile).length
 const switcher=populated?'<div class="statSwitch">'+['面积','人口 '+populated].map((v,i)=>'<button data-act="measure:'+i+'" aria-pressed="'+(!!i===popMode)+'">'+v+'</button>').join('')+'</div>':''
 const item=r=>btn('power:'+r.id,`<i style="--p:${r.col}"></i><span><b>${esc(r.name)}${r.profile?'<span class="hasStory" title="有历史专条">'+icon('book')+'</span>':''}</b><small>${esc(r.place?.[0]||r.region)}</small></span><span class="extent">${popMode?(r.pop?popText(r.pop)+'<small>'+year(r.pop.year)+'</small>':'<small>未收录</small>'):r.area?areaNum(r.area):'中心点'}${!popMode&&r.area?'<u style="--p:'+r.col+';--w:'+Math.max(1,100*r.area/max)+'%"></u>':''}</span>${next()}`,'powerRow',r.name+' · '+(popMode?popCaption(r.pop)+' '+popText(r.pop):geoArea(r.area)))
 return `<div class="realmHeader"><div class="frameHead"><b>${year(at)} · 政体与区域</b><small>参考 ${year(ref)}</small>${btn('explain',icon('info')+'读图','learn')}</div>
 <div class="studyTotal"><div class="statSwitch"><button data-act="profileOnly:0" aria-pressed="${!profileOnly}">全部 ${rows.length}</button><button data-act="profileOnly:1" aria-pressed="${profileOnly}" ${!profiles?'disabled':''}>有专条 ${profiles}</button></div>${switcher}</div>
 ${popMode&&at<1960?'<div class="metricCaveat">按各条所注年份和口径展示，户籍与估算不宜直接比较。</div>':''}
 <div class="sortNote">${btn('sortP',icon('list')+'按地区','learn')}<span>地点 / 地区</span><span>${popMode?"人口 / 年份":"面积/km²"}</span></div></div><div id="powerList">${shapes.map(item).join('')}${dots.length?'<div class="areaHeader">仅标中心 · 边界缺载</div>'+dots.map(item).join(''):''}</div>`
}
const chartRef='https://github.com/ucmerced-giscenter/cliopatria/releases/tag/v1.2-dev'
const chartBy='https://doi.org/10.1038/s41597-025-04516-9'
function frameNotes(ref){
 const years=geoWindows.get(ref)
 const when=years?'<p>本图取自'+year(ref)+'的复原资料，用于'+span(...years)+'。同一张图可供连续年份参考，政权名称按所选年份校订。资料空白处保留地形。</p>':''
 modal('如何阅读历史疆域',when+`<p>色块代表资料中的政权或历史区域，菱形表示政体中心。列表中的书本图标表示有历史专条。桌面悬停在色块或政体标签上查看速览，手机点按查看详情。切换人口可在地图和列表中读取对应年份。图源收录范围仅代表底图记录的年代。放大后显示的海岸线、河湖和地形取自现代地理资料，古代水系可能不同。只有中心点的条目不补画国界。同一政权沿用同一颜色。色块可能相互重叠，面积按参考图中各部分的面积合计后取近似值，不能当作精确国土统计。</p><p>顶部政体数包括参考图中的区域和补充的中心点。人物与事件按所选时段在本站的收录统计。世纪视图选一个代表年份绘图，事件与人物仍按整个世纪查阅。</p><p>参考图覆盖前3400年至2024年。更晚的年份展示最后一期参考图。图形采用世界尺度简化，地理轮廓与标注均供历史学习参考。</p><div class="external">${url(chartRef,'UC Merced · Aligned Cliopatria v1.2')}${url(chartBy,'Bennett 等 · 数据与方法')}${url('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0 · 中文标注及简化说明见站点文档')}</div>`)
}
const trendData={}
function atlasTrend(payload){Object.assign(trendData,payload)}
function showTrend(r,reference,node){
 const paint=()=>{
  if(!node?.isConnected)return
  const data=trendData[r.id]||[]
  if(data.length<2)return
  const i=data.findIndex(([y])=>y===reference)
  const start=Math.max(0,Math.min(data.length-7,i-3)),rows=data.slice(start,start+7)
  const peak=Math.max(...rows.map(t=>t[1]))||1
  node.innerHTML=`<div class="minorTitle">历期图示面积 <small>点柱形换年</small></div><div class="trend">${rows.map(([y,n])=>a('y/'+y+'/realm/'+r.id,'<i style="height:'+Math.max(3,30*n/peak)+'px"></i><span>'+fy(y)+'</span>',y===reference?'now':'','aria-label="'+year(y)+' '+geoArea(n)+'" title="'+year(y)+' '+geoArea(n)+'"')).join('')}</div>`
 }
 if(trendData[r.id])return paint()
 const script=D.createElement('script')
 script.src='assets/trends/'+Math.floor(r.id/50)+'.js?v=6.4'
 script.onload=()=>{script.remove();paint()};script.onerror=()=>script.remove();D.head.append(script)
}



// A date on a map, a political period and a population observation are independent.
function studyPower(r,at){
 const q=r.profile
 r.at=at
 r.now=q?.events.map(i=>events[i]).filter(e=>e.y===at)||[]
 r.feat=q?.features?.find(f=>at>=f.l&&at<=f.h)
 r.pop=q?.census?.find(p=>at>=p.year&&at<=p.until)
 const wdi=DB.population.series[r.en]
 if(!r.pop&&wdi&&r.path){
  const [code,start,values]=wdi,yr=Math.min(2024,at),i=yr-start
  if(values[i]>0)r.pop={year:yr,n:values[i],kind:'年中估计人口',code,prev:values[i-1],note:'世界银行按统计经济体发布，统计范围与地图轮廓可能有差异。'+(at>yr?'本站序列截至2024年。':'')}
 }
 return r
}
const popText=p=>!p?'本期未收录':p.n>=1e8?+(p.n/1e8).toFixed(2)+'亿':p.n>=1e4?+(p.n/1e4).toFixed(p.n>=1e6?1:2)+'万':p.n.toLocaleString('zh-CN')
const popCaption=p=>p?year(p.year)+' · '+p.kind:'人口'
function knownLife(r){
 if(r.profile)return yearsOf(r.profile)
 const dates=GEO_NAMES[r.id]?.slice(2,4)
 return dates?.length===2?'图源收录 '+span(...dates):'起止年未收录'
}
const geoTag=r=>r.path?geoArea(r.area):'仅标中心'
function populationDiff(p){
 if(!p?.prev)return ''
 const n=(p.n/p.prev-1)*100
 return year(p.year)+'比'+year(p.year-1)+(n>=0?'增长':'减少')+Math.abs(n).toFixed(2)+'%'
}
function studyLinks(keys){
 return [...new Map(keys.flatMap(k=>sources[k]||[]).filter(z=>/^https?:\/\//.test(z[1])).map(z=>[z[1],z])).values()].map(([label,href])=>url(href,label)).join('')
}
function censusDetail(p){
 if(!p)return ''
 const source=p.code?url('https://data.worldbank.org/indicator/SP.POP.TOTL?locations='+p.code,'世界银行 · '+p.code+' · SP.POP.TOTL'):studyLinks(p.s)
 const stat=p.households?' · '+p.households.toLocaleString('zh-CN')+'户':p.bounds?' · 区间 '+p.bounds.map(n=>popText({n})).join('–'):''
 return `<details class="popNote"><summary>${p.households?'登记 '+p.households.toLocaleString('zh-CN')+' 户':p.bounds?'估算区间 '+p.bounds.map(n=>popText({n})).join('–'):populationDiff(p)||p.kind} <span>口径与出处</span></summary><p>${popCaption(p)}　${p.n.toLocaleString('zh-CN')} 人${stat}。${esc(p.note)}</p>${source}</details>`
}
function powerPreview(r){
 const p=r.pop,place=[r.region,r.place?.[0]].filter(Boolean).join(' · ')
 const line=r.now.length?r.now.slice(0,2).map(e=>e.t).join('、'):r.feat?.body||populationDiff(p)||r.profile?.why
 const tags=r.now.length?'当年　':''
 return `<div class="tipTitle"><b>${esc(r.name)}</b><small>${esc(place)}</small></div>
 <div class="tipYears">${esc(knownLife(r))}</div>
 <div class="tipMetrics"><div><small>${popCaption(p)}</small><strong>${popText(p)}${p?'人':''}</strong></div><div><small>${r.path?year(r.ref)+' · 图示面积':'定位方式'}</small><strong>${geoTag(r)}</strong></div></div>
 ${line?'<div class="tipLine">'+tags+esc(line.split('。')[0])+(tags?'':'。')+'</div>':''}
 <div class="tipFoot">${year(r.at)} · 点击查看详情 ${next()}</div>`
}
function countryRecord(q){
 if(!q.features&&!q.census)return ''
 return article('人口与历史分期',(q.census||[]).map(p=>'<div class="popEntry">'+popCaption(p)+'　'+popText(p)+'人'+censusDetail(p)+'</div>').join('')+(q.features||[]).map(f=>'<div class="chapterFact"><strong>'+esc(f.title)+'</strong><span>'+span(f.l,f.h)+'</span><p>'+esc(f.body)+'</p><div class="studyRef">'+studyLinks(f.s)+'</div></div>').join(''),'','book')
}
function activeLink(q,p,at){return !(q?.linksFrom?.[p.t]>at)}
function detailHeading(label,sub=''){
 return `<div class="recordTitle"><b>${label}</b><i></i>${sub?'<span>'+sub+'</span>':''}</div>`
}
function peopleCards(list){
 const rows=list.map((p,i)=>{
  const field=fieldId(p.fields[0])
  const role=p.role.split('·').at(-1)
  const intro=p.why||p.d
  return a(p.key,`${field?typeIcon(field):icon('users')}<b>${esc(p.t)}</b><span>${esc(role)}</span><time>${esc(yearsOf(p).replaceAll(' ',''))}</time>${next()}`,'recordPerson studyPerson','title="'+esc(intro)+'"')+(i===0?'<div class="leadPerson">'+esc(p.d.split('。')[0]||p.d)+'。</div>':'')
 })
 return rows.slice(0,6).join('')+(list.length>6?'<details class="morePeople"><summary>其余 '+(list.length-6)+' 人　'+esc(list.slice(6,10).map(p=>p.t).join('、'))+'</summary>'+rows.slice(6).join('')+'</details>':'')
}
function eventStrip(list,oneYear=false){
 return list.map(e=>a(e.key,'<time>'+(oneYear?icon('pin'):stampOf(e))+'</time><b>'+esc(e.t)+'</b><small>'+esc(e.c)+'</small>'+next(),'recordEvent relatedRow')).join('')
}
function recordMetric(sym,attr,value,caption,cls){
 return `<div class="datum ${cls}"><small>${icon(sym)}${attr}</small><strong>${value}</strong><span>${caption}</span></div>`
}
function powerFacts(r,s,ref,at,hot){
 const q=r.profile,p=r.pop,f=r.feat,details=q?listed(q):[],all=q?namesIn(q):[]
 const here=hot.filter(e=>!details.includes(e))
 const current=all.filter(p=>overlap(p,s.l,s.h)&&activeLink(q,p,s.h))
 const now=details.filter(e=>e.y>=s.l&&e.y<=s.h)
 const other=all.filter(p=>!current.includes(p)).slice(0,8)
 const nearby=details.filter(e=>!now.includes(e)).sort((a,b)=>Math.abs(a.y-at)-Math.abs(b.y-at)).slice(0,now.length?4:6).sort((a,b)=>a.y-b.y)
 const notes=r.path?year(ref)+'参考图 · 用于'+span(...geoWindows.get(ref))+'。图示面积为近似值，可能含重叠区域。':'缺少独立的疆域轮廓，仅标注代表地点。'
 const related=now.length?now:nearby
 const metric=recordMetric('globe',p?.code?'估计人口':p?p.kind:'人口',p?popText(p)+'人':'未收录',p?year(p.year):'本期','population')+
  recordMetric('layers',r.area?'图示面积':'图示方式',r.area?areaNum(r.area)+' km²':'中心点',r.area?year(ref)+'参考图':'无轮廓','area')+
  recordMetric('book','事件',now.length,s.c?'本期收录':'本年收录','story')+
  recordMetric('users','人物',current.length,'同期收录','personCount')
 const lead=f?f.body:q?.why
 const hero=`<div class="countryTop">
  <div class="insetBar">${icon('palace')}<span>${esc(r.region)} · ${year(at)}${q?' · '+esc(q.role):''}</span>${btn('focusPower',icon('target')+'聚焦','learn')}${ic('share:'+s.tk+'/realm/'+r.id,'share','分享政体')}${ic('dismiss','x','返回列表')}</div>
  <div class="powerTitle" style="--p:${r.col}"><h2>${esc(r.name)}${r.place?'<small>'+icon('pin')+esc(r.place[0])+'</small>':''}</h2><div>${esc(knownLife(r))}</div></div>
  ${q?a(q.key,icon('book')+'看档案'+next(),'readPower'):btn('explain',icon('info')+'图源说明','unfiled')}
 </div>`
 const summary=q?`<div class="recordIntro">${detailHeading(f?esc(f.title):'历史地位',f?span(f.l,f.h):esc(q.role))}<p>${esc(lead)}</p>${f?'<details class="recordRead"><summary>沿革与历史地位</summary><p>'+esc(q.d)+'</p><p>'+esc(q.why)+'</p></details>':''}</div>`:''
 const geographic=!q?`<div class="recordGeo">${detailHeading('地图记录','本期 '+hot.total+' 个区域')}<div>${esc(r.en)}<b>图示面积第 ${hot.rank} 位</b></div><p>起止年与专题介绍尚未收录，图源收录年限仅表示地图资料的时间范围。</p></div>`:''
 return `${hero}
 <div class="datumGrid">${metric}</div>${censusDetail(p)}
 ${related.length?detailHeading(now.length?(s.c?'时段内事件':'当年事件'):'前后事件',now.length?fullTime(s.tk)+' · '+now.length+' 件':'按时间接近程度选取')+eventStrip(related.slice(0,6),!!now.length&&!s.c)+(related.length>6?'<details class="morePeople"><summary>其余 '+(related.length-6)+' 件</summary>'+eventStrip(related.slice(6),!!now.length&&!s.c)+'</details>':''):''}
 ${current.length?detailHeading('同期人物',current.length+' 人 · 生平与事迹')+peopleCards(current):''}
 ${summary}${geographic}
 ${now.length&&nearby.length?detailHeading('前后脉络','相关事件')+eventStrip(nearby):''}
 ${here.length?detailHeading('同地事件','按轮廓内地点选取')+eventStrip(here.slice(0,5)):''}
 ${other.length?detailHeading('其他时期人物')+'<div class="ties">'+other.map(p=>a(p.key,p.t,'associate')).join('')+'</div>':''}
 ${r.path?'<div id="areaSeries"></div>':''}
 <div class="refDetail">${icon('layers')}<span>${notes}</span></div><div class="refLinks">${r.path?url(chartRef,'疆域来源'):'中心点示意'}${btn('explain','读图说明','learn')}</div>`
}


function near(y,kind='y'){
 const [l,h]=kind==='c'?bounds(y):[y,y],before=chron.filter(q=>q.y<l).slice(-2),after=chron.filter(q=>q.y>h).slice(0,2)
 const all=[...before,...after]
 return all.length?article('前后大事',mapjoin(all,q=>entryRow(q,q.c+(q.approx?'　·　约年':'　·　'+(q.y<l?'此前 ':'此后 ')+Math.abs(seq(q.y)-seq(q.y<l?l:h))+' 年'))),a('events','事件索引'+next(),'link'),'clock'):''
}
function artR(q){
 if(!q)return ''
 if(overlap(q,744,744))return thumb(q.r+8,'city')
 if(q.c==='罗马')return thumb(15,'city')
 return '<span class="city symbol">'+icon(q.r<7?q.r:'globe')+'</span>'
}
function verticalTimeline(items){
 return '<div class="tl">'+mapjoin(items,({y,text,key,approx})=>a(key||'y/'+y,`<time>${approx?'约':''}${year(y)}</time><span>${text}</span>`+next()))+'</div>'
}
function milestonesIn(l,h,ev){
 const rows=[]
 for(const p of [...persons,...orgs]) for(const [y,text] of p.milestones){
  if(y<l||y>h||ev.some(e=>e.y===y&&listed(p).includes(e)&&(e.t.includes(text)||text.includes(e.t))))continue
  rows.push({y,text,p})
 }
 if(!rows.length)return ''
 return article('人物与组织纪事',agg(rows.sort((a,b)=>a.y-b.y),5,({y,text,p})=>a(p.key,'<time class="stamp">'+year(y)+'</time><span><b>'+text+'</b><small>'+p.t+' · '+p.role+'</small></span>'+next(),'entry')),'','clock')
}
function jumpSheet(){
 const what=parts[0]==='index'?'按年代筛选':parts[0]==='map'?'切换地图年份':'跳转年代'
 modal(what,`<form id="jumpForm" class="jumpForm"><input id="age" maxlength="26" required placeholder="输入 744、前221 或 8世纪" aria-label="年份或世纪" enterkeyhint="go"><button class="primary">前往</button></form>
 <p id="hint" class="muted">可查公元前后的年份和世纪。公元前 1 年之后是公元 1 年。</p>
 <div class="chips">${a('bce',icon('globe')+'公元前 1000 年至前 1 年 · 十个世纪'+next(),'chip')}</div><h3>常用年份</h3><div class="chips">${[-221,220,618,744,960,1279,1492,1776,1840,1914].map(y=>a('y/'+y,year(y),'chip')).join('')}</div>
 <h3>按世纪查阅</h3><div class="centGrid">${Array.from({length:31},(_,i)=>shift(-10,i)).map(v=>a('c/'+v,century(v),'chip')).join('')}</div>`)
 $('#age').focus()
 $('#jumpForm').onsubmit=e=>{e.preventDefault();const key=parseTime($('#age').value);if(key)go(key);else $('#hint').textContent='请检查年代，例如“公元前3世纪”或“1997年”。不设公元0年。'}
}



Object.assign(paths,{
 expand:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',collapse:'M10 4v6H4m10-6v6h6M10 20v-6H4m10 6v-6h6',list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
 way:'M3 12h17m-5-6 6 6-6 6',loc:'M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0'
})
let activeAtlas=null
const stageOf=(t,n)=>{
 const mill=t==='bce',c=t==='c'||mill, {l,h,ps,os}=scopeFor(t,n),ev=chron.filter(q=>q.y>=l&&q.y<=h)
 const places=periods.filter(q=>overlap(q,l,h)).sort((a,b)=>a.y-b.y)
 const groups=regions.map((_,i)=>places.filter(q=>q.r===i)).filter(a=>a.length)
 const y=mill?-221:c?(centuries(lastY)===n?lastY:Math.min(new Date().getFullYear(),l+(n<0?50:49))):n
 return {mill,c,n,l,h,y,t,tk:mill?'bce':t+'/'+n,ev,places,groups,ps,os}
}
const mapClock=({mill,c,n,l,h,y,t,tk},political)=>{
 const sub=mill?'十个世纪 · 历史事件分布':c?span(l,h):[era(n),century(centuries(n))].filter(Boolean).join('　·　')
 const ref=mapAt(dateContext({mill,c,n,l,h,y}))
 const lab=(n<0?'公元前':c?'第':'公元')
 return `<div class="watch">
 <h1>${btn('jump',mill?'<span>公元前</span><strong>1000–1</strong><span>年</span>':'<span>'+lab+'</span><strong>'+Math.abs(n)+'</strong><span>'+(c?'世纪':'年')+'</span>'+icon('down'),'bigDate','跳转年份或世纪')}</h1>
 <div class="watchSub">${sub}</div>
 ${btn('explain',(ref?'参考 '+year(ref):'暂无参考图')+icon('info'),'yearRef')}</div>
 <div class="layerBar">${ic('expand','expand','展开地图')}</div>`
}
const dateVal=(v,c)=>c?century(v):year(v)
function rail({mill,n,t,c,y}){
 if(mill)return `<div class="rail millRail"><span>公元前</span><div class="scaleLine">${centuriesBCE.map(([t],i)=>a('c/'+(i-10),'<strong>'+(10-i)+'</strong><i></i>','','aria-label="前'+(10-i)+'世纪 · '+t+'" title="'+t+'"')).join('')}</div><span>世纪</span></div>`
 const unit=c?'世纪':'年', within=c?validC:inRange
 const to=i=>shift(n,i)
 const label=i=>i===0?'当前'+unit:(i<0?'上一':'下一')+unit
 const linked=(u,what,title,cls)=>within(u)?a(t+'/'+u,what,cls,'title="'+title+'" aria-label="'+title+'"'):'<span aria-hidden="true" class="'+cls+' off">'+what+'</span>'
 const on=new Set(chron.map(e=>c?centuries(e.y):e.y))
 const stops=[...on],before=stops.filter(q=>q<n).pop(),after=stops.find(q=>q>n)
 const tick=i=>{
  const v=to(i),event=on.has(v)
  return linked(v,'<span>'+fy(v)+'</span><i></i>',dateVal(v,c)+(event?' · 有大事':''),'beat '+(!i?'now ':'')+(event?'recorded':''))
 }
 return `<div class="rail${n<=-1000?' sparse':''}">
 <div class="unitSwitch">${a('y/'+y,'年份',!c?'chosen':'')+a('c/'+(c?n:centuries(n)),'世纪',c?'chosen':'')}</div>
 <div class="railSteps">${linked(before,icon('prev'),'上一个有事件的'+unit,'edge')+linked(to(-1),icon('left'),label(-1),'single')}</div>
 <div class="scaleLine">${Array.from({length:19},(_,j)=>tick(j-9)).join('')}</div>
 <div class="railSteps">${linked(to(1),icon('right'),label(1),'single')+linked(after,icon('next'),'下一个有事件的'+unit,'edge')}</div>
 </div>`
}
function chartRow(q,y,mode=''){
 const title=mode==='sameYear'?(q.approx?'约年':''):q.k==='e'?stampOf(q):regions[q.r]
 return `<div class="chartRow ${mode}" data-row="${q.key}">${btn('locate:'+q.key,icon('pin'),'pointAction','地图定位 · '+q.c)}
 ${a(q.key+(q.k==='r'&&y?'/'+y:''),'<time>'+title+'</time><b>'+q.t+'</b><small>'+q.c+'</small>'+next())}</div>`
}
function atlasRegions(s){
 const {groups,c,y}=s
 if(!groups.length)return ''
 const items=groups.map(rows=>{
  const q=rows[0]
  const main=c?mapjoin(rows,r=>a(r.key,r.t,'shortTitle')):a(q.key+'/'+y,q.t,'shortTitle')
  const names=[...new Set(rows.map(p=>p.c))].join('、')
  return `<div class="regionRow" data-row="${q.key}">${btn('locate:'+q.key,artR(q)+'<span>'+(y<0?regionalLabel(q.r):regions[q.r])+'</span>','lookHere','地图查看'+q.c)}
  <div>${main}</div>${btn('locate:'+q.key,'<span>'+names+'</span>'+icon('pin'),'pinJump','定位'+names)}</div>`
 })
 return `<section class="atlasRegions">${heading(c?'各地沿革':'此时的世界','<small>点地名定位</small>','globe')}${items.join('')}</section>`
}
function frontEvent(q,kind='本年大事'){
 const art=q.key==='e/39'
 return `<article class="frontEvent">
 ${art?a(q.key,'<span>AI 示意画</span>','scene','aria-label="李白与杜甫相遇"'):''}
 <div class="frontTitle"><span>${kind}</span>${btn('locate:'+q.key,icon('pin')+q.c,'atPin','地图查看'+q.c)}<div>${bookmark(q.key)+ic('share:'+q.key,'share','分享该事件')}</div></div>
 <h2>${a(q.key,art?'李白与杜甫，初逢洛阳':q.t)}</h2><p>${q.d} ${a(q.key,'详情与意义'+next(),'learn')}</p>
 </article>`
}
function overview(s){
 if(s.mill)return millennium(s)
 const {c,n,l,h,tk,y,ev,ps,os,groups}=s
 let first=ev[0],rows=ev.slice(1)
 const title=c?'世纪大事':'本年大事'
 const bce=l>=-1000&&h<0
 const no=bce&&!c?`<div class="gapYear">${heading(era(n),a('c/'+centuries(n),century(centuries(n))+next(),'learn'))}<p>${atYear(n)?.d||''}</p><p class="subtle">本年未收录单年大事，以下为相邻年代。</p></div>`+near(n,s.t):`<div class="nothing"><b>${dateVal(n,c)}暂无事件专条</b>${c?'':a('c/'+centuries(n),'看'+century(centuries(n))+next(),'learn')}${onlineButton(fullTime(tk))}</div>`
 const eventBlock=c?(ev.length?heading(title,btn('switch:events','全部 '+ev.length+next(),'learn'),'clock')+ev.slice(0,5).map(e=>chartRow(e)).join(''):no):first?frontEvent(first,first.approx?'约年 · 时期观察':'本年大事')+rows.map(e=>chartRow(e)).join(''):no
 const peeps=ps.length?`<section class="atlasPeople">${heading(c?'世纪人物':'同期人物',btn('switch:people','收录 '+ps.length+next(),'learn'),'users')}<div>${mapjoin(ps.slice(0,5),q=>a(q.key,avatar(q)+'<span>'+q.t+'</span>','tinyWho','title="'+q.t+'"'))}</div></section>`:''
 const entities=os.length?`<section class="atlasOrgs">${heading('组织与政权',btn('switch:orgs','收录 '+os.length+next(),'learn'),'institute')}<div>${mapjoin(os.slice(0,8),q=>a(q.key,q.t))}</div></section>`:''
 const notes=milestonesIn(l,h,ev)
 const other=near(n,s.t)
 const onboard=atlasRegions(s)
 const middle=ev.length?peeps+onboard+entities+notes+other:notes+onboard+peeps+entities+other
 return (bce&&c?centuryDigest(s):'')+eventBlock+(bce&&!c&&!ev.length?onboard+peeps+entities+notes:middle)+(bce&&!c?centuryDigest(s):'')
}
function atlasPart(s,mode,facet=''){
 if(mode==='start')return overview(s)
 const {ev,n,tk,c,l,h,ps,os}=s
 if(mode==='events'){
  const options=regions.map((r,i)=>ev.some(q=>q.r===i)?'<option value="'+i+'">'+(h<0?regionalLabel(i):r)+'</option>':'').join('')
  return heading(s.mill?'千年大事':c?'世纪大事':'本年大事',ev.length&&c?'<select id="regionFilter" aria-label="按地区筛选事件"><option value="">全部地区</option>'+areaOptions(s)+options+'</select>':a('events','事件索引'+next(),'learn'),'book')+(ev.length?'<div class="atlasNews">'+mapjoin(ev,e=>`<div data-r="${e.r}">${chartRow(e,null,c?"":"sameYear")}${a(e.key,e.d,'newsNote')}</div>`)+'</div>':empty('暂无事件专条')+onlineButton(fullTime(tk)))+(s.mill?'':milestonesIn(l,h,ev)+near(n,s.t))
 }
 const people=mode==='people',arr=people?ps:os,k=people?'p':'o'
 const sel=arr.filter(q=>matchesField(q,facet)),spots=sel.map(q=>scopeSpot(q,s)),onMap=spots.filter(Boolean).length
 const note='<div class="scopeNote">'+scopeNote(k,sel)+'<br>'+(onMap?'地图按代表地点聚合，已定位 '+onMap+' / '+sel.length+'。':'当前没有可定位的记录。')+'</div>'
 return heading(people?(c?'人物':'同期人物'):'组织与政权',a('index/'+(facet||k)+'/'+tk,'打开名录'+next(),'learn'),people?'users':'institute')+(arr.length?facets(k,arr,facet,'',true)+note+groupedList(sel,tk,rows=>rows.map(q=>rosterRow(q,scopeSpot(q,s))).join('')):empty('此时段暂无收录')+a('index/'+k,'浏览完整名录'+next(),'link'))
}
function atlasPanel(s){
 const labels=[['powers','政体',''],['events','事件',s.ev.length],['people','人物',s.ps.length],['orgs','组织',s.os.length],['start','沿革','']]
 return `<aside class="inspector" aria-label="年代资料">
 <div class="panelTabs">${labels.map(([k,t,v])=>btn('switch:'+k,t+(v!==''?'<small>'+v+'</small>':''),k==='powers'?'isOn':'')).join('')}</div>
 <div id="panelBody">
 <div id="inset" hidden></div><div id="chapter"><div class="loadingP">正在读取疆域资料…</div></div>
 <div class="atlasEnd">${bookmark(s.tk,true)+btn('share',icon('share')+'分享','plain')+(!s.c&&s.ev.length?btn('poster',icon('save')+'存图','plain'):'')+a('about','来源说明','link')}</div>
 </div></aside>`
}
function timeView(t,n,political=false){
 const s=stageOf(t,n)
 const quickArea=['世界','东亚','南亚','西亚','欧洲','非洲','美洲'].map((t,i)=>btn('region:'+i,t,!i?'on':'')).join('')
 return `<div class="atlasShell"><div class="atlasLeft">
 <div class="mapBox">
 <canvas id="map" tabindex="0" aria-label="交互式世界地图，方向键移动，加减键缩放，空格回到世界全图"></canvas>
 <div class="wash"></div><span class="mapWait">正在载入世界地图…</span><div id="pins"></div>
 ${mapClock(s,political)}
 <div class="mapKey" hidden></div><div class="hoverFacts" id="atlasHover" role="tooltip" hidden></div>
 <div class="miniBox"><canvas id="insetWorld" width="360" height="180" aria-label="世界缩略图，点击跳转或拖动视野" tabindex="0"></canvas>${ic('minify','collapse','收起小地图')}</div>
 <div class="dock" role="group" aria-label="地图图层">${[['powers','疆域'],['events','事件'],['people','人物']].map(([k,t])=>'<button class="layerChoice '+k+'" type="button" data-act="layer:'+k+'" aria-pressed="false"><i>'+icon('check')+'</i>'+t+'</button>').join('')}</div>
 <div class="mapControls">${ic('world','globe','世界全图')+ic('reset','target','定位所选条目')+ic('plus','plus','放大')+ic('minus','minus','缩小')}</div>
 <div class="placeSwitch">${quickArea}</div>
 <div class="geoMenu" hidden></div>
 </div>${rail(s)}</div>${atlasPanel(s)}</div>`
}
function mapView(y,political){return timeView('y',y,!!(political&&GEO[y]))}



const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\s·•、‘’“”《》,，.。]/g,'')
const cnDigits='零一二三四五六七八九'
function numeral(s){
 s=s.replaceAll('两','二').replaceAll('〇','零')
 if(/^\d+$/.test(s))return Number(s)
 if(!/^[一二三四五六七八九十百千零]+$/.test(s))return NaN
 if(!/[十百千]/.test(s))return Number([...s].map(k=>cnDigits.indexOf(k)).join(''))
 let val=0,next=0
 for(let k of s){if('十百千'.includes(k)){val+=(next||1)*({十:10,百:100,千:1000}[k]);next=0}else next=cnDigits.indexOf(k)}
 return val+next
}
const dateAliases={'天宝四载':745,'天宝四年':745,'天平十七年':745,'天宝三载':744,'天宝三年':744,'天宝元年':742,'乾隆四十一年':1776,'道光二十年':1840,'贞元十六年':800,'民国三年':1914,'天宝十四载':755}
function parseTime(s){
 let word=norm(s)
 if(/^(?:(?:公元)?前1000年?[~至到—–-](?:公元)?前?[01]年?|公元前一千年间|公元前千年)$/.test(word))return 'bce'
 if(Object.hasOwn(dateAliases,word))return 'y/'+dateAliases[word]
 const k=word.includes('世纪')?'c':'y'
 let a=word.replace(/−|–/g,'-').match(/^(?:公元|ad)?(前|-|bc|bce)?第?([0-9一二三四五六七八九十百千零两〇]+)(?:年|世纪)?(bc|bce)?$/)
 if(!a)return ''
 let n=numeral(a[2])*(a[1]||a[3]?-1:1)
 return (k==='c'?validC(n):inRange(n))?k+'/'+n:''
}
const locationAliases={'长安':'西安','洛阳':'洛邑 神都','开封':'汴梁 汴京','平城京':'奈良','平安京':'京都','大都':'北京','建康':'南京','应天府':'南京','临安':'杭州','江户':'东京','伊斯坦布尔':'君士坦丁堡','长安城':'西安'}
const similar={丝绸之路:'丝路',丝路:'丝绸之路',南北战争:'美国内战',拜占庭:'东罗马',苏东坡:'苏轼',汉高祖:'刘邦',安史之乱:'安禄山'}
const placeItems=locations.map(([y,end,t,x,z],i)=>({key:'l/'+i,k:'l',y,end,t,x,z,d:'地图地名',alias:locationAliases[t]||''}))
for(const row of [...periods,...events])if(!placeItems.some(q=>q.t===row.c))placeItems.push({key:'l/'+placeItems.length,k:'l',t:row.c,x:row.x,z:row.z,y:row.y,end:row.end||row.y,d:'地图地名',alias:locationAliases[row.c]||''})
bucket.l=placeItems
const allEntries=[...people,...orgs,...chron,...periods,...placeItems]
for(let q of allEntries){
 q.matchTitle=norm(q.t)
 q.aliasList=(q.alias||'').split(' ').filter(Boolean).map(norm)
 q.hay=norm([q.t,q.c,q.role,q.alias,q.d,q.why,regions[q.r],q.note,q.reading?.title,q.reading?.body?.join(" "),q.fields?.join(' '),...(q.who||[]),...(q.milestones||[]).map(t=>t[1])].join(' '))
}
function relevance(q,w){
 if(q.matchTitle===w)return 100
 if(q.aliasList.includes(w))return 95
 if(q.matchTitle.startsWith(w))return 90
 if(q.matchTitle.includes(w))return 83
 if(norm(q.c||'')===w)return 77
 if(q.aliasList.some(k=>k.includes(w)))return 68
 return q.hay.includes(w)?(q.k==='e'?40:30):0
}
const zeroDate=s=>/^(?:公元)?(?:前|-)?第?[0〇零]+(?:年|世纪)?$/.test(norm(s))
function lookup(s){
 if(zeroDate(s))return {tk:'',pure:'',results:[]}
 let pure=parseTime(s),tk=pure,text=s.trim()
 if(pure)text=''
 else {
  let m=text.normalize('NFKC').match(/(?:公元)?(?:前|-)?(?:\d{1,6}(?:世纪|年)?|[一二三四五六七八九十]+世纪)/)
  if(m&&!allEntries.some(q=>q.t===text)){
   tk=parseTime(m[0]);if(tk)text=text.normalize('NFKC').replace(m[0],'').trim()
  }
 }
 const [k,v]=tk.split('/'), [l,h]=k==='bce'?[-1000,-1]:k==='c'?bounds(+v):[+v,+v]
 const tokens=text.split(/[\s,，/、]+/).map(norm).filter(Boolean)
 const results=[]
 for(let q of allEntries){
  if(tk&&(q.k==='l'&&!text||!overlap({...q,end:q.k==='e'?q.y:q.end},l,h)))continue
  let rank=tokens.length?Math.min(...tokens.map(w=>Math.max(relevance(q,w),Object.hasOwn(similar,w)?relevance(q,similar[w])-12:0))):({e:95,p:80,o:65,r:50,l:40})[q.k]
  if(tokens.length>1)rank=Math.max(rank,relevance(q,norm(text)))
  if(rank>0&&(tokens.length||tk))results.push({q,rank})
 }
 results.sort((a,b)=>b.rank-a.rank)
 return {tk,pure,results:results.map(x=>x.q)}
}
const qKey=text=>'q/'+encodeURIComponent(text)
const termFor=s=>{try{return decodeURIComponent(s||'').slice(0,60)}catch{return ''}}
const onlineButton=s=>btn('online',icon('globe')+'查公开资料','outline','用维基百科查阅“'+s+'”')
function resultRow(q){
 return a(q.key,tag(category[q.k])+`<span><b>${q.t}</b><small>${q.k==='l'?'查看地点与相关条目':meta(q)+(q.k==='e'?'':' · '+yearsOf(q))}</small></span>`+next(),'result')
}
function timeResult(k){
 return k?a(k,icon('calendar')+'<b>查看'+fullTime(k)+'</b>'+next(),'result timeResult'):''
}
function suggest(){
 let s=kw.value.trim(),opts=lookup(s)
 if(parts[0]==='index'){
  const candidates=directoryItems.filter(q=>!s||relevance(q,norm(s))>0)
  $('#directoryRows').innerHTML=dirResults(candidates.filter(p=>p.k==='p'),candidates.filter(p=>p.k==='o'),s)
  if(!s){quick.hidden=true;return}
  quick.innerHTML=btn('onlyList',icon('users')+'在当前名录查看 '+candidates.length+' 项','allResults')+timeResult(opts.tk)+mapjoin(opts.results.slice(0,3),resultRow)+a(qKey(s),'全站搜索“'+esc(s)+'”','allResults')
  quick.hidden=false;return
 }
 if(zeroDate(s)){quick.innerHTML=empty('公元纪年没有 0 年或 0 世纪','公元前 1 年之后是公元 1 年。')+timeResult('y/-1')+timeResult('y/1');quick.hidden=false;return}
 if(!s)quick.innerHTML=`<div class="suggestions"><h3>查年代</h3><div class="chips">${a('bce','公元前千年','chip')}${[-221,744,1492,1840].map(y=>a('y/'+y,year(y),'chip')).join('')}${a('c/8','8世纪','chip')}</div><h3>查人物、事件或组织</h3><div class="chips">${['李白','安史之乱','罗马帝国','英国皇家学会','中国同盟会'].map(q=>a(qKey(q),q,'chip')).join('')}</div></div>`
 else quick.innerHTML=timeResult(opts.tk)+mapjoin((activeAtlas?.findPower(s)||[]).slice(0,2),r=>a(r.link,tag('地图')+'<span><b>'+esc(r.name)+'</b><small>'+esc(r.place?.[0]||r.region)+' · '+geoArea(r.area)+'</small></span>'+next(),'result'))+mapjoin(opts.results.slice(0,5),resultRow)+a(qKey(s),opts.results.length?'查看所有结果（'+opts.results.length+'）':'站内暂无专条，查看其他查阅方式','allResults')
 quick.hidden=false
}
function searchView(term,type){
 const {tk,results}=lookup(term),ks=['e','p','o','r','l'].filter(k=>results.some(q=>q.k===k))
 let list=ks.includes(type)?results.filter(q=>q.k===type):results
 const tabs=ks.length?'<div class="chips">'+['all',...ks].map(k=>a(qKey(term)+'/'+k,k==='all'?'全部':category[k],(k===(type||'all')?'active ':'')+'chip')).join('')+'</div>':''
 const no=empty('站内暂未找到相符条目','可试用简短的名称、古今地名或年份。搜索“755 安史之乱”可以限定时间。')
 return '<div class="reading">'+backLink(timeKey,'返回地图')+'<div class="pageHead"><h1>搜索“'+esc(term)+'”</h1></div>'+tabs+article('站内结果 <em>'+list.length+'</em>',timeResult(tk)+(list.length?agg(list,30,resultRow):no)) +onlinePanel(term)+'</div>'
}
function onlinePanel(term){
 return article('查阅更多资料',small('可按需从中文维基百科读取“'+esc(term)+'”的公开词条。仅在点击后发送查询词，网络与词条覆盖情况会影响结果。')+'<div class="chips">'+onlineButton(term)+'</div>','','globe')
}
let fetchToken=0
async function online(term){
 const id=++fetchToken
 const u='https://zh.wikipedia.org/w/index.php?search='+encodeURIComponent(term)
 const fallback=`<div class="external">${url(u,'在维基百科检索')}${url('https://baike.baidu.com/search/word?word='+encodeURIComponent(term),'在百度百科检索')}</div>`
 modal('公开资料 · '+term,small('正在查询中文维基百科…')+fallback)
 let controller=new AbortController(),timer=setTimeout(()=>controller.abort(),7000)
 try{
 const params=new URLSearchParams({action:'query',origin:'*',format:'json',formatversion:'2',generator:'search',gsrsearch:term,gsrlimit:'5',prop:'extracts|info',exintro:'1',explaintext:'1',exchars:'430',exlimit:'5',inprop:'url',converttitles:'1',variant:'zh-cn'})
 let res=await fetch('https://zh.wikipedia.org/w/api.php?'+params,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'})
 const pages=(await res.json()).query?.pages||[]
 if(!pages.length)throw Error('empty')
 if(id!==fetchToken||!sheet.open)return
 body.innerHTML=small('中文维基百科的在线摘要，未经本站审订。原文及编辑历史见各条目。')+mapjoin(pages.sort((a,b)=>a.index-b.index),p=>`<div class="excerpt"><h3>${esc(p.title)}</h3><p>${esc(p.extract||'')}</p>${url('https://zh.wikipedia.org/?curid='+Number(p.pageid),'阅读全文与出处')}</div>`)+url('https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans','CC BY-SA 4.0')
 }catch{if(id===fetchToken&&sheet.open)body.innerHTML=small('当前网络或资料库未返回摘要，可打开下列网站继续查找。')+fallback}
 finally{clearTimeout(timer)}
}
let directoryItems=[],directoryTime=''
function directory(type='p',k,v){
 const {tk:scope,ps,os}=scopeFor(k,v),valid=!!scope
 const kind=type==='o'||Object.hasOwn(topics.o,type)?'o':'p',chosen=Object.hasOwn(fields,type)?type:kind
 const suffix=scope?'/'+scope:'',all=kind==='p'?ps:os
 directoryTime=scope
 directoryItems=all.filter(q=>matchesField(q,chosen))
 const tabs=mapjoin([['p','人物',ps.length],['o','组织',os.length]],([id,t,total])=>a('index/'+id+suffix,t+'<small>'+total+'</small>',id===kind?'active':'',id===kind?'aria-current="true"':''))
 const name=kind==='p'?'人物':'组织'
 return `<div class="dir"><div class="pageHead"><h1>人物与组织</h1>
 <div class="dateActions">${valid?a('index/'+chosen,fullTime(scope)+icon('x'),'chip'):a('index/'+chosen+'/bce','前1000—前1年','chip')}${btn('limit',icon('calendar')+(valid?'更改':'选年代'),'outline')}</div></div>
 <div class="kindTabs">${tabs}${valid?a(scope+'/'+chosen,icon('map')+'地图','link'):''}</div>
 ${facets(kind,all,chosen,suffix)}
 <div class="legendLine"><span>${scopeNote(kind,directoryItems)} 图标按主类着色。</span>${btn('legend',icon('info')+'图例','link')}</div>
 <div id="directoryRows">${dirResults(kind==='p'?directoryItems:[],kind==='o'?directoryItems:[],'')}</div></div>`
}
function dirResults(ps,os,s){
 const list=[...ps,...os]
 if(!list.length)return empty('当前条件下暂无条目',s?a(qKey(s),arrow('在全站搜索'),'link'):a('index/'+(parts[1]||'p'),'清除时间筛选','link'))
 return '<section class="catalog">'+groupedList(list,directoryTime,rows=>'<div class="catalogGrid">'+mapjoin(rows,q=>whoRow(q).replace('</a>','<p>'+q.why+'</p></a>'))+'</div>')+'</section>'
}
function legend(){
 modal('分类图例',small('每个条目有一个主类。图标和底色按主类固定，人物为圆形，组织为方形。跨类条目保留主类图标，详情中列出全部分类。')+mapjoin(['p','o'],k=>heading(category[k])+'<div class="fieldLinks">'+mapjoin(Object.keys(topics[k]),id=>a('index/'+id+(parts[0]==='index'&&parts[2]?'/'+parts.slice(2).join('/') :''),typeIcon(id)+fields[id][0],'fieldLink'))+'</div>')+small('数字仅统计本站收录。年代筛选按生卒、在位、活动或见载时段取交集。世纪内的人物未必同时在世。国家类包含王室、诸侯国及城邦，部分政权彼此隶属。'))
}

function eventIndex(){
 return '<div class="reading">'+backLink(timeKey,'返回地图')+`<div class="pageHead"><h1>历史事件索引</h1></div><div class="chips">${[...new Set(chron.map(q=>centuries(q.y)))].map(c=>a('c/'+c,century(c),'chip')).join('')}</div>`+article('全部事件 <em>'+chron.length+'</em>',mapjoin(chron,q=>entryRow(q,meta(q).split(' · ')[1]+' · '+regions[q.r])))+'</div>'
}



function about(){
 return `<div class="reading">${backLink('y/744','首页')}<h1>关于全无敌世界史</h1>
 ${article('怎么查',`<p>输入年份、世纪或名字，例如“前221”“公元前3世纪”“755 安史之乱”“李白”“唐朝”“中国同盟会”。时间轴的小圆点表示该年或世纪有事件专条。点击地图左上角的年份跳转。拖动地图、滚轮或双指缩放。点地图标签查阅当地资料，点地名或定位图标聚焦地图。点时间轴上的前后跳转键可跳到有事件的年份或世纪。世纪地图中，带数字的标记汇总相邻事件，点开可查看具体地点。搜索框支持快捷键 /。</p><p>本站收录 ${events.length} 条事件、${periods.length} 段地区手记、${people.length} 位人物和 ${orgs.length} 个组织与政权。公元前1000年至前1年有17个地区的连续分期，公元1年至1914年有7个地区。约年用作定位，人物可能仅知在位期或活动期。地区分界按阅读需要划分，各地变化往往延续数十年。早期地图中的欧洲、非洲、美洲栏目分别侧重爱琴海、埃及和中美洲，其他年代可单独查阅已收录的事件与人物，或选择在线查询。资料整理于 2026 年 12 月 14 日。</p>`)}
 ${article('时间与解释','<p>公元前 1 年后是公元 1 年。8 世纪为 701—800 年，公元前 3 世纪为前 300—前 201 年。数字仅统计本站收录。人物按生卒年、在位期或见载时段与选定年代的交集计入，含首尾两年。国家类包括王室、诸侯国和城邦。地图切到人物或组织后，数字按代表地点或相关事件地点汇总，不能据此推断人物行踪或政权边界。同期世界列出时间上相邻或并存的条目，不表示彼此有因果关系。古代生卒与政权更替有时存在异说。人物肖像表现其代表形象，与所选年份年龄无关。</p><p>地区手记按代表地点分段，标题旁的范围是阅读分期。事件中标注的历史意义与人物地位是编者解读。相关材料和延伸阅读在各条目下方。</p>')}
 ${article('政体与人口','<p>桌面悬停在轮廓或标签上可预览，手机直接点按。点“有专条”只列出已整理历史档案的政体。切换“人口”同步更换标签和排序。政体详情的事件、人物只数与其有明确关联的站内记录，按地点选出的事件另列。</p><p>疆域参考年、政权年代和人口记录年各自标明。户籍、普查和学术估算的统计范围有别。古代数值只在注明的历史时期内作参照，未收录与零值含义不同。近现代资料采用'+url('https://data.worldbank.org/indicator/SP.POP.TOTL','世界银行年中人口估计')+'，按统计经济体逐一对应，序列截至2024年。</p>')}
 ${article('地图与图像','<p>底图使用现代海岸、水系和地形作为参照。放大后按需载入 Natural Earth 1:10m 地形晕渲和矢量水系，古代地貌可能不同。疆域层使用 UC Merced GIS 中心整理的 Aligned Cliopatria v1.2，覆盖前3400年至2024年的508个参考年份。各年可沿用同一参考图。政体数包括地图中的历史区域与补充的中心点，和名录里的组织专条分开统计。地图形状已简化，名称经过中文标注和时段校订。地图留白表示未绘制。地点为近似位置。画面、肖像与建筑为 AI 艺术想象，不能用于史料考据。</p><div class="external">'+url('https://www.metmuseum.org/toah/chronology/','大都会艺术博物馆 · 艺术史年表')+url('https://www.naturalearthdata.com/','Natural Earth · 公共领域数据')+url(chartRef,'Erin Mutch · UC Merced GIS Center · Aligned Cliopatria v1.2')+url(chartBy,'Bennett 等 · Cliopatria 及数据方法')+url('https://creativecommons.org/licenses/by/4.0/','疆域数据 · CC BY 4.0')+url('./LICENSES/OFL.txt','题字 Ma Shan Zheng · SIL OFL 1.1')+'</div>')}
 ${article('收藏与公开资料','<p>收藏只存在当前设备的浏览器内。本站默认使用随网页提供的静态资料。主动点“查公开资料”才会将该查询发送到中文维基百科。在线摘要和站内编写的条目分开展示，详细出处可循链接查阅。</p>')}</div>`
}
function listed(q){
 return q.k==='p'?chron.filter(e=>e.who.includes(q.t)):q.k==='o'?q.events.map(i=>events[i]).sort((a,b)=>a.y-b.y):q.k==='r'?chron.filter(e=>e.r===q.r&&overlap(q,e.y,e.y)):chron.filter(e=>[e.c,e.t,e.d].join('').includes(q.t))
}
function entity(q){
 const p=q.k==='p',l=listed(q),ctxt=chron.filter(e=>overlap(q,e.y,q.end||new Date().getFullYear())&&!l.includes(e)), org=p?orgs.filter(o=>o.who.includes(q.t)):[], related=p?[]:namesIn(q)
 const bio=[...q.milestones.filter(([y,text])=>!l.some(e=>e.y===y&&(e.t.includes(text)||text.includes(e.t)))).map(([y,text])=>({y,text})),...l.map(e=>({y:e.y,text:e.t,key:e.key,approx:e.approx}))]
 if(!q.period&&!bio.some(n=>n.y===q.y))bio.push({y:q.y,text:p?'出生':'收录阶段开始'})
 if(!q.period&&q.end&&!bio.some(n=>n.y===q.end))bio.push({y:q.end,text:p?'逝世':'收录阶段结束'})
 if(q.period?.startsWith('在位')){
  for(const [y,text] of [[q.y,'在位纪年开始'],[q.end,'在位纪年结束']])if(y&&!bio.some(e=>e.y===y))bio.push({y,text,approx:q.period.includes('约')})
 }
 if(!bio.length&&q.period?.includes('见'))bio.push({y:q.y,text:'见于相关记载',approx:q.period.includes('约')})
 bio.sort((a,b)=>a.y-b.y)
 const [,,k,v]=indexKey.split('/'),scope=scopeFor(k,v),s=scope.tk&&overlap(q,scope.l,scope.h)?stageOf(k,+v):null
 const currentSpot=s&&scopeSpot(q,s),spot=currentSpot||q.spot,tk=currentSpot?s.tk:spot?'c/'+centuries(spot.from):''
 const category=indexKey.split('/')[1],tab=matchesField(q,category)?category:q.k
 const locate=spot?a(tk+'/'+tab+'/'+q.key,icon('pin')+fullTime(tk)+' · '+(spot.source?'事件地点':'代表地点')+' '+spot.c,'outline spotLink'):''
 const page=`<section class="profile block"><div class="profileTop">${avatar(q)}<div><span class="typeLabel">${meta(q)}</span><h1>${q.t}</h1><span class="years">${yearsOf(q)}</span></div></div>${fieldLinks(q)}${locate}<p class="lead">${q.d}</p>${q.record?small(q.record):""}<div class="meaning"><h3>${p?'历史地位':'历史作用'}</h3><p>${q.why}</p></div></section>`
 const side=(org.length?article('相关组织与政权',mapjoin(org,n=>whoRow(n,true)),'','institute'):'')+(related.length?article('相关人物',mapjoin(related,n=>whoRow(n,true)),'','users'):'')+
 (ctxt.length?article('同期世界',small('同期发生，未必直接相关。')+mapjoin([...ctxt].sort((a,b)=>Number(!!b.parallel?.includes(q.t))-Number(!!a.parallel?.includes(q.t))).slice(0,4).sort((a,b)=>a.y-b.y),e=>entryRow(e)),'','globe'):'')+
 article('按时空地图','<div class="chips">'+[...new Set([q.y,...q.milestones.map(e=>e[0]),...l.map(e=>e.y),q.end].filter(Boolean))].sort((a,b)=>a-b).map(y=>a('y/'+y,year(y),'chip')).join('')+'</div>')
 return detailFrame(q,page+countryRecord(q)+article(p?'生平与相关事件':'沿革与相关事件',verticalTimeline(bio)||small('本条按时期收录，暂无单独系年的事件。'),'','clock')+sourcesHTML(q.s),side)
}
function detailFrame(q,main,side){
 let entity='po'.includes(q.k)
 return `<div class="crumb">${backLink(entity?indexKey:timeKey,entity?'人物与组织':'时空地图')}${rightTools(q.key,true)}</div><div class="columns"><div>${main}</div><aside>${side}</aside></div>`
}
function eventPage(q){
 const org=orgs.filter(o=>listed(o).includes(q)),ps=namesIn(q),peers=(q.parallel||[]).map(person).filter(Boolean)
 let context=q.span?.map(i=>events[i])||[],ix=chron.indexOf(q)
 if(context.length<2)context=chron.slice(Math.max(0,ix-2),ix+3)
 const bg=q.key==='e/39'?'<div class="detailPic"><small>AI 示意画</small></div>':''
 const main=`<section class="block story">${bg}<div class="typeLabel">${a('y/'+q.y,(q.approx?'约':'')+full(q.y)+next(),'link')} <span>${regions[q.r]}　·　${q.c}</span></div>
 <h1>${q.t}</h1><p class="lead">${q.d}</p>
 ${q.note?small(q.note):''}<div class="meaning"><h3>历史意义</h3><p>${q.why}</p></div>
 ${q.reading?'<div class="deepRead"><h3>'+q.reading.title+'</h3>'+mapjoin(q.reading.body,text=>'<p>'+text+'</p>')+'</div>':''}
 ${q.key==='e/39'?btn('trail',icon('map')+'查看李杜行迹','outline'):''}</section>`
 const topic=q.span?'前后脉络':'临近年代的事件'
 const rel=article(topic,'<div class="tl">'+mapjoin(context,e=>a(e.key,'<time>'+stampOf(e)+'</time><span>'+e.t+'</span>'+next(),q===e?'here':''))+'</div>','','clock')
 const sync=chron.filter(p=>p!==q&&q.y===p.y&&!context.includes(p))
 const aside=(sync.length?article(q.approx||sync.some(p=>p.approx)?'同一年代的线索':'同年其他事件',mapjoin(sync,e=>entryRow(e)),'','globe'):'')+(ps.length?article('相关人物',mapjoin(ps,p=>whoRow(p,true)),'','users'):'')+(org.length?article('相关组织与政权',mapjoin(org,o=>whoRow(o,true)),'','institute'):'')+
 (peers.length?article('同一时代的人',small('记载时段相交，未必参与这件事。')+mapjoin(peers,p=>whoRow(p,true)),'','globe'):'')+
 article('回到这段历史',a('y/'+q.y,icon('calendar')+(q.approx?'约':'')+full(q.y)+next(),'menuRow')+a('c/'+centuries(q.y),icon('clock')+century(centuries(q.y))+next(),'menuRow')+a('map/'+q.y+'/0/'+q.key,icon('map')+'查看'+q.c+next(),'menuRow'))
 return detailFrame(q,main+rel+sourcesHTML(q.s),aside)
}
function periodPage(q,y){
 const is=q.k==='r',when=is?(overlap(q,y,y)?y:q.y):q.y, ev=listed(q)
 const idx=is?periods.filter(r=>r.r===q.r):periods.filter(r=>r.c===q.t)
 idx.sort((a,b)=>a.y-b.y)
 const rel=is?idx.slice(Math.max(0,idx.indexOf(q)-1),idx.indexOf(q)+2):idx
 const [k,v]=timeKey.split('/'),scope=scopeFor(k,v)
 const limit=is&&scope.tk&&overlap(q,scope.l,scope.h),l=limit?Math.max(scope.l,q.y):q.y,h=limit?Math.min(scope.h,q.end):q.end
 const ons=orgs.filter(o=>o.c===regions[q.r]&&overlap(o,l,h))
 const local=is?persons.filter(p=>p.spot?.r===q.r&&p.spot.from<=h&&p.spot.to>=l&&overlap(p,Math.max(l,p.spot.from),Math.min(h,p.spot.to))):[]
 const label=limit?fullTime(scope.tk)+' · ':''
 return detailFrame(q,`<section class="block story">${is?'<div class="typeLabel">'+regions[q.r]+' · '+q.c+'</div>':''}<h1>${q.t}</h1>${is?small('地区阅读分期　'+span(q.y,q.end))+'<p class="lead">'+q.d+'</p>':small('地图参照地点　'+Math.abs(q.x)+'° '+(q.x>=0?'E':'W')+'　'+Math.abs(q.z)+'° '+(q.z>=0?'N':'S'))}${a('map/'+when+'/0/'+q.key,icon('map')+'地图定位','outline')}</section>`+(ev.length?article('相关事件',mapjoin(ev,e=>entryRow(e))):onlinePanel(q.t))+(is?sourcesHTML(q.s):''),article('地区与年代',a('y/'+when,full(when)+next(),'menuRow')+mapjoin(rel,q=>entryRow(q)))+(ons.length?article(label+'相关政权与组织',mapjoin(ons,o=>whoRow(o,true))):'')+(local.length?article(label+'相关人物',mapjoin(local,p=>whoRow(p,true))):''))
}
function showSaved(){
 const rows=saved.map(key=>{
 if(key==='bce')return [key,fullTime(key),'十个世纪']
 const [k,n]=key.split('/')
 if(k==='y'||k==='c')return [key,fullTime(key),k==='y'?era(+n):span(...bounds(+n))]
 const q=bucket[k]?.[+n];return q?[key,q.t,category[k]]:null
 }).filter(Boolean)
 return '<div class="reading">'+backLink(timeKey,'时空地图')+'<div class="pageHead"><h1>我的收藏</h1>'+small('仅保存在此浏览器')+'</div><section class="block">'+(rows.length?mapjoin(rows,([key,t,s])=>'<div class="saveRow">'+a(key,'<b>'+t+'</b><small>'+s+'</small>')+bookmark(key)+'</div>'):empty('还没有收藏','点年份或详情页的书签，就能从这里继续读。'))+'</section></div>'
}
function trail(){
 const stops=[['742','长安','李白奉诏入京，供奉翰林。','e/37'],['744','洛阳','初会地点取洛阳说，另有陈留一说。','e/39'],['744','梁宋','入秋，李白、杜甫和高适同游梁宋。','l/8'],['745','鲁郡','两位诗人在齐鲁再次相聚。','e/40']]
 modal('李杜行迹',small('起点长安为李白独行。地点按先后排列。')+verticalTimeline(stops.map(([y,t,s,key])=>({y,text:t+'　'+s,key})))+small('梁宋为区域名称，地图取近似位置。'))
}



// Project real geographic detail at the current scale. Tile indices run NW to SE.
const landTiles=new Map(),waterTiles=new Map()
function mapHydro(id,groups){
 const cell=waterTiles.get(id)
 if(!cell)return
 cell.data=groups.map(lines=>{
  const p=new Path2D()
  for(const a of lines){
   p.moveTo(a[0]/1000,a[1]/1000)
   for(let i=2;i<a.length;i+=2)p.lineTo(a[i]/1000,a[i+1]/1000)
  }
  return p
 })
}
function terrainTile(id,land,draw){
 const cache=land?landTiles:waterTiles
 const present=cache.get(id)
 if(present){
  if(present.error&&Date.now()-present.error>30000)cache.delete(id)
  else{
   cache.delete(id);cache.set(id,present)
   if(present.pending)present.draw=draw
   return present.data
  }
 }
 const node=land?new Image():document.createElement('script')
 const tile={pending:true,draw}
 cache.set(id,tile)
 node.onload=node.onerror=e=>{
  node.onload=node.onerror=null
  if(!land)node.remove()
  else if(e.type==='load'&&node.naturalWidth)tile.data=node
  if(!tile.data)tile.error=Date.now()
  tile.pending=false
  if(tile.data)tile.draw()
  tile.draw=null
  if(cache.size>48)for(const [k,t] of cache){
   if(cache.size<=40)break
   if(!t.pending)cache.delete(k)
  }
 }
 node.src=land?'assets/shade/'+id+'.webp':'assets/water/'+id+'.js'
 if(!land)document.head.append(node)
}
function physicalDetail(c,x0,y0,w,h,sc,sy,dpr,refresh,canLoad){
 const visible=[]
 if(sc<Math.max(16,w/84,h/63))return visible
 const u=10*sc,v=10*sy
 const left=Math.max(0,Math.floor(-x0/u)),right=Math.min(35,Math.floor((w-x0)/u))
 const top=Math.max(0,Math.floor(-y0/v)),bottom=Math.min(17,Math.floor((h-y0)/v))
 for(let r=top;r<=bottom;r++)for(let k=left;k<=right;k++){
  const id=r*36+k
  const x=x0+k*u,y=y0+r*v
  const img=typeof shadeCells!=='undefined'&&shadeCells.has(id)&&(canLoad||landTiles.has(id))&&terrainTile(id,true,refresh)
  const paths=typeof riverCells!=='undefined'&&riverCells.has(id)&&(canLoad||waterTiles.has(id))&&terrainTile(id,false,refresh)
  if(!img&&!paths)continue
  // Snap opposing edges to the same device pixel so fractional zoom never opens seams.
  const L=Math.round(x*dpr)/dpr,T=Math.round(y*dpr)/dpr
  const W=Math.round((x+u)*dpr)/dpr-L,H=Math.round((y+v)*dpr)/dpr-T
  if(img){
   c.save()
   c.globalCompositeOperation='overlay'
   c.globalAlpha=Math.min(.97,(sc-14)/14)
   c.drawImage(img,1,1,img.width-2,img.height-2,L,T,W,H)
   c.restore()
  }
  if(paths)visible.push({paths,x,y,L,T,W,H})
 }
 return visible
}
function drawWater(c,tiles,sc,sy){
 if(!tiles.length)return
 c.save();c.lineJoin=c.lineCap='round'
 for(const {paths:[coast,lakes,major,minor],x,y,L,T,W,H}of tiles){
  c.save()
  c.beginPath();c.rect(L,T,W,H);c.clip()
  c.translate(x,y);c.scale(sc,sy)
  const line=(p,col,size)=>{c.strokeStyle=col;c.lineWidth=size/sc;c.stroke(p)}
  c.fillStyle='#194353';c.fill(lakes,'evenodd')
  line(coast,'#143541ce',1.7)
  line(coast,'#b6d9d6dc',.74)
  line(lakes,'#97c1bf',.8)
  if(sc>=26)line(minor,'#1f5266a8',.85)
  line(major,'#134157b0',sc>50?1.95:1.3)
  line(major,'#a0d3dfd6',sc>50?.95:.65)
  c.restore()
 }
 c.restore()
}


let reliefCache,terrainCache
const shadeColors=['#edac55','#42c0a6','#ee8467','#92acec','#b5d879','#e09966','#e5db7c']
const projections=[[0,7,345],[112,34,76],[81,19,83],[46,32,72],[14,48,78],[18,4,98],[-92,12,125]]
const oceanNames=[['太  平  洋',-143,-13],['大 西 洋',-21,-15],['印 度 洋',78,-24],['太 平 洋',157,9],['北 大 西 洋',-37,34],['南 海',114,14],['地 中 海',17.7,34.4],['阿 拉 伯 海',63,12],['孟 加 拉 湾',89,11],['红 海',38,19],['北 冰 洋',62,77]]
const lands=[['北 美 洲',-109,49],['南 美 洲',-59,-13],['非 洲',15,3],['亚 洲',87,59],['欧 洲',27,58],['大 洋 洲',135,-25]]
const shortNames={'法兰克·墨洛温王朝':'法兰克王国','福斯塔特与尼罗河':'尼罗河流域','盛唐·玄宗朝':'盛唐','法兰克·加洛林王朝':'加洛林王朝'}
// Drag the dates themselves. The map and browser history change only on release.
function bindAtlasRuler(line,s){
 if(!line)return ()=>{}
 const ctl=new AbortController(),listen=(node,type,fn,opts={})=>node.addEventListener(type,fn,{...opts,signal:ctl.signal})
 const mill=s.mill,current=mill?0:seq(s.n),first=mill?0:seq(s.c?-10000:-999999)
 const today=new Date().getFullYear(),last=mill?9:seq(s.c?centuries(today):today)
 const anchors=[...line.children],eventsHere=new Set(chron.map(q=>s.c?centuries(q.y):q.y))
 let drag=null,wheelStop=0,suppress=0
 const limit=v=>Math.max(first,Math.min(last,v))
 line.setAttribute('aria-label',mill?'按住滑选世纪':'点选或左右拖动'+(s.c?'世纪':'年份')+'刻度')
 line.setAttribute('role','group')
 function begin(e,wheel=false){
  const rect=line.getBoundingClientRect()
  const count=anchors.filter(el=>el.getBoundingClientRect().width>0).length
  if(!count||!rect.width)return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,rect,count,width:rect.width/count,active:false,wheel,offset:0,slot:current}
 }
 function show(x){
  const d=drag
  if(!d.active){
   d.active=true
   line.classList.add('sliding')
   if(!mill){
    d.strip=document.createElement('div')
    d.strip.className='railMotion'
    d.strip.setAttribute('aria-hidden','true')
    line.append(d.strip)
   }
  }
  if(mill){
   d.slot=limit(Math.floor((x-d.rect.left)/d.width))
   anchors.forEach((el,i)=>el.classList.toggle('tracking',i===d.slot))
   return
  }
  const value=limit(current+(d.x-x)/d.width)
  const slot=Math.round(value)
  if(d.drawn!==slot){
   d.drawn=d.slot=slot
   const mid=Math.floor(d.count/2)+1
   let row=''
   for(let i=-mid;i<=mid;i++){
    const idx=slot+i,v=yearAt(idx),ok=idx>=first&&idx<=last
    row+='<span class="beat'+(i?'':' now')+(ok&&eventsHere.has(v)?' recorded':'')+'" style="display:flex">'+(ok?'<span>'+fy(v)+'</span><i></i>':'')+'</span>'
   }
   d.strip.style.width=(d.count+2)*d.width+'px'
   d.strip.innerHTML=row
  }
  d.strip.style.transform='translate3d('+((slot-value-1)*d.width)+'px,0,0)'
  line.style.setProperty('--rail-shift',((current-value)*d.width%6)+'px')
 }
 function finish(commit){
  if(!drag)return
  const d=drag;drag=null
  clearTimeout(wheelStop)
  if(!d.active)return
  d.strip?.remove()
  line.classList.remove('sliding')
  line.style.removeProperty('--rail-shift')
  if(mill)anchors.forEach(el=>el.classList.remove('tracking'))
  if(!d.wheel)suppress=performance.now()+400
  if(commit&&(mill||d.slot!==current))go(mill?'c/'+(d.slot-10):s.t+'/'+yearAt(d.slot))
 }
 listen(line,'dragstart',e=>e.preventDefault())
 listen(line,'click',e=>{
  if(e.detail!==0&&performance.now()<suppress){e.preventDefault();e.stopImmediatePropagation()}
 },{capture:true})
 listen(line,'pointerdown',e=>{
  if(e.button!==0||e.isPrimary===false||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  if(drag?.wheel)finish(false)
  if(drag)return
  suppress=0;begin(e)
 })
 listen(document,'pointermove',e=>{
  if(!drag||drag.wheel||drag.id!==e.pointerId)return
  if(!drag.active){
   const dx=Math.abs(e.clientX-drag.x),dy=Math.abs(e.clientY-drag.y)
   if(dy>6&&dy>dx){finish(false);return}
   if(dx<(e.pointerType==='mouse'?4:7))return
   if(line.hasPointerCapture?.(e.pointerId)===false&&e.isTrusted){
    try{line.setPointerCapture(e.pointerId)}catch{}
   }
  }
  if(e.cancelable)e.preventDefault()
  show(e.clientX)
 },{passive:false})
 listen(document,'pointerup',e=>{
  if(drag&&!drag.wheel&&e.pointerId===drag.id){
   if(drag.active)show(e.clientX)
   finish(true)
  }
 })
 listen(document,'pointercancel',e=>{if(drag&&!drag.wheel&&e.pointerId===drag.id)finish(false)})
 listen(line,'lostpointercapture',e=>{if(e.target===line&&drag?.id===e.pointerId)finish(false)})
 listen(window,'blur',()=>finish(false))
 listen(window,'resize',()=>finish(false))
 if(!mill)listen(line,'wheel',e=>{
  if(e.ctrlKey||e.metaKey||(!e.shiftKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX))||(drag&&!drag.wheel))return
  const dx=e.deltaX||(e.shiftKey?e.deltaY:0)
  if(!dx)return
  e.preventDefault()
  if(!drag)begin(e,true)
  if(!drag)return
  drag.offset+=dx*(e.deltaMode===1?16:e.deltaMode===2?drag.rect.width:1)
  show(drag.x-drag.offset)
  clearTimeout(wheelStop);wheelStop=setTimeout(()=>finish(true),145)
 },{passive:false})
 return ()=>{finish(false);ctl.abort()}
}

function mountMap(s,political,initial,restored,previous){
 const Y=s.y,MapC=$('#map'),ctx=MapC.getContext('2d'),colors=shadeColors,clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
 const pins=$('#pins'),panel=$('#panelBody'),detail=$('#inset'),box=$('.mapBox'),menu=$('.geoMenu')
 const located=new Map()
 for(const q of [...s.ps,...s.os]){
  const site=scopeSpot(q,s)
  if(site)located.set(q.key,{...q,...site})
 }
 const roster=()=>part==='people'||part==='orgs'
 const get=k=>{if(located.has(k))return located.get(k);let [b,i]=(k||'').split('/'),q=bucket[b]?.[+i];return q&&Number.isFinite(q.x)?q:null}
 let active=s.ev[0]||s.places[0]
 let facet=restored?.facet||'',subset='',clusters=new Map()
 let selection=restored?.sel??initial,part=restored?.part||'powers'
 const relief=reliefCache||(reliefCache=new Image())
 const terrain=terrainCache||(terrainCache=new Image())
 const waiting=$('.mapWait')
 let w=0,h=0,dpr=1,cx=0,cy=7,sc=1,sy=1,base=1,ratio=1,fr=0,dragged=false,zone=restored?.zone??previous?.zone??0
 let alive=true,expanded=!!(restored?.expanded??previous?.expanded),labels=restored?.labels??previous?.labels??true
 const X=x=>w/2+(x-cx)*sc,Z=y=>h/2+(cy-y)*sy
 const current=()=>get(selection)||(roster()?null:active)
 const name=q=>q.c||q.t
 const extra=placeItems.slice(0,locations.length).filter(q=>overlap(q,s.l,s.h))
 const rows=[...s.ev,...s.groups.map(x=>x[0]),...s.groups.flatMap(x=>x.slice(1)),...extra]

const at=dateContext(s),ref=mapAt(at),fleet=$('#fleet'),hint=$('.hoverFacts'),mini=$('#insetWorld'),miniCtx=mini.getContext('2d')
let lastPins="",detailKey="",detailTimer=0
const labelSlots=new Map()
let powers=[],power=null,hovered=null,failed=false,ready=false,sorted=false,popMode=restored?.popMode??previous?.popMode??false,profileOnly=restored?.profileOnly??false,listScroll=0
const layers={powers:true,events:part==='events',people:part==='people',...restored?.layers}
if(part==='people'&&!restored?.layers)layers.people=true
if(initial?.startsWith('e/'))layers.events=true
if(part==='orgs'&&!restored?.layers)layers.events=false
let collapsed=restored?.mini??(innerWidth<365||innerHeight<620)
function syncControls(){
 for(const b of $$('.dock button'))b.setAttribute('aria-pressed',String(layers[b.dataset.act.split(':')[1]]))
 mini.parentElement.classList.toggle('miniOff',collapsed)
 const b=mini.nextElementSibling
 b.title=collapsed?'展开小地图':'收起小地图';b.setAttribute('aria-label',b.title);b.innerHTML=icon(collapsed?'map':'collapse')
 fleet.innerHTML=viewStats(s,ready?powers.length:'…')
 for(const b of $$('#fleet button'))b.classList.toggle('statOn',b.dataset.act==='switch:'+part)
}
function powersHTML(){
 if(failed)return empty('疆域资料加载失败',btn('reloadFrame','重新加载','learn'))
 if(!ready)return '<div class="loadingP">正在读取疆域资料…</div>'
 const bySize=(a,b)=>popMode?(b.pop?.n||0)-(a.pop?.n||0):b.area-a.area
 const rows=[...powers].sort((a,b)=>(sorted?a.region.localeCompare(b.region,'zh'):0)||bySize(a,b))
 return powerList(rows,s,ref,at,popMode,profileOnly).replace('按地区',sorted?(popMode?'按人口':'按面积'):'按地区')
}
function loadPanel(){
 failed=false;syncControls()
 requestFrame(ref).then(data=>{
  if(!alive)return
  const {rows,center}=preparePowers(data,s,at,ref)
  powers=rows;ready=true
  if(!rows.some(r=>r.pop))popMode=false
  if(!rows.some(r=>r.profile))profileOnly=false
  for(const q of [...s.os,...s.ps]){
   const key=q.k==='o'?q.key:rows.find(r=>r.profile?.who?.includes(q.t)&&activeLink(r.profile,q,at))?.profile?.key
   const anchor=center.get(key)
   if(!located.has(q.key)&&anchor)located.set(q.key,{...q,...anchor})
  }
  syncControls()
  if(part==='powers')$('#chapter').innerHTML=powersHTML()
  if(roster())refreshRoster()
  if(restored?.power!=null){selectPower(restored.power,restored.x==null);if(restored.hidden)detail.hidden=true}
  if(restored?.sel&&located.has(restored.sel)&&detail.hidden&&!restored.hidden)rosterClick(restored.sel,restored.x==null)
  if(restored?.scroll)panel.scrollTop=restored.scroll
  draw()
 }).catch(e=>{
  if(!alive)return
  console.warn(e);failed=true
  if(part==='powers')$('#chapter').innerHTML=powersHTML()
 })
}
function refreshRoster(){
 const rows=part==='people'?s.ps:s.os,shown=rows.filter(q=>matchesField(q,facet))
 const chapter=$('#chapter')
 chapter.innerHTML=atlasPart(s,part,facet)
 const note=$('#chapter .scopeNote')
 if(note)note.innerHTML='收录 '+shown.length+(part==='people'?' 人':' 个组织')+'　·　'+icon('pin')+' 已定位 '+shown.filter(q=>located.has(q.key)).length+'　·　代表地点'
 for(const link of $$('#chapter .rosterRow>a')){
  const q=located.get(link.hash.slice(1))
  if(q&&!link.nextElementSibling)link.insertAdjacentHTML('afterend',btn('entryPin:'+q.key,icon('pin'),'rowPin','定位'+q.t+' · '+q.c))
 }
}
function hitRealm(x,y){
 if(!layers.powers)return null
 const xx=cx+(x-w/2)/sc,zz=-(cy+(h/2-y)/sy)
 ctx.save();ctx.resetTransform()
 let r=null
 for(let j=powers.length-1;j>=0;j--){
  const a=powers[j]
  if(a.path&&ctx.isPointInPath(a.path,xx,zz,'evenodd')){r=a;break}
 }
 ctx.restore();return r
}
function focusOn(r,instant=false){
 dragged=false;highlightZone(-1)
 const span=Math.max(16,r.x1-r.x0),height=Math.max(13,r.z1-r.z0)
 fly(r.x,r.z,Math.max(base*1.22,Math.min(w*.62/span,h*.54/height)),instant)
}
function clearPower(){
 power=null;hoverInfo(null,0,0)
 $$('.powerRow.picked').forEach(b=>b.classList.remove('picked'))
}
function selectPower(id,move=true){
 const r=powers.find(row=>row.id===+id)
 if(!r)return
 if(move&&part!=='powers'){facet='';setMode('powers')}
 if(!power)listScroll=panel.scrollTop
 clearPower();selection='';power=r;layers.powers=true;syncControls()
 ctx.save();ctx.resetTransform()
 const hot=r.path?s.ev.filter(e=>ctx.isPointInPath(r.path,e.x,-e.z,'evenodd')):[]
 ctx.restore()
 hot.rank=powers.indexOf(r)+1;hot.total=powers.filter(z=>z.path).length
 detail.innerHTML=powerFacts(r,s,ref,at,hot);detail.hidden=false
 $('#powerList [data-act="power:'+id+'"]')?.classList.add('picked')
 if(r.path)showTrend(r,ref,$('#areaSeries'))
 panel.scrollTop=0
 if(expanded&&!move){
  // The detail sheet floats over the full map. Keep the canvas geometry intact.
  const el=pins.querySelector('[data-act="power:'+id+'"]')
  const br=box.getBoundingClientRect(),tag=el?.getBoundingClientRect()
  const marker=tag?tag.left+tag.width/2-br.left:X(r.x)
  const row=tag?tag.top+tag.height/2-br.top:Z(r.z)
  detail.parentElement.parentElement.classList.toggle('toWest',marker>w*.5)
  detail.parentElement.parentElement.classList.toggle('toNorth',row>h*.54)
 }
 if(expanded&&move)setExpand(false)
 if(move)focusOn(r)
 else{cancelAnimationFrame(fr);dragged=true}
 draw()
}
function renderMini(texture){
 if(collapsed)return
 const c=miniCtx
 c.fillStyle='#082331';c.fillRect(0,0,360,180)
 if(texture.naturalWidth)c.drawImage(texture,0,0,360,180)
 c.fillStyle='#02172872';c.fillRect(0,0,360,180)
 const a=w/sc,b=h/sy,x=180+cx-a/2,y=90-cy-b/2
 c.save();c.beginPath();c.rect(x,y,a,b);c.clip()
 if(texture.naturalWidth)c.drawImage(texture,0,0,360,180)
 c.restore()
 c.strokeStyle='#f9d98a';c.lineWidth=4
 const l=Math.max(x,2),t=Math.max(y,2)
 c.strokeRect(l,t,Math.min(358,x+a)-l,Math.min(178,y+b)-t)
 if(power){c.fillStyle='#fdf4dd';c.beginPath();c.arc(180+power.x,90-power.z,5,0,Math.PI*2);c.fill()}
}
function miniJump(e){
 const b=mini.getBoundingClientRect()
 const lon=360*(e.clientX-b.left)/b.width-180,lat=90-180*(e.clientY-b.top)/b.height
 highlightZone(-1);dragged=true;fly(lon,lat,Math.max(sc,base*2.65),true)
}
mini.onpointerdown=e=>{miniJump(e);if(e.isTrusted)mini.setPointerCapture(e.pointerId)}
mini.onpointermove=e=>{if(mini.hasPointerCapture(e.pointerId))miniJump(e)}
mini.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();world()}else MapC.onkeydown(e)}
let tipW=0,tipH=0
function hoverInfo(r,x,y){
 if(hovered!==r){
  pins.querySelector('[aria-describedby="atlasHover"]')?.removeAttribute('aria-describedby')
  hovered=r;requestDraw()
  MapC.style.cursor=r?'pointer':'grab'
  hint.hidden=!r
  if(r){
   hint.innerHTML=powerPreview(r)
   hint.style.setProperty('--p',r.col)
   tipW=hint.offsetWidth;tipH=hint.offsetHeight
  }
 }
 if(!r)return
 const left=x+tipW+21<w?x+16:x-tipW-16
 const top=y-tipH-24>0?y-tipH-21:y+21
 hint.style.left=clamp(left,5,Math.max(5,w-tipW-5))+'px'
 hint.style.top=clamp(top,5,Math.max(5,h-tipH-5))+'px'
}
function previewTag(e){
 if(e.pointerType==='touch'||e.buttons||pointers.size)return
 const tag=e.target.closest('[data-act^="power:"]')
 if(!tag||e.type==='focusin'&&!tag.matches(':focus-visible'))return
 const r=powers.find(q=>q.id===+tag.dataset.act.split(':')[1])
 if(!r)return
 const b=box.getBoundingClientRect(),t=tag.getBoundingClientRect()
 hoverInfo(r,t.left+t.width/2-b.left,t.top+t.height/2-b.top)
 if(e.type==='focusin')tag.setAttribute('aria-describedby','atlasHover')
}
for(const ev of ['pointerover','pointermove','focusin'])pins.addEventListener(ev,previewTag)
for(const ev of ['focusout','pointerdown','pointerout'])pins.addEventListener(ev,e=>{
 if(ev==='pointerout'&&e.target.closest('button')?.contains(e.relatedTarget))return
 hoverInfo(null,0,0)
})
pins.addEventListener('keydown',e=>{if(e.key==='Escape')hoverInfo(null,0,0)})

function sizeCanvas(can,cr){const b=can.getBoundingClientRect();let W=Math.round(b.width),H=Math.round(b.height);const a=Math.round(W*dpr),c=Math.round(H*dpr);if(can.width!==a||can.height!==c){can.width=a;can.height=c}cr.setTransform(dpr,0,0,dpr,0,0);return [W,H]}

function restrict(){
 sc=clamp(sc,base,Math.max(55,w/9))
 sy=sc*(1+(ratio-1)*Math.min(1,base/sc))
 const a=Math.max(0,180-w/(2*sc)),b=Math.max(0,90-h/(2*sy))
 cx=clamp(cx,-a,a);cy=clamp(cy,-b,b)
}
function resize(){
 if(!alive)return
 let scale=sc/base
 dpr=Math.min(devicePixelRatio||1,2.5)
 ;[w,h]=sizeCanvas(MapC,ctx)
 if(!w||!h)return
 base=Math.min(w/345,Math.max(w/370,(h-35)/155))
 ratio=clamp((h-(w<600?75:49))/(base*154),.96,1.38)
 if(!dragged)frameCurrent(true)
 else{sc=base*scale;draw()}
}
function fly(x,y,z,instant=false){
 cancelAnimationFrame(fr)
 if(instant||D.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches){cx=x;cy=y;sc=z;draw();return}
 let started=performance.now(),a=cx,b=cy,k=sc
 const nextFrame=time=>{
  if(!alive)return
  const v=clamp((time-started)/420,0,1),p=1-(1-v)**3
  cx=a+(x-a)*p;cy=b+(y-b)*p;sc=k+(z-k)*p;draw()
  if(v<1)fr=requestAnimationFrame(nextFrame)
 }
 fr=requestAnimationFrame(nextFrame)
}
function frameCurrent(instant=false){
 let q=current()
 if(power){focusOn(power,instant);return}
 if(selection&&q){fly(q.x,q.z,Math.min(w/58,h/63),instant);return}
 const [x,y,width]=projections[zone]||projections[0]
 fly(x,y,zone===0?base:Math.max(base*1.2,Math.min(w/width,(h-40)/(width*.66))),instant)
}
function highlightZone(z){
 zone=z
 for(let [i,b]of $$('.placeSwitch button').entries())b.classList.toggle('on',i===zone)
}
function world(){chooseRegion(0)}
function chooseRegion(z){
 clearPower();menu.hidden=true;selection='';detail.hidden=true;dragged=false;highlightZone(z);frameCurrent()
 $$('.regionRow,.chartRow').forEach(el=>el.classList.remove('hot'))
}
function zoomAt(n,x=w/2,y=h/2){
 hoverInfo(null,0,0)
 cancelAnimationFrame(fr)
 const a=cx+(x-w/2)/sc,b=cy-(y-h/2)/sy
 dragged=true;sc*=n;restrict();cx=a-(x-w/2)/sc;cy=b+(y-h/2)/sy;draw()
}
function compass(c,x,y,rad){
 c.save();c.translate(x,y);c.scale(rad/30,rad/30)
 c.strokeStyle='#f6d89cab';c.lineWidth=.7
 for(let r of [21,23]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()}
 for(let i=0;i<48;i++){
  c.beginPath();c.moveTo(0,21);c.lineTo(0,i%3===0?17:19);c.stroke();c.rotate(Math.PI/24)
 }
 for(let j=0;j<8;j++){
  const long=j%2===0,top=long?30:17,t=long?4:3
  for(let z=-1;z<=1;z+=2){
   c.beginPath();c.moveTo(0,0);c.lineTo(t*z,-t);c.lineTo(0,-top);c.closePath()
   c.fillStyle=z<0?'#e9c78e':'#102a31';c.fill();c.stroke()
  }c.rotate(Math.PI/4)
 }
 c.font='bold 10px Georgia';c.textAlign='center';c.fillStyle='#f0d6a6';c.fillText('N',0,-33)
 c.restore()
}
function draw(){
 if(!w||!h||!alive)return
 restrict()
 const c=ctx,small=w<615,mid=w<900,worldwide=sc/base<1.5
 const sw=360*sc,sh=180*sy,ox=X(-180),oy=Z(90)
 c.fillStyle='#092330';c.fillRect(0,0,w,h)
 const high=sc>base*1.28||w>1700
 if(high&&!terrain.getAttribute('src'))terrain.src='assets/relief.webp'
 const texture=terrain.naturalWidth?terrain:relief
 if(texture.naturalWidth){
  waiting.hidden=true
  c.drawImage(texture,ox,oy,sw,sh)
  if(ox>.5)c.drawImage(texture,ox-sw,oy,sw,sh)
  if(ox+sw<w-.5)c.drawImage(texture,ox+sw,oy,sw,sh)
 }
 if(oy>1||oy+sh<h-1){
  const g=c.createLinearGradient(0,oy,0,oy+sh)
  for(let [p,v]of [[0,1],[.13,0],[.85,0],[1,1]])g.addColorStop(p,'rgba(9,35,48,'+v+')')
  c.fillStyle=g;c.fillRect(0,0,w,h)
 }
 c.fillStyle='#0b293621';c.fillRect(0,0,w,h)
 const detailView=sc>=16?[cx,cy,sc,w,h].join('/'):''
 if(detailView!==detailKey){
  detailKey=detailView
  clearTimeout(detailTimer)
  detailTimer=detailView?setTimeout(()=>{detailTimer=0;requestDraw()},88):0
 }
 const tiles=physicalDetail(c,ox,oy,w,h,sc,sy,dpr,requestDraw,!detailTimer)
 let step=sc<4?30:sc<9?15:sc<20?10:sc<45?5:2
 c.lineWidth=.55;c.strokeStyle='rgba(227,226,194,.23)';c.setLineDash([2,4]);c.beginPath()
 for(let i=-180;i<=180;i+=step){c.moveTo(X(i),0);c.lineTo(X(i),h)}
 for(let i=-90;i<=90;i+=step){c.moveTo(0,Z(i));c.lineTo(w,Z(i))}
 c.stroke();c.setLineDash([])
 c.beginPath();c.moveTo(0,Z(0));c.lineTo(w,Z(0));c.strokeStyle='#e4cd9459';c.stroke()
 if(layers.powers){
  c.save();c.translate(X(0),Z(0));c.scale(sc,sy)
  c.lineJoin='round'
  const renderRegion=(r,on=false)=>{
   if(!r?.path)return
   c.fillStyle=r.col+(on?(sc>16?'84':'a5'):power?'49':sc>16?'70':'94')
   c.fill(r.path,'evenodd')
   c.strokeStyle=on?'#ffe6a8':r.col
   c.lineWidth=(on?2.1:sc/base>3?1.1:.8)/sc;c.stroke(r.path)
  }
  for(const r of powers)if(r!==power&&r!==hovered)renderRegion(r)
  renderRegion(hovered,true);if(power!==hovered)renderRegion(power,true)
  c.restore()
 }
 drawWater(c,tiles,sc,sy)
 renderMini(texture)
 const blocks=[],out=[],reserved=[]
 const block=(x,y,a,b)=>blocks.push([x,y,a,b])
 const fits=(x,y,a,b,skip=false)=>x-a>3&&x+a<w-3&&y-b>3&&y+b<h-4&&!blocks.some(([u,v,l,t])=>Math.abs(x-u)<a+l+3&&Math.abs(y-v)<b+t+3)&&(skip||!reserved.some(([u,v])=>Math.abs(x-u)<a+8&&Math.abs(y-v)<b+8))
 const bb=box.getBoundingClientRect()
 for(const el of $$('.mapBox .watch,.mapBox .layerBar,.mapControls,.placeSwitch,.dock,.miniBox,#fleet')){
  const r=el.getBoundingClientRect()
  if(r.width&&r.height)block(r.left-bb.left+r.width/2,r.top-bb.top+r.height/2,r.width/2+2,r.height/2+2)
 }
 const aggregate=false
 clusters.clear()
 const visible=(x,y)=>x>=2&&x<w-2&&y>=3&&y<h-3
 const lineTo=(x,y,tx,ty,color)=>{
  c.save();c.strokeStyle=color;c.lineWidth=.86;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();c.restore()
 }
 // Keep a separate point layer for sites with no mapped boundary.
 const plot=(q,kind,items)=>{
  let x=Math.round(X(q.x)),y=Math.round(Z(q.z))
  if(!visible(x,y))return
  const match=items.find(b=>Math.hypot(b.x-x,b.y-y)<(small?29:27))
  if(match)match.list.push(q);else items.push({x,y,kind,list:[q]})
 }
 const eDots=[],pDots=[],groups=[]
 if(layers.events)for(const q of s.ev)if(!subset||regionMatch(subset,q.r))plot(q,'event',eDots)
 if(layers.people)for(const q of s.ps)if(located.has(q.key)&&(part!=='people'||matchesField(q,facet)))plot(located.get(q.key),'person',pDots)
 if(part==='orgs'&&layers.powers)for(const q of s.os)if(located.has(q.key)&&matchesField(q,facet))plot(located.get(q.key),'org',groups)
 const dots=[...eDots,...pDots,...groups]
 for(const g of dots){
  let {x,y,kind,list}=g
  const q=list[0],k=q.key
  const offset=[[0,0],[0,26],[0,-26],[26,0],[-26,0],[24,24],[-24,-24],[-24,24],[24,-24],[0,47],[0,-47]].find(([a,b])=>fits(x+a,y+b,11,11,true))
  if(!offset)continue
  const [u,v]=offset
  if(u||v)lineTo(x,y,x+u,y+v,'#fff0cb92')
  x+=u;y+=v;block(x,y,11,11);g.xy=[x,y]
  if(kind==='event')clusters.set(k,list.slice(1))
  else clusters.set(k,list)
  const label=kind==='event'?'事件':kind==='person'?'人物':'组织'
  const op=kind==='event'?'locate':'roster'
  out.push(`<button class="pinGroup ${kind}${selection===k?' picked':''}" data-act="${op}:${k}" style="left:${x}px;top:${y}px" title="${esc(q.t)} · ${label} ${list.length}" aria-label="${esc(q.t)} · ${label} ${list.length}">${list.length}</button>`)
 }
 // Reserve representative points before placing regional nameplates.
 if(labels&&layers.powers&&sc>=9)for(const r of powers){
  if(!r.place||!r.path)continue
  const [,x,y]=r.place
  if(visible(X(x),Z(y)))reserved.push([X(x),Z(y)])
 }
 const candidates=layers.powers?powers.filter(r=>visible(X(r.x),Z(r.z))).sort((a,b)=>popMode?(b.pop?.n||0)-(a.pop?.n||0)||b.area-a.area:Number(!!b.profile)-Number(!!a.profile)||b.area-a.area):[]
 const fullLabels=part!=='orgs'
 let drawn=0
 for(const r of candidates){
  const x=Math.round(X(r.x)),y=Math.round(Z(r.z)),chosen=power===r
  const dotOnly=!r.path
  const key='power:'+r.id
  const title=esc(r.name),col=r.col
  if(sc/base<1.8&&drawn>=(small?6:mid?13:Math.min(22,Math.floor(w/64))))continue
  const main=drawn<(small?3:mid?7:10)||sc/base>3.2
  const fs=small?11:main?12:11
  const tag=popMode?(r.pop?popText(r.pop)+'人 · '+fy(r.pop.year):'人口未录'):r.area?(areaNum(r.area)+' km²'):(r.place?.[0]||'中心点')
  const closeLabel=!small&&sc>=9&&main&&!!r.area
  const caption=!popMode&&!closeLabel&&main&&r.place&&r.area&&!mid?r.place[0]+' · '+tag:tag
  c.font='600 '+fs+'px -apple-system,"PingFang SC",sans-serif'
  const nameWidth=Math.min(c.measureText(r.name).width+17,small?109:163)
  c.font=(small?'10':'11')+'px -apple-system,"PingFang SC",sans-serif'
  const metricWidth=c.measureText(caption).width+11
  const single=closeLabel&&nameWidth+metricWidth<137
  const width=single?nameWidth+metricWidth:Math.max(nameWidth,main?metricWidth+2:0)
  const a=Math.ceil(width/2),b=single?11:main?15:10
  let pos
  if(fullLabels&&(main||!dotOnly||sc/base>2.5)){
   const trial=[]
   if(r.path&&Math.abs(r.x1-r.x0)*sc>width*1.1&&Math.abs(r.z1-r.z0)*sy>b*2)trial.push([0,0])
   for(const gap of [0,18,34,48,62]){
    if(gap>(main?(small?36:65):16))break
    const dx=a+9+gap,dy=b+9+gap
    trial.push([dx,0],[-dx,0],[0,-dy],[0,dy],[dx,-dy],[-dx,dy],[dx,dy],[-dx,-dy],[dx*.65,-dy],[-dx*.65,-dy],[dx*.65,dy],[-dx*.65,dy])
   }
   // Keep offsets while panning, selecting, hovering and loading detail tiles.
   const prev=labelSlots.get(r.id)
   if(prev&&prev.a===a&&prev.b===b&&fits(x+prev.u,y+prev.v,a,b))pos=[prev.u,prev.v]
   else{
    pos=trial.find(([u,v])=>fits(x+u,y+v,a,b))
    if(pos)labelSlots.set(r.id,{a,b,u:pos[0],v:pos[1]})
   }
  }
  const mark=pos||sc/base>1.6&&fits(x,y,4,4)
  if(!mark)continue
  if(pos){
   const [u,v]=pos
   if(u||v){
    const f=Math.min(a/(Math.abs(u)||.1),b/(Math.abs(v)||.1))
    lineTo(x,y,x+u*(1-f),y+v*(1-f),chosen?'#fff2b3':col+'e6')
    c.save();c.translate(x,y);c.rotate(.7854);c.fillStyle=col;c.strokeStyle='#13282c';c.lineWidth=1.1;c.fillRect(-3,-3,6,6);c.strokeRect(-3,-3,6,6);c.restore()
   }
   block(x+u,y+v,a,b);drawn++
   out.push(`<button class="realmTag${single?' lineTag':''}" style="--p:${col};left:${x+u}px;top:${y+v}px;--fs:${fs}px;width:${2*a}px;height:${2*b}px" data-act="${key}" aria-label="${title} · ${popMode?popCaption(r.pop)+' '+popText(r.pop):geoArea(r.area)}"><b>${title}</b>${main?'<small>'+esc(caption)+'</small>':''}</button>`)
  }else if(fullLabels&&fits(x,y,5,5)){
   block(x,y,5,5)
   out.push(`<button class="powerDot" style="--p:${col};left:${x}px;top:${y}px" data-act="${key}" aria-label="${title}"></button>`)
  }
 }
 reserved.length=0
 if(part==='start'||selection&&get(selection)?.k!=='p'&&get(selection)?.k!=='o'){
  const rows2=selection?[get(selection)]:s.groups.map(g=>g[0])
  for(const q of rows2){
   if(!q)continue
   const x=X(q.x),y=Z(q.z)
   if(!visible(x,y))continue
   if(!selection&&!fits(x,y,7,7))continue
   block(x,y,7,7)
   out.push(`<button class="powerDot placeDot" data-act="locate:${q.key}" aria-label="${esc(q.c||q.t)}" style="left:${x}px;top:${y}px;--p:#fff4c2"></button>`)
  }
 }
 for(const g of dots)if(g.xy&&(sc>base*2||part==='events'||roster()||g.list.length===1&&dots.length<6)){
  const [x,y]=g.xy,q=g.list[0],caption=g.list.length===1?q.t:q.c+'等地'
  c.font='12px sans-serif';const a=Math.min(80,c.measureText(caption).width/2+5)
  const offset=[[a+15,0],[-a-15,0],[0,25],[0,-25]].find(([u,v])=>fits(x+u,y+v,a,10))
  if(!offset)continue
  const [u,v]=offset;block(x+u,y+v,a,10)
  out.push(`<button class="pinName ${g.kind}" data-act="${g.kind==='event'?'locate':'roster'}:${q.key}" style="left:${x+u}px;top:${y+v}px;width:${a*2}px">${esc(caption)}</button>`)
 }
 const markup=out.join('')
 if(markup!==lastPins){pins.innerHTML=markup;lastPins=markup}
 for(const node of pins.querySelectorAll('[data-act^="power:"]')){
  node.classList.toggle('picked',node.dataset.act==='power:'+power?.id)
 }


 function write(n,x,y,z,kind){
  c.save();c.textAlign='center';c.textBaseline='middle';c.font=(kind===2?'bold ':'')+z+'px "Songti SC","Noto Serif SC",serif'
  const a=c.measureText(n).width/2+1
  if(fits(x,y,a,z*.56)){
   c.shadowBlur=kind===2?6:3;c.shadowColor='#081216';c.shadowOffsetY=1
   if(kind===2){c.lineWidth=2.5;c.lineJoin='round';c.strokeStyle='#0c2432d9';c.strokeText(n,x,y)}
   c.fillStyle=['#a1c5d5bd','#f0e7c7cb','#fff3be'][kind];c.fillText(n,x,y);block(x,y,a,z*.56);c.restore();return true
  }
  c.restore();return false
 }
 if(labels){
  if(!aggregate&&sc/base<2.35)for(let [n,x,y] of lands)write(n,X(x),Z(y),small?11:mid?14:17,1)
  if(layers.powers&&(sc>=9||!small))for(const r of powers){
   if(!r.place||!r.path||sc<9&&!r.profile)continue
   const [n,x,y]=r.place,u=X(x),v=Z(y)
   if(visible(u,v)&&fits(u,v,4,4)){
    c.save();c.beginPath();c.arc(u,v,3,0,2*Math.PI);c.fillStyle='#fff1c9';c.fill();c.strokeStyle='#13343b';c.lineWidth=1.4;c.stroke()
    c.restore();block(u,v,3,3)
    const dx=n.length*6+9
    const pointSize=sc<9?10.5:12
    write(n,u,v-13,pointSize,2)||write(n,u,v+13,pointSize,2)||write(n,u+dx,v,pointSize,2)||write(n,u-dx,v,pointSize,2)
   }
  }
  for(let [i,[n,x,y]]of oceanNames.entries())if(i<5||sc>4.4)write(n,X(x),Z(y),small?10:i<5?15:12,0)
 }
}

let pointers=new Map(),prevDist=0,scheduled=0;
function requestDraw(){
 if(!alive||scheduled)return
 const paint=()=>{scheduled=0;draw()}
 scheduled=D.hidden?-setTimeout(paint,45):requestAnimationFrame(paint)
}
let tap=null
MapC.onpointerleave=()=>hoverInfo(null,0,0)
MapC.onpointerdown=e=>{hoverInfo(null,0,0);tap=pointers.size?null:[e.clientX,e.clientY];cancelAnimationFrame(fr);if(e.isTrusted)MapC.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);prevDist=0}
MapC.onpointermove=e=>{
 let p=pointers.get(e.pointerId)
 if(!p){if(e.pointerType!=='touch')hoverInfo(hitRealm(e.offsetX,e.offsetY),e.offsetX,e.offsetY);return}
 if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<5)return
 tap=null
 pointers.set(e.pointerId,[e.clientX,e.clientY]);dragged=true
 if(pointers.size===1){cx-=(e.clientX-p[0])/sc;cy+=(e.clientY-p[1])/sy;requestDraw()}
 else{let [a,b]=pointers.values(),d=Math.hypot(a[0]-b[0],a[1]-b[1]),br=MapC.getBoundingClientRect();if(prevDist&&d>2)zoomAt(d/prevDist,(a[0]+b[0])/2-br.left,(a[1]+b[1])/2-br.top);prevDist=d}
}
MapC.onpointerup=MapC.onpointercancel=MapC.onlostpointercapture=e=>{
 if(e.type==='pointerup'&&tap&&pointers.size===1&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<6){
  const br=MapC.getBoundingClientRect(),r=hitRealm(e.clientX-br.left,e.clientY-br.top)
  if(r)selectPower(r.id,false)
 }
 tap=null;pointers.delete(e.pointerId);prevDist=0
}
MapC.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(fr);zoomAt(Math.exp(clamp(-e.deltaY*.002,-.3,.3)),e.offsetX,e.offsetY)},{passive:false})
MapC.ondblclick=e=>zoomAt(1.65,e.offsetX,e.offsetY)
MapC.onkeydown=e=>{if(e.key==="+"||e.key==="="||e.key==="-"){e.preventDefault();zoomAt(e.key==="-"?.7:1.4);return}let i=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].indexOf(e.key);if(i===-1)return;e.preventDefault();if(i===4)return world();dragged=true;cx+=[-75,75,0,0][i]/sc;cy+=[0,0,75,-75][i]/sy;draw()}


function setMode(next,restoreRegion=''){
 part=next
 clearPower();syncControls()
 if(!roster())facet=''
 indexKey='index/'+(facet||(part==='orgs'?'o':'p'))+'/'+s.tk
 $('#nav a:last-child').setAttribute('href','#'+indexKey)
 subset='';active=s.ev[0]||s.places[0]
 selection=''
 for(let b of $$('.panelTabs button')){
  const on=b.dataset.act==='switch:'+part
  b.classList.toggle('isOn',on);b.setAttribute('aria-pressed',String(on))
 }
 if(roster())refreshRoster()
 else $('#chapter').innerHTML=part==='powers'?powersHTML():atlasPart(s,part,facet)
 const select=$('#regionFilter')
 if(select){
  select.onchange=()=>{
   subset=select.value
   active=(subset===''?s.ev[0]:s.ev.find(q=>regionMatch(subset,q.r)))||s.places[0]
   for(let row of $$('.atlasNews>div'))row.hidden=!regionMatch(subset,+row.dataset.r)
   selection='';detail.hidden=true;draw()
  }
  select.value=restoreRegion;select.onchange()
 }
 detail.hidden=true;panel.scrollTop=0;draw()
}
function rosterClick(k,move=true,group=false){
 const q=located.get(k)
 if(!q)return
 clearPower()
 const list=group&&clusters.get(k)||[q],sites=new Map()
 for(const row of list){
  if(!sites.has(row.c))sites.set(row.c,[])
  sites.get(row.c).push(row)
 }
 selection=k;menu.hidden=true;highlightZone(-1)
 const title=list.length>1?sites.size+' 处 · '+list.length+(q.k==='p'?' 位人物':' 个组织'):q.c
 const links=mapjoin([...sites],([city,arr])=>'<div class="rosterGroup">'+(list.length>1?'<b>'+city+'</b>':'')+arr.map(r=>a(r.key,r.t+next(),'learn')).join('')+'</div>')
 detail.innerHTML='<div class="insetBar">'+icon('pin')+'<b>'+title+'</b>'+ic('dismiss','x','收起地点')+'</div>'+links+
 (list.length===1?'<p>'+yearsOf(q)+' · '+q.role+'</p><p>'+q.d+'</p>':'')+
 '<div class="scopeNote">'+(list.length===1&&q.source?'相关事件地点 · '+q.source:'按代表地点归组，位置为示意。')+'</div>'
 detail.hidden=false;panel.scrollTop=0
 if(expanded)setExpand(false)
 if(move){dragged=false;frameCurrent();if(innerWidth<=840)window.scrollTo(0,0)}
}
function locate(k,move=true){
 clearPower()
 if(located.has(k)){rosterClick(k,move);return}
 const q=get(k);if(!q)return
 const title=name(q),cluster=clusters.get(k)||[],same=rows.filter(item=>name(item)===title&&item.key!==k&&item.k!=='l'&&!cluster.includes(item))
 highlightZone(-1)
 selection=k;menu.hidden=true
 const category=q.k==='e'?stampOf(q)+' · '+regions[q.r]:q.k==='r'?span(q.y,q.end):'地点'
 const key=q.key+(q.k==='r'&&!s.c?'/'+s.y:'')
 const inRegion=q.k==='r'?[...located.values()].filter(i=>i.r===q.r&&overlap(i,Math.max(q.y,s.l),Math.min(q.end,s.h))):[]
 const nearby=inRegion.length?'<div class="adjacent">'+['p','o'].map(k=>{
  const rows=inRegion.filter(r=>r.k===k)
  return rows.length?'<details><summary>'+fullTime(s.tk)+' · 本地区'+(k==='p'?'人物':'组织')+' '+rows.length+'</summary><div class="rosterGroup">'+rows.map(r=>a(r.key,r.t+next(),'learn')).join('')+'</div></details>':''
 }).join('')+'</div>':''
 detail.innerHTML=`<div class="insetBar">${icon('pin')}<b>${title}</b>${category}${ic('dismiss','x','收起地点')}</div>
 ${q.k!=='l'?'<h3>'+a(key,q.t+next())+'</h3><p>'+q.d+'</p>':a(key,'查看地点资料'+next(),'learn')}
 ${q.why?'<p><b>历史意义　</b>'+q.why+'</p>':''}
 ${cluster.length?'<div class="adjacent">附近事件　'+cluster.map(r=>a(r.key,stampOf(r)+' '+r.t+next(),'learn')).join('')+'</div>':''}
 ${same.length?'<div class="adjacent">'+same.map(r=>a(r.key,(r.k==='e'?stampOf(r):'')+r.t+next(),'learn')).join('')+'</div>':''}
 ${nearby}${q.k!=='l'?a(key,'完整条目与脉络'+next(),'learn'):''}`
 detail.hidden=false
 panel.scrollTop=0
 $$('.regionRow,.chartRow').forEach(el=>el.classList.toggle('hot',el.dataset.row===k))
 if(expanded)setExpand(false)
 if(move){dragged=false;frameCurrent();if(innerWidth<=840)window.scrollTo(0,0)}
}
function setExpand(open){
 if(open&&power&&!expanded){detail.hidden=true}
 if(!open&&power)detail.hidden=false
 expanded=open;D.body.classList.toggle('expanded',open)
 const b=$('[data-act="expand"]')
 b.innerHTML=icon(open?'collapse':'expand');b.title=open?'退出大图':'展开地图';b.setAttribute('aria-label',b.title)
 menu.hidden=true
}
function keyClick(e){
 const act=e.target.closest('[data-act]')?.dataset.act||''
 let [op,v]=act.split(':')
 if(!e.target.closest('.geoMenu')&&op!=='layers')menu.hidden=true
 if(op==='power')selectPower(v,!e.target.closest('#pins'))
 if(op==='focusPower'&&power){if(expanded)setExpand(false);focusOn(power)}
 if(op==='sortP'||op==='measure'||op==='profileOnly'){
  if(op==='profileOnly')profileOnly=v==='1'
  else if(op==='measure'){popMode=v==='1';hoverInfo(null,0,0);draw()}
  else sorted=!sorted
  panel.scrollTop=0
  $('#chapter').innerHTML=powersHTML()
  if(power)$('#powerList [data-act="power:'+power.id+'"]')?.classList.add('picked')
  if(sorted){
   const list=$('#powerList')
   let last=''
   for(const row of list.querySelectorAll('.powerRow')){
    const r=powers.find(i=>i.id===+row.dataset.act.split(':')[1])
    if(r?.path&&r.region!==last){row.insertAdjacentHTML('beforebegin','<div class="areaHeader">'+r.region+'</div>');last=r.region}
   }
  }
 }
 if(op==='explain')frameNotes(ref)
 if(op==='reloadFrame'){loadPanel();$('#chapter').innerHTML=powersHTML()}
 if(op==='minify'){collapsed=!collapsed;syncControls();draw()}
 if(op==='layer'&&Object.hasOwn(layers,v)){
  layers[v]=!layers[v]
  if(v==='powers'&&!layers.powers){clearPower();if(!selection)detail.hidden=true}
  if(!layers[v]&&selection.startsWith(({events:'e/',people:'p/',powers:'o/'})[v])){selection='';detail.hidden=true}
  if(layers[v]&&v==='events'&&!s.ev.length)toast('这一时段未收录事件，可在沿革中查阅地区分期')
  if(layers[v]&&v==='people'&&!s.ps.some(q=>located.has(q.key)))toast('这一时段暂无可定位的人物')
  syncControls();draw()
 }
 if(op==='expand')setExpand(!expanded)
 if(op==='plus'||op==='minus')zoomAt(op==='plus'?1.55:1/1.55)
 if(op==='reset'){if(power)focusOn(power);else if(selection)locate(selection);else world()}
 if(op==='world'){if(subset)setMode(part);world()}
 if(op==='region'){if(subset)setMode(part);chooseRegion(+v)}
 if(op==='roster')rosterClick(v,true,true)
 if(op==='entryPin'){layers[v.startsWith('o/')?'powers':'people']=true;syncControls();rosterClick(v)}
 if(op==='locate'){if(v?.startsWith('e/'))layers.events=true;syncControls();locate(v)}
 if(op==='switch'){
  if(expanded)setExpand(false)
  const reset=!!selection||!!power
  facet='';if(v in layers)layers[v]=true
  if(v==='orgs')layers.powers=true
  setMode(v);if(reset)world()
 }
 if(op==='facet'){facet=v;setMode(part);world()}
 if(op==='dismiss'){const previous=power?listScroll:0;clearPower();detail.hidden=true;selection='';panel.scrollTop=previous;draw()}
}
const unbindRuler=bindAtlasRuler($('.scaleLine'),s)
view.onclick=keyClick
MapC.addEventListener('pointerdown',()=>menu.hidden=true)
fleet.onclick=keyClick
setMode(part,restored?.region||'')
loadPanel()
selection=restored?.sel??initial
if(selection&&get(selection)&&!restored?.hidden)locate(selection,false)
if(expanded)setExpand(true)
highlightZone(zone)
if(restored)panel.scrollTop=restored.scroll||0
const observer=new ResizeObserver(resize)
terrain.onload=relief.onload=draw
relief.onerror=()=>{if(!terrain.getAttribute('src'))terrain.src='assets/relief.webp'}
terrain.onerror=()=>{if(!relief.naturalWidth)waiting.textContent='地形底图未能加载，仍可点选地名'}
if(!relief.getAttribute('src'))relief.src='assets/world.webp'
resize()
const inherit=restored||(previous?.dragged||previous?.sel?previous:null)
if(inherit&&inherit.x!=null){
 cx=inherit.x;cy=inherit.z;sc=base*inherit.zoom;dragged=true;draw()
}
observer.observe(MapC)
activeAtlas={
 findPower:q=>{
  const text=norm(q);return text?powers.filter(r=>norm(r.name).includes(text)||r.en&&norm(r.en).includes(text)||r.place&&norm(r.place[0]).includes(text)).sort((a,b)=>Number(norm(b.name)===text)-Number(norm(a.name)===text)).slice(0,4).map(r=>({...r,link:s.tk+'/realm/'+r.id})):[]},
 home:()=>{setExpand(false);layers.powers=true;setMode('powers');world()},
 state:()=>!ready&&restored?{...restored}:({zone,part,popMode,profileOnly,mini:collapsed,layers:{...layers},power:power?.id,facet,sel:selection,x:cx,z:cy,zoom:sc/base,dragged,expanded,labels,scroll:panel.scrollTop,region:$('#regionFilter')?.value,hidden:detail.hidden}),
 escape:()=>{if(!hint.hidden)hoverInfo(null,0,0);else if(!menu.hidden)menu.hidden=true;else if(expanded&&power&&!detail.hidden){clearPower();detail.hidden=true;draw()}else if(expanded)setExpand(false);else if(!detail.hidden){clearPower();selection="";detail.hidden=true;draw()}}
}
stopMap=()=>{unbindRuler();fleet.onclick=null;fleet.innerHTML='';alive=false;clearTimeout(detailTimer);observer.disconnect();relief.onload=relief.onerror=terrain.onload=terrain.onerror=null;cancelAnimationFrame(fr);scheduled<0?clearTimeout(-scheduled):cancelAnimationFrame(scheduled)}
}



function parseRoute(){
 let k=location.hash.slice(1)||'y/744'
 if(/^(-?\d+)(,|$)/.test(k)){const [y,p,f]=k.split(',');k=p==='1'?'map/'+y+'/1':/^[er]\d+$/.test(f)?f[0]+'/'+f.slice(1):'y/'+y}
 const [mode,n]=k.split('/')
 if(mode==='bce')return k
 if(mode==='index'&&Object.hasOwn(fields,n))return k
 if(['saved','about','events'].includes(mode)||mode==='q'&&n||mode==='index'&&['all','o','p','inst','group','state'].includes(n))return k
 if(!/^-?\d+$/.test(n||''))return 'y/744'
 if((mode==='y'||mode==='map')&&inRange(+n)||mode==='c'&&validC(+n)||Object.hasOwn(bucket,mode)&&bucket[mode][+n])return k
 return 'y/744'
}
function titleFor(k,n){return bucket[k]?.[n]?.t||({bce:'公元前1000年至前1年',y:full(n),c:century(n),index:'人物与组织',map:'历史地图',saved:'我的收藏',q:'搜索',about:'资料与说明',events:'事件索引'})[k]}
function searchHint(){
 const w=kw.clientWidth,dir=parts[0]==='index'
 kw.placeholder=dir?(w<134?'搜名录':'筛选名录或搜索全站'):w<128?'全站搜索':w<197?'搜年份、人物、事件':w<269?'搜年代、人物、地点或组织':'搜年份、世纪、地点、事件、人物或组织'
}
function render(restore){
 const previous=activeAtlas?.state();activeAtlas=null
 if(stopMap){stopMap();stopMap=null}
 view.onclick=null
 route=parseRoute();parts=route.split('/');const [k,v,b,m,i]=parts,n=+v
 if(k==='y'||k==='c'){timeKey=k+'/'+n;if(k==='y')lastY=n}
 if(k==='map'){timeKey='y/'+n;lastY=n}
 if(k==='bce')timeKey='bce'
 let mapLink=timeKey
 if(k==='index'){
  indexKey=route
  const scope=scopeFor(b,m).tk
  if(scope){timeKey=scope;mapLink=scope+'/'+v}
 }else if(['y','c','bce','map'].includes(k))indexKey='index/p/'+timeKey
 D.body.classList.toggle('onAtlas',['y','c','map','bce'].includes(k))
 D.body.classList.remove('expanded')
 let cat=['index','o','p'].includes(k)
 $('#nav').innerHTML=a(mapLink,icon('globe')+'时空地图',!cat?'current':'')+a(indexKey,icon('users')+'人物与组织',cat?'current':'')
 $('#nav .current').setAttribute('aria-current','page')
 $('#tools').innerHTML=a('saved',icon('bookmark',k==='saved')+'<span>我的收藏</span>','plain','aria-label="我的收藏"')+a('about',icon('info'),'ico','aria-label="资料与使用说明"')
 let q=bucket[k]?.[n];kw.value=k==='q'?termFor(v):k==='index'?(restore?.filter||''):''
 searchHint()
 D.title=titleFor(k,n)+' · 全无敌世界史'
 switch(k){
  case'bce':case'y':case'c':{
   const number=k==='bce'?-10:n,facet=k==='bce'?v:b
   const part=facet==='p'||Object.hasOwn(topics.p,facet)?'people':facet==='o'||Object.hasOwn(topics.o,facet)?'orgs':''
   const key=parts.slice(k==='bce'?2:3).join('/'),sel=/^[po]\/\d+$/.test(key)?key:''
   const province=facet==='realm'&&/^\d+$/.test(k==='bce'?b:m)?Number(k==='bce'?b:m):null
   const state=restore?.atlas||(province!=null?{part:'powers',power:province}:part?{part,facet,sel}:null)
   view.innerHTML=timeView(k,number)
   mountMap(stageOf(k,number),false,'',state,k==='bce'?null:previous);break
  }
  case'index':view.innerHTML=directory(v,b,m);break
  case'events':view.innerHTML=eventIndex();break
  case'map':{
   const focus=['r','e','l'].includes(m)&&bucket[m][+i]?m+'/'+(+i):''
   view.innerHTML=mapView(n,b==='1',focus);mountMap(stageOf('y',n),b==='1'&&!!GEO[n],focus,restore?.atlas,null);break
  }
  case'p':case'o':view.innerHTML=entity(q);break
  case'e':view.innerHTML=eventPage(q);break
  case'l':case'r':view.innerHTML=periodPage(q,+b);break
  case'q':view.innerHTML=searchView(termFor(v),b);break
  case'saved':view.innerHTML=showSaved();break
  case'about':view.innerHTML=about();break
 }
}
function remember(){
 const state={depth,scroll:scrollY,timeKey,indexKey,lastY,more:$$('details.more').map(e=>e.open),filter:parts[0]==='index'?kw.value:'',atlas:activeAtlas?.state()}
 try{history.replaceState(state,'')}catch{}
}
function closeAll(){
 quick.hidden=true;kw.blur()
 if(sheet.open)sheet.close()
 fetchToken++
}
function navigate(restore){
 closeAll();if(restore){depth=restore.depth||0;timeKey=restore.timeKey||'y/744';lastY=restore.lastY||744;indexKey=restore.indexKey||'index/p'}
 render(restore)
 if(restore?.filter&&parts[0]==='index'){suggest();quick.hidden=true}
 if(restore?.more)$$('details.more').forEach((el,i)=>el.open=!!restore.more[i])
 window.scrollTo(0,restore?.scroll||0)
}
function pushView(k,intermediate=false){
 // Safari may temporarily limit history writes during rapid navigation.
 try{history.pushState({depth:depth+1,timeKey,indexKey,lastY,scroll:0},'','#'+k)}
 catch(error){
  if(error.name!=='SecurityError')throw error
  if(intermediate)return
  location.hash=k
 }
 depth++
}
function openMatch(k,s){
 if(s&&route!==qKey(s)){
  remember();pushView(qKey(s),true);pushView(k);navigate()
 }else go(k)
}
function go(k){
 if(parts[0]==='map'&&sheet.open&&$('#jumpForm')&&k.startsWith('y/'))k='map/'+k.slice(2)
 if(parts[0]==='index'&&sheet.open&&$('#jumpForm')&&(k==='bce'||/^[yc]\//.test(k))){
  k='index/'+parts[1]+'/'+k
  if(kw.value){remember();pushView(k);navigate({...history.state,filter:kw.value});return}
 }
 if(k===route){
 closeAll()
 if(parts[0]!=='q')kw.value=''
 if(parts[0]==='index'){suggest();quick.hidden=true}
 if(activeAtlas)activeAtlas.home()
 window.scrollTo(0,0);return}
 remember();pushView(k);navigate()
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.addEventListener('popstate',e=>navigate(e.state||{}))
window.addEventListener('hashchange',()=>{if(parseRoute()!==route)navigate(history.state||{})})
function linkURL(){
 let u=new URL(location.href)
 if(!['127.0.0.1','localhost'].includes(u.hostname))u.search=''
 u.hash=route
 return u.href
}
async function share(kind){
 let u=linkURL();if(kind)u=u.split('#')[0]+'#'+kind
 if(location.protocol==='file:')return toast('离线文件请使用存图，发布后可分享网址')
 try{await navigator.clipboard.writeText(u);toast(['127.0.0.1','localhost'].includes(location.hostname)?'已复制本机链接，仅本机可用':'已复制当前页链接')}
 catch{modal('分享当前页','<input readonly id="copyBox" class="copyBox" value="'+esc(u)+'">'+small('长按或选中复制链接。'));$('#copyBox').select()}
}
async function poster(){
 const [mode,id]=parts,k=mode==="map"?"y":mode,n=+id, q=k==='y'?chron.find(o=>o.y===n):bucket[k]?.[n]
 const name=k==='y'?full(n):q?.t||'全无敌世界史'
 modal('保存历史卡片',small('正在准备图片…'))
 try{
 const hero=new Image();hero.src='assets/luoyang.webp'
 if(q===events[39])await hero.decode()
 await D.fonts.ready
 const can=D.createElement('canvas');can.width=1080;can.height=1440;const g=can.getContext('2d')
 const txt=(s,y,z,c='#152e2b',font='serif')=>{g.font=z+'px '+font;g.fillStyle=c;g.fillText(s,72,y,936)}
 const para=(s,y,z)=>{g.font=z+'px serif';let buf='';for(const ch of s){if(g.measureText(buf+ch).width>925){txt(buf,y,z);y+=z*1.53;buf=''}buf+=ch}txt(buf,y,z);return y}
 g.fillStyle='#f8f4e8';g.fillRect(0,0,1080,1440)
 g.fillStyle='#113d37';g.fillRect(0,0,1080,164);txt('全无敌世界史',113,66,'#ffeaca','Ink,serif')
 txt(name,302,78)
 let y=380
 if(q===events[39]){g.drawImage(hero,0,348,1080,400);y=795}
 const head=k==='y'?((q?.approx?'约年 · ':'')+(q?.t||'当年暂无事件专条')):q.k==='e'?stampOf(q)+' · '+q.c:q.k==='l'?'地点索引':yearsOf(q)
 txt(head,y,40,'#94431f')
 let b=para(q?.d||'以下为所处时期的地区概况。',y+76,37)
 if(q?.why){txt(q.k==='e'?'历史意义':'历史地位',b+87,34,'#94431f');b=para(q.why,b+149,33)}
 if(k==='y'&&b<880)for(let p of periods.filter(r=>overlap(r,n,n)).slice(0,6))txt('时期概况　'+regions[p.r]+' · '+p.t,b+=68,32)
 else if(q?.milestones)for(let [date,s]of q.milestones.slice(0,3))txt(year(date)+'　'+s,b+=72,33)
 if(q?.note)txt(q.note,1295,25)
 txt('林浅的世界史　·　'+(q===events[39]?'AI 示意画　·　':'')+'参阅 '+(sources[q?.s?.[0]]?.[0]?.[0]||'站内年代索引'),1375,26,'#475d56')
 const data=can.toDataURL('image/jpeg',.91)
 if(sheet.open)body.innerHTML=`<img class="poster" src="${data}" alt="${name}"><a download="全无敌世界史-${name}.jpg" href="${data}" class="primary">保存图片</a>　手机也可长按保存`
 }catch{body.innerHTML=small('当前浏览器无法生成图片。')+btn('share','复制链接','primary')}
}
D.addEventListener('click',e=>{
 const l=e.target.closest('a[href^="#"]')
 if(l&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();const target=l.getAttribute('href').slice(1)
 if(parts[0]==='index'&&target.startsWith('index/')&&target!==route&&kw.value){remember();pushView(target);navigate({...history.state,filter:kw.value});return}
 if(l.closest('#quick')&&/^[eropl]\//.test(target))openMatch(target,kw.value.trim())
 else go(target)
 return}
 if(!e.target.closest('#find'))quick.hidden=true
 const act=e.target.closest('[data-act]')?.dataset.act
 if(!act)return
 const [op,val]=act.split(':')
 switch(op){
 case'legend':legend();break
 case'open':go(val);break
 case'onlyList':quick.hidden=true;kw.blur();window.scrollTo(0,0);break
 case'limit':case'jump':jumpSheet();break
 case'close':sheet.close();fetchToken++;break
 case'back':if(depth>0)history.back();else go(val);break
 case'mark':toggle(val);break
 case'share':share(val);break
 case'trail':trail();break
 case'refine':kw.focus();kw.select();suggest();break
 case'poster':poster();break
 case'online':{let [k,v]=parts;online(k==='q'?termFor(v):k==='c'?century(+v):k==='y'||k==='map'?year(+v):bucket[k]?.[+v]?.t);break}
 }
})
$('#find button').innerHTML=icon('search');$('.dhead button').innerHTML=icon('x')
new ResizeObserver(searchHint).observe(kw)
kw.oninput=kw.onfocus=suggest
kw.onclick=()=>{if(quick.hidden)suggest()}
$('#find').onsubmit=e=>{
 e.preventDefault()
 let s=kw.value.trim()
 if(parts[0]==='index'&&!s){quick.hidden=true;kw.blur();return}
 if(!s||zeroDate(s)){kw.focus();suggest();return}
 const {pure,results,tk}=lookup(s)
 let q=results[0]
 const unique=!results[1]||relevance(q,norm(s))>relevance(results[1],norm(s))
 const exact=q&&(results.length===1&&(tk||relevance(q,norm(s))>=83)||unique&&(relevance(q,norm(s))>=95||q.k==='e'&&q.matchTitle.startsWith(norm(s))))
 if(pure){go(pure);return}
 const found=activeAtlas?.findPower(s)?.[0]
 if(found&&[found.name,found.en].some(name=>name&&norm(name)===norm(s))){go(found.link);return}
 if(exact){
  openMatch(q.key,s)
 }else go(qKey(s))
}
D.addEventListener('keydown',e=>{
 if(e.key==='Escape'){quick.hidden=true;kw.blur();if(!sheet.open)activeAtlas?.escape()}
 if(e.key==='/'&&!sheet.open&&!e.target.matches('input,select,textarea')&&!e.metaKey){e.preventDefault();kw.focus()}
})
sheet.onclick=e=>{if(e.target!==sheet)return;const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}
// Reopening a shared realm must honor the explicit ID, even with a stale pre-load snapshot.
// Subsequent Back/Forward navigations still restore the user's scroll, filters and zoom.
const landingState=history.state||{}
navigate(/\/realm\/\d+$/.test(parseRoute())?{...landingState,atlas:null}:landingState)
remember()
