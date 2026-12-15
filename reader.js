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
const firstYear=-3400,lastYear=-1,firstCentury=-34,lastCentury=-1
const indexById=items=>Object.fromEntries(items.map(q=>{
 q.k=q.key[0]
 return [Number(q.key.split('/')[1]),q]
}))
const bucket={p:indexById(people),o:indexById(orgs),r:indexById(periods),e:indexById(events)}, category={p:'人物',o:'组织',r:'地区与时期',e:'历史事件',y:'年份',c:'世纪',l:'地点'}
const atlasYears=Object.keys(GEO).map(Number).sort((a,b)=>a-b)
const studyYear=y=>Boolean(DB.eras[y])
const recordByKey=k=>bucket[k[0]][k.slice(2)]
const hostsOf=e=>(e.hosts||[]).map(recordByKey)
const materials=events.filter(q=>q.through).sort((a,b)=>a.y-b.y)
const chron=events.filter(q=>!q.through).sort((a,b)=>a.y-b.y)
const portraits=['孔子','秦始皇']
const persons=people.slice().sort((a,b)=>(portraits.includes(a.t)?portraits.indexOf(a.t):90)-(portraits.includes(b.t)?portraits.indexOf(b.t):90)||a.y-b.y)
const person=n=>people.find(x=>x.t===n)
let route='',parts=[],timeKey='y/-221',indexKey='index/p',lastY=-221,depth=0,stopMap=null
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
const span=(x,y)=>!y?fy(x)+'年起':x===y?year(x):fy(x)+' — '+fy(y)+' 年'
const fy=y=>(y<0?'前':'')+Math.abs(y),year=y=>fy(y)+'年',full=y=>(y<0?'公元前':'公元')+Math.abs(y)+'年'
const centuries=y=>Math.sign(y)*Math.ceil(Math.abs(y)/100)
const century=n=>fy(n)+'世纪'
const bounds=n=>n>0?[n*100-99,n*100]:[n*100,n*100+99]
const seq=y=>y<0?y:y-1, yearAt=i=>i<0?i:i+1, shift=(y,n)=>yearAt(seq(y)+n)
const overlap=(q,l,h)=>q.y<=h&&(!q.end||q.end>=l)
const atYear=(y,r=0)=>periods.find(q=>q.r===r&&overlap(q,y,y))
const era=y=>DB.eras[y]?(y<=-301?'东周 · ':'西汉 · ')+hanAlias(DB.eras[y]):y===-221?'秦 · 始皇二十六年':atYear(y)?.t||''
const inRange=y=>Number.isInteger(y)&&y>=firstYear&&y<=lastYear
const validC=n=>Number.isInteger(n)&&n>=firstCentury&&n<=lastCentury
const allowedTime=tk=>{
 const [kind,val]=tk.split('/')
 return tk==='bce'||kind==='y'&&inRange(+val)||kind==='c'&&validC(+val)
}
const fullTime=k=>k==='bce'?'前1000—前1年':k[0]==='y'?full(+k.split('/')[1]):century(+k.split('/')[1])
function avatar(p){
 return typeIcon(fieldId(p.fields[0]),'badge '+(p.k==='p'?'round':''))
}
const roleAt=(q,y)=>q.roleByYear?.[y]||q.rolePeriods?.find(([l,h])=>y>=l&&y<=h)?.[2]||q.role
const meta=q=>q.k==='p'?roleAt(q,lastY):q.k==='o'?q.c+' · '+q.role:q.k==='r'?regions[q.r]+' · '+q.c:stampOf(q)+' · '+q.c
const whoRow=(q,compact=false)=>a(q.key,avatar(q)+`<span class="whoText"><b>${q.t}</b><span>${q.fields[0]} · ${q.k==='o'?q.c:roleAt(q,lastY)}</span></span><small>${fieldDate(q)}</small>`+next(),'who'+(compact?' compact':''))
const entryRow=(q,subtext='')=>a(q.key,`<span class="stamp">${q.k==='r'?regions[q.r]:stampOf(q)}</span><span><b>${q.t}</b><small>${subtext||q.c+(q.k==='r'?' · '+yearsOf(q):'')}</small></span>`+next(),'entry')
function followed(qs){return '<div class="chips">'+mapjoin(qs,q=>a(q.key,q.t+next(),'chip'))+'</div>'}
const agg=(list,limit,fn)=>mapjoin(list.slice(0,limit),fn)+(list.length>limit?'<details class="more"><summary>查看更多（'+(list.length-limit)+'）'+icon('down')+'</summary>'+mapjoin(list.slice(limit),fn)+'</details>':'')
const namesIn=(q)=>q.who.map(person).filter(Boolean)
function sourcesHTML(keys){
 const links=[...new Map(keys.flatMap(k=>sources[k]||[]).filter(l=>/^https?:\/\//.test(l[1])).map(l=>[l[1],l])).values()]
 return links.length?article('参考资料与延伸阅读',mapjoin(links,([label,href])=>url(href,label)),'','book','refs'):''
}
const idKey='chronomap.bce:'+location.pathname.replace(/index\.html$/,'')
const canSave=key=>{
 if(typeof key!=='string')return false
 if(allowedTime(key))return true
 if(!/^[lpoer]\/\d+$/.test(key))return false
 const [k,n]=key.split('/')
 return !!bucket[k]?.[n]
}
let saved=[],storage=true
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
 o:{state:['国家','palace','#d1ab6f'],civilization:['区域文化','globe','#8fc2bd'],religion:['宗教组织','star','#d4c77f'],alliance:['军事集团','shield','#da8a76'],gov:['政府机构','institute','#92b2bd'],party:['政治团体','users','#b6a6e2'],academic:['学术组织','science','#79b7df'],trade:['商业组织','trade','#7fc7a5'],international:['国际组织','globe','#80cacb']}
}
Object.assign(paths,{shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM12 3v18',art:'M14 21a9.5 9.5 0 1 1 7-11c1 5-3 5-6 5-2 0-3 1-1 3q2 2 0 3M6 11h1m1-4h1m3-1h1m3 3h1',science:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8m-5 3h1',thought:'M9 18c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zM10 21h4m-2-3v-7l-2-2m2 2 2-2',trade:'M3 11v9h18v-9M2 10l3-6h14l3 6q-2 4-5 0-2 4-5 0-2 4-5 0-3 4-5 0M10 20v-5h4v5'})
const fields={...topics.p,...topics.o},fieldId=label=>Object.keys(fields).find(k=>fields[k][0]===label)
const matchesField=(q,id)=>!id||id===q.k||q.fields.includes(fields[id]?.[0])
const yearsOf=q=>q.dateLabel||(q.period||'')+span(q.y,q.end)
const stampOf=q=>q.through?span(q.y,q.through):(q.approx?'约':'')+year(q.y)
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


const regionalLabel=i=>({3:'欧洲',5:'埃及',6:'美洲'}[i]||regions[i])

// A time window counts only the recorded span (life, reign or attestation) of an entry.
function scopeFor(k,v){
 const tk=k==='bce'?k:(k==='y'&&inRange(+v)||k==='c'&&validC(+v))?k+'/'+Number(v):''
 const [l,h]=!tk?[-Infinity,Infinity]:k==='bce'?[-1000,-1]:k==='c'?bounds(+v):[+v,+v]
 const hit=q=>overlap(q,l,h)
 return {tk,l,h,ps:persons.filter(hit),os:orgs.filter(hit)}
}
const spotFor=(q,y)=>{
 const v=y<=-301&&q.olderSpot||q.spot
 const change=q.siteYears?.find(([l,h])=>l<=y&&y<=h)
 return change?{...v,c:change[2],x:change[3],z:change[4]}:v
}
function scopeSpot(q,s){
 if(q.indirect)return null
 if(!s.c&&q.k==='p'&&q.visits?.[s.y]){const where=bucket.e[q.visits[s.y]];if(where)return {x:where.x,z:where.z,r:where.r,c:where.c,source:where.t}}
 const site=spotFor(q,s.y||s.l)
 if(site&&s.l<=site.to&&s.h>=site.from&&overlap(q,Math.max(s.l,site.from),Math.min(s.h,site.to)))return site
 const e=s.ev.find(e=>q.k==='p'?e.who.includes(q.t):q.events.includes(events.indexOf(e)))
 return e?{c:e.c,x:e.x,z:e.z,r:e.r,source:e.t}:null
}
function scopeNote(kind,sel){
 const states=sel.filter(q=>matchesField(q,'state')).length
 return kind==='p'?'收录 '+sel.length+' 人，按生卒、在位或见载时段筛选。':
  (states===sel.length&&states?'收录 '+states+' 个政体，含诸侯国和城邦。':states?'收录 '+sel.length+' 条，其中 '+states+' 个政体，含诸侯国和城邦。':'当前分类收录 '+sel.length+' 个组织。')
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
  const spot=spotFor(q,l)
  if(!spot||l>spot.to||h<spot.from)return []
  const r=spot.r
  if(!groups.has(r))groups.set(r,[])
  groups.get(r).push(q)
 }
 return groups.size>1?[...groups].sort(([a],[b])=>a-b):[]
}
const regionName=r=>({0:'中国',2:'西亚',5:'埃及',8:'黎凡特',9:'北非西部'}[r]||regionalLabel(r))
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
  s.src='assets/frames/'+y+'.js?v=9.0'
  const done=()=>{s.remove();pendingFrames.delete(y);if(frameStore.has(y))resolve(frameStore.get(y));else reject(Error('地图分期加载失败'))}
  s.onload=s.onerror=done;D.head.append(s)
 })
 pendingFrames.set(y,load);return load
}
// The date on a reconstruction and its display interval are separate. Explicit handovers prevent obsolete labels around turning points.
const handovers=[[-1046,-1001,-1000],[-911,-901,-900],[-770,-751,-750],[-608,-601,-600],[-221,-219,-218],[-209,-207,-210]]
function mapAt(y){
 if(y<atlasYears[0])return 0
 const adjusted=handovers.find(([l,h])=>y>=l&&y<=h)
 if(adjusted)return adjusted[2]
 let i=atlasYears.findIndex(t=>t>y)
 return i<0?atlasYears.at(-1):atlasYears[i-1]
}
const geoWindows=new Map()
for(let t=atlasYears[0];t<=lastYear;t++)if(t){
 const y=mapAt(t)
 if(!geoWindows.has(y))geoWindows.set(y,[t,t])
 geoWindows.get(y)[1]=t
}
const dateContext=s=>s.mill?-221:s.c?Math.min(lastYear,centuries(lastY)===s.n?lastY:s.l+(s.n<0?50:49)):s.y
const atlasColors=['#e2ad54','#7dc1b3','#cb806d','#93aad9','#d49db7','#84b88b','#bd9ada','#d8ce78','#58b8cb','#e18f56','#accfeb']
const powerColor=n=>({'Zhou Dynasty':'#e1ae54','Qin Dynasty':'#dc8a54','Han Dynasty':'#ed996b','Neo-Assyrian Empire':'#67cfc2','New Kingdom of Egypt':'#cb8564','Roman Empire':'#cb735b'}[GEO_NAMES[n]?.[0]]||atlasColors[(Math.imul(n+119,2654435761)>>>8)%atlasColors.length])
const geoSpecial={
 'Qin Dynasty':'秦朝','Egypt':'埃及第二十二王朝','Antigonid Macedonia':'马其顿王国'
}
function titleAt(n,y){
 const [name,zh]=GEO_NAMES[n]
 if(name==='Han Dynasty')return '西汉'
 if(name==='Han'&&y>=-206&&y<0)return '汉国'
 if(name==='Zhou Dynasty')return y<=-771?'西周':'东周'
 if(name==='New Kingdom of Egypt'&&y>=-1069)return y>=-945?'埃及第二十二王朝':'埃及'
 if(name==='Kingdom of Israel'&&y<-930)return '古以色列地区'
 if(name==='Kingdom of Kush'&&y<-760)return '努比亚地区'
 return zh||name
}
const corePlaces={
 '西周':['镐京',108.75,34.21],'东周':['洛邑',112.5,34.7],'西汉':['长安',108.94,34.26],'秦朝':['咸阳',108.8,34.36],'秦国':['关中',108,34.45],
 '新亚述帝国':['亚述城',43.26,35.46],'巴比伦尼亚':['巴比伦',44.42,32.54],'新巴比伦王国':['巴比伦',44.42,32.54],'以色列北国':['撒马利亚',35.19,32.27],'犹大王国':['耶路撒冷',35.22,31.78],'埃及第二十二王朝':['塔尼斯',31.88,30.97],'埃兰':['苏萨',48.26,32.19],'乌拉尔图王国':['图什帕',43.33,38.5],'雅典城邦':['雅典',23.73,37.98],'斯巴达':['斯巴达',22.43,37.08],'马其顿王国':['佩拉',22.52,40.76],'阿契美尼德帝国':['波斯波利斯',52.89,29.94],'塞琉古王朝':['安条克',36.16,36.2],'托勒密王朝':['亚历山大港',29.9,31.2],'孔雀王朝':['华氏城',85.14,25.61],'迦太基':['迦太基',10.32,36.85],'罗马共和国':['罗马',12.48,41.9],'罗马帝国':['罗马',12.48,41.9],'南越国':['番禺',113.25,23.13],'吴国':['姑苏',120.62,31.32],'越国':['会稽',120.58,30.0],'赵国':['邯郸',114.5,36.6],'魏国':['大梁',114.34,34.8],'韩国':['新郑',113.74,34.39],

}
function coreOf(name,y,q){
 if(name==='新亚述帝国'&&y>=-879)return y>=-705?['尼尼微',43.15,36.36]:['尼姆鲁德',43.32,36.1]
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
 const audited=studyYear(at)
 const profiles=s.os.filter(o=>(audited?o.layer:matchesField(o,'state'))&&overlap(o,at,at))
 // In 29–28 BCE the previous reference still separates the transferred Egyptian territory.
 if(at===-29||at===-28){
  const eg=data.find(r=>r[0]===1057)
  if(eg)data=data.map(r=>r[0]===1170?[1170,r[1]+eg[1],...r.slice(2,8),r[8].concat(eg[8])]:r)
 }
 const matched=new Set(),rows=[]
 for(const [id,area,x,z,x0,z0,x1,z1,paths] of data){
  const verified=audited?profiles.find(o=>DB.bindings[id]?.includes(o.key)):null
  if(audited&&!verified)continue
  const name=verified?.t||titleAt(id,at),en=GEO_NAMES[id][0]
  if(!paths.length||!name)continue
  const profile=verified||profiles.find(o=>o.t===name||o.t===geoSpecial[en]||o.mapName===name)
  if(profile)matched.add(profile)
  let path=new Path2D()
  for(const ar of paths){
   path.moveTo(ar[0]/100,-ar[1]/100)
   for(let i=2;i<ar.length;i+=2)path.lineTo(ar[i]/100,-ar[i+1]/100)
   path.closePath()
  }
  const site=profile&&spotFor(profile,at)
  const place=audited&&site?[site.c,site.x,site.z]:coreOf(name,at,profile)
  rows.push(studyPower({id,area,name,en,profile,place,x,z,x0,z0,x1,z1,path,col:powerColor(id),ref,region:geoZone(x,z)},at))
 }
 // A catalogue profile without a contemporary shape can only be shown as a point.
 for(const q of profiles){
  if(matched.has(q)||q.requiresShape)continue
  const site=spotFor(q,at)
  const point=audited&&site?[site.c,site.x,site.z]:coreOf(q.t,at,q)
  if(!point)continue
  const [city,x,z]=point,id=DB.pointOffset+Number(q.key.split('/')[1])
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
function centuryPicker(s,at){
 if(!s.c||s.mill||!studyYear(s.l))return ''
 const counts=Array(100).fill(0)
 for(const e of s.ev) counts[e.y-s.l]++
 return `<details class="centuryPicker" ${typeof innerWidth!=='undefined'&&innerWidth>840?'open':''}><summary><b>逐年查阅</b><span>100 年 · ${s.ev.length} 件纪事</span></summary>
 <div class="yearGrid">${mapjoin(counts,(v,i)=>{
  const y=i+s.l,caption=full(y)+' · '+era(y)+' · '+v+' 件'
  return a('y/'+y,''+(-y),'intensity'+(v>6?3:v>=4?2:v>0?1:0)+(y===at?' currentYear':''),'title="'+caption+'" aria-label="'+caption+'"')
 })}</div><div class="scaleKey"><span>公元前 · 选数字进入该年</span><i></i>1–3<i></i>4–6<i></i>7+ 件</div></details>`
}
function powerList(rows,s,ref,at,popMode=false,profileOnly=false){
 if(!ref)return empty('当前年份无可用疆域资料',a('y/-3400','查看最早参考图 · 前3400年','link'))
 const visible=profileOnly?rows.filter(r=>r.profile):rows
 const shapes=visible.filter(r=>r.path),dots=visible.filter(r=>!r.path),max=Math.max(1,...shapes.map(r=>r.area))
 const populated=rows.filter(r=>r.pop).length,profiles=rows.filter(r=>r.profile).length
 const switcher=populated?'<div class="statSwitch">'+['面积','人口 '+populated].map((v,i)=>'<button data-act="measure:'+i+'" aria-pressed="'+(!!i===popMode)+'">'+v+'</button>').join('')+'</div>':''
 const item=r=>btn('power:'+r.id,`<i style="--p:${r.col}"></i><span><b>${esc(r.name)}${r.profile?'<span class="hasStory" title="有历史专条">'+icon('book')+'</span>':''}</b><small>${esc(r.place?.[0]||r.region)}</small></span><span class="extent">${popMode?(r.pop?popText(r.pop)+'<small>'+year(r.pop.year)+'</small>':'<small>未收录</small>'):r.area?areaNum(r.area):'中心点'}${!popMode&&r.area?'<u style="--p:'+r.col+';--w:'+Math.max(1,100*r.area/max)+'%"></u>':''}</span>${next()}`,'powerRow',r.name+' · '+(popMode?popCaption(r.pop)+' '+popText(r.pop):geoArea(r.area)))
 return `<div class="realmHeader"><div class="frameHead"><b>${year(at)} · 政体与区域</b><small>参考 ${year(ref)}</small>${btn('explain',icon('info')+'读图','learn')}</div>
 ${studyYear(at)?'<div class="studyTotal sampleTop">'+(s.c?'<b>前'+(-at)+'年</b>':a('c/'+centuries(at),century(centuries(at))+next(),'learn'))+'<span>'+shapes.length+' 个轮廓 · '+dots.length+' 处点位</span>'+a('about','口径','learn')+'</div>':`<div class="studyTotal"><div class="statSwitch"><button data-act="profileOnly:0" aria-pressed="`+(!profileOnly)+`">全部 `+rows.length+`</button><button data-act="profileOnly:1" aria-pressed="`+(!!profileOnly)+`" `+(!profiles?"disabled":"")+`>有专条 `+profiles+`</button></div>`+switcher+`</div>`}
 ${popMode?'<div class="metricCaveat">按各条所注年份和口径展示，户籍与估算不宜直接比较。</div>':''}
 <div class="sortNote">${btn('sortP',icon('list')+'按地区','learn')}<span>地点 / 地区</span><span>${popMode?"人口 / 年份":"面积/km²"}</span></div></div>${studyEntry(s)}${centuryPicker(s,at)}<div id="powerList">${shapes.map(item).join('')}${dots.length?'<div class="areaHeader">仅标中心 · 边界缺载</div>'+dots.map(item).join(''):''}</div>`
}
const chartRef='https://github.com/ucmerced-giscenter/cliopatria/releases/tag/v1.2-dev'
const chartBy='https://doi.org/10.1038/s41597-025-04516-9'
function frameNotes(ref){
 const years=geoWindows.get(ref)
 const when=years?'<p>本图取自'+year(ref)+'的复原资料，用于'+span(...years)+'。同一张图可供连续年份参考，政权名称按所选年份校订。资料空白处保留地形。</p>':''
 modal('如何阅读历史疆域',when+`<p>色块代表资料中的政权或历史区域，菱形表示政体中心。列表中的书本图标表示有历史专条。桌面悬停在色块或政体标签上查看速览，手机点按查看详情。图源收录范围仅代表底图记录的年代。放大后显示的海岸线、河湖和地形取自现代地理资料，古代水系可能不同。只有中心点的条目不补画国界。同一政权沿用同一颜色。色块可能相互重叠，面积按参考图中各部分的面积合计后取近似值，不能当作精确国土统计。</p><p>顶部政体数包括参考图中的区域和补充的中心点。人物与事件按所选时段在本站的收录统计。世纪视图选一个代表年份绘图，事件与人物仍按整个世纪查阅。</p><p>本卷使用公元前3400年至前1年的分期资料。图形采用世界尺度简化，地理轮廓与标注均供历史学习参考。</p><div class="external">${url(chartRef,'UC Merced · Aligned Cliopatria v1.2')}${url(chartBy,'Bennett 等 · 数据与方法')}${url('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0 · 中文标注及简化说明见站点文档')}</div>`)
}


// A map reference, a political period and a population observation have distinct dates.
function studyPower(r,at){
 const q=r.profile
 r.at=at
 r.now=q?.events.map(i=>events[i]).filter(e=>!e.through&&e.y===at)||[]
 r.pop=q?.census?.find(p=>at>=p.year&&at<=p.until)
 return r
}
const popText=p=>!p?'未收录':p.n>=1e8?+(p.n/1e8).toFixed(2)+'亿':p.n>=1e4?+(p.n/1e4).toFixed(1)+'万':p.n.toLocaleString('zh-CN')
const popCaption=p=>p?year(p.year)+' · '+p.kind:'人口'
function knownLife(r){
 if(r.profile)return yearsOf(r.profile)
 const dates=GEO_NAMES[r.id]?.slice(2,4)
 return dates?.length===2?'图源收录 '+span(...dates):'起止年未收录'
}
const geoTag=r=>r.path?geoArea(r.area):'仅标中心'
function studyLinks(keys){
 const sourcesByUrl=new Map(keys.flatMap(k=>sources[k]||[]).filter(z=>/^https?:\/\//.test(z[1])).map(z=>[z[1],z]))
 return mapjoin([...sourcesByUrl.values()],([label,href])=>url(href,label))
}
function powerPreview(r){
 const p=r.pop,place=[r.region,r.place?.[0]].filter(Boolean).join(' · ')
 const line=r.now.length?r.now.slice(0,2).map(e=>e.t).join('、'):r.profile?.why
 return `<div class="tipTitle"><b>${esc(r.name)}</b><small>${esc(place)}</small></div>
 <div class="tipYears">${esc(knownLife(r))}</div>
 <div class="tipMetrics"><div><small>${popCaption(p)}</small><strong>${popText(p)}${p?'人':''}</strong></div><div><small>${r.path?year(r.ref)+' · 图示面积':'定位方式'}</small><strong>${geoTag(r)}</strong></div></div>
 ${line?'<div class="tipLine">'+(r.now.length?'当年　':'')+esc(line.split('。')[0])+'</div>':''}
 <div class="tipFoot">${year(r.at)} · 点击查看详情 ${next()}</div>`
}
function activeLink(q,p,at){return !(q?.linksFrom?.[p.t]>at)}
function detailHeading(label,sub=''){
 return `<div class="recordTitle"><b>${label}</b><i></i>${sub?'<span>'+sub+'</span>':''}</div>`
}
function takeRows(items,limit,unit,render){
 const visible=items.slice(0,limit).map(render).join('')
 return items.length<=limit?visible:visible+'<details class="morePeople"><summary>展开其余 '+(items.length-limit)+' '+unit+'</summary>'+items.slice(limit).map(render).join('')+'</details>'
}
function peopleCards(list,at){
 return takeRows(list,5,'人',p=>{
  const field=fieldId(p.fields[0])
  const role=roleAt(p,at).split('·').at(-1)
  const date=p.continues?fy(p.y)+'年起':yearsOf(p).replaceAll(' ','')
  return a(p.key,`${field?typeIcon(field):icon('users')}<b>${esc(p.t)}</b><span>${esc(role)}</span><time>${esc(date)}</time>${next()}`,'recordPerson studyPerson','title="'+esc(p.d)+'"')
 })
}
function eventStrip(list,oneYear=false){
 return takeRows(list,5,'件',e=>a(e.key,'<time>'+(oneYear&&!e.approx?icon('pin'):stampOf(e))+'</time><b>'+esc(e.t)+'</b><small>'+esc(e.c)+'</small>'+next(),'recordEvent relatedRow'))
}
function recordMetric(sym,attr,value,caption,cls){
 return `<div class="datum ${cls}"><small>${icon(sym)}${attr}</small><strong>${value}</strong><span>${caption}</span></div>`
}
function readingPanel(s,r){
 const material=DB.readings.filter(q=>q.window[0]<=s.h&&q.window[1]>=s.l&&(!r||q.mapContext?.includes(r.id)))
 if(!material.length)return ''
 return detailHeading(r?'相关史料':'这一时期的世界', '考古与文献')+material.map(q=>{
  const [from,to]=q.time, dates='约'+span(from,to)
  const persons=mapjoin(q.people||[],([name,a,b,period,d])=>'<p><b>'+esc(name)+'</b> · '+esc(period)+span(a,b)+'　'+esc(d)+'</p>')
  return `<div class="readingNote"><b>${esc(q.title)}</b><small>${esc(q.place)} · ${dates}</small><p>${esc(q.text)}</p>${persons}<p class="evidenceNote">${esc(q.limit)}</p>${url(q.source[1],q.source[0])}</div>`
 }).join('')
}
function recordTimeline(q,eventsForPower,s,at){
 // Currently listed linked events already appear in the selected-year section.
 const rows=historyRows(q,eventsForPower).filter(t=>!t.key||t.y<s.l||t.y>s.h)
 if(!rows.length)return ''
 const show=t=>`<div class="historyRow">${a('y/'+t.y,(t.approx?'约':'')+year(t.y),'yearJump','title="查看'+year(t.y)+'地图"')}${t.key?a(t.key,esc(t.text)+next()):'<span>'+esc(t.text)+'</span>'}</div>`
 const fold=(part,title)=>part.length?'<details class="morePeople"><summary>'+title+' '+part.length+' 条</summary>'+mapjoin(part,show)+'</details>':''
 const pivot=rows.filter(t=>t.y<at).length
 const start=Math.max(0,Math.min(pivot-2,rows.length-5))
 return detailHeading('沿革与相关事件','点年份看地图')+fold(rows.slice(0,start),'更早')+mapjoin(rows.slice(start,start+5),show)+fold(rows.slice(start+5),'更晚')
}
function powerFacts(r,s,ref,at,hot){
 const q=r.profile,p=r.pop,linked=q?listed(q).filter(e=>!e.through):[],people=q?namesIn(q):[]
 const local=hot.filter(e=>!linked.includes(e))
 const active=people.filter(person=>overlap(person,s.l,s.h)&&activeLink(q,person,s.h))
 const now=linked.filter(e=>e.y>=s.l&&e.y<=s.h)
 const other=people.filter(p=>!active.includes(p))
 const related=(q?.also||[]).map(id=>bucket.o[id.split('/')[1]]).filter(k=>k&&overlap(k,s.l,s.h))
 const peers=q?chron.filter(e=>overlap(q,e.y,e.y)&&!linked.includes(e)&&!local.includes(e))
  .sort((a,b)=>Math.abs(a.y-at)-Math.abs(b.y-at)).slice(0,4).sort((a,b)=>a.y-b.y):[]
 const notes=r.path?year(ref)+'参考图 · 用于'+span(...geoWindows.get(ref))+'。图示面积为近似值，可能含重叠区域。':'缺少独立疆域轮廓，仅标注代表地点。'
 const metric=(p?recordMetric('globe',p.kind,popText(p)+'人',year(p.year),'population'):'')+
  recordMetric('layers',r.area?'图示面积':'图示方式',r.area?areaNum(r.area)+' km²':'中心点',r.area?year(ref)+'参考图':'无轮廓','area')+
  recordMetric('book','事件',now.length,s.c?'本期收录':'本年收录','story')+
  recordMetric('users','人物',active.length,'同期收录','personCount')
 const hero=`<div class="countryTop">
  <div class="insetBar">${icon('palace')}<span>${esc(r.region)} · ${year(at)}${q?' · '+esc(q.role):''}</span>${btn('focusPower',icon('target')+'聚焦','learn')}${q?bookmark(q.key):''}${ic('share:'+s.tk+'/realm/'+r.id,'share','分享政体')}${ic('dismiss','x','返回列表')}</div>
  <div class="powerTitle" style="--p:${r.col}"><h2>${esc(r.name)}${r.place?'<small>'+icon('pin')+esc(r.place[0])+'</small>':''}</h2><div>${esc(knownLife(r))}</div></div>
 </div>`
 const summary=q?`<div class="recordIntro">${detailHeading('概况',esc(q.c))}<p>${esc(q.d)}</p>${q.record?'<p>'+esc(q.record)+'</p>':''}${detailHeading('历史作用')}<p>${esc(q.why)}</p></div>`:
  `<div class="recordGeo">${detailHeading('地图记录',esc(r.en||r.name))}<p>图源年代仅表示收录范围，政体沿革仍待考证。</p></div>`
 return `${hero}
 <div class="datumGrid${p?' withPop':''}">${metric}</div>
 ${now.length?detailHeading(s.c?'时段内事件':'当年事件',fullTime(s.tk)+' · '+now.length+' 件')+eventStrip(now,!s.c):''}
 ${summary}${q?materialList(s,q)+exhibits(s,q):''}${readingPanel(s,r)}
 ${related.length?detailHeading('关联政体与组织','同期 · 含往来与对手')+'<div class="assoc">'+mapjoin(related,k=>a(k.key,esc(k.t)+next(),'learn'))+'</div>':''}
 ${active.length?detailHeading('同期人物',active.length+' 人')+peopleCards(active,at):''}
 ${q?recordTimeline(q,linked,s,at):''}
 ${other.length?detailHeading('其他时期人物',other.length+' 人')+peopleCards(other,at):''}
 ${local.length?detailHeading('同地事件','按轮廓内地点选取')+eventStrip(local):''}
 ${peers.length?detailHeading('同期世界','仅作年代对照')+eventStrip(peers):''}
 ${studyYear(at)&&q?.noDirect?'<p class="scopeNote">本世纪暂缺可单独系年的关联事件。</p>':''}
 ${compareGroups(q)}
 ${q?detailHeading('参考资料',btn('poster:'+q.key,icon('save')+'存图','learn'))+'<div class="recordSources">'+studyLinks(q.s)+'</div>':''}
 <div class="refDetail">${icon('layers')}<span>${q?.windowOnly?'收录区间仅限本世纪，非建国、灭亡年。':''}${notes}${p?'':'本期人口未收录。'}</span></div><div class="refLinks">${r.path?url(chartRef,'疆域来源'):'中心点示意'}${btn('explain','读图说明','learn')}</div>`
}

function compareGroups(q){
 return mapjoin(q?.topics||[],topic=>detailHeading(esc(topic.t),'同题对读')+'<p>'+esc(topic.d)+'</p><div class="assoc">'+mapjoin(topic.see,k=>a(k,esc(bucket.o[k.split('/')[1]].t)+next(),'learn'))+'</div>')
}


function near(y,kind='y'){
 const [l,h]=kind==='c'?bounds(y):[y,y],before=chron.filter(q=>q.y<l).slice(-2),after=chron.filter(q=>q.y>h).slice(0,2)
 const all=[...before,...after]
 return all.length?article('前后大事',mapjoin(all,q=>entryRow(q,q.c+(q.approx?'　·　约年':'　·　'+(q.y<l?'此前 ':'此后 ')+Math.abs(seq(q.y)-seq(q.y<l?l:h))+' 年'))),a('events','事件索引'+next(),'link'),'clock'):''
}
function artR(q){
 if(!q)return ''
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
 modal(what,`<form id="jumpForm" class="jumpForm"><input id="age" maxlength="26" required placeholder="输入前221、秦始皇二十六年或前3世纪" aria-label="年份或世纪" enterkeyhint="go"><button class="primary">前往</button></form>
 <p id="hint" class="muted">公元前 3400 年至前 1 年。直接输入数字按公元前查询。</p>
 <div class="chips">${a('c/-1','前1世纪 · 汉与罗马','chip')+a('c/-4','前4世纪 · 战国','chip')+a('bce',icon('globe')+'公元前 1000 年至前 1 年 · 十个世纪'+next(),'chip')}</div><h3>常用年份</h3><div class="chips">${[-3400,-3000,-2000,-1200,-900,-551,-221,-49,-27,-1].map(y=>a('y/'+y,year(y),'chip')).join('')}</div>
 <h3>按世纪查阅</h3><div class="centGrid">${Array.from({length:34},(_,i)=>firstCentury+i).map(v=>a('c/'+v,century(v),'chip')).join('')}</div>`)
 $('#age').focus()
 $('#jumpForm').onsubmit=e=>{e.preventDefault();const key=parseTime($('#age').value);if(key)go(key);else $('#hint').textContent='仅支持公元前 3400 年至前 1 年，或前 34 至前 1 世纪。'}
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
 const y=mill?-221:c?(centuries(lastY)===n?lastY:Math.min(lastYear,l+(n<0?50:49))):n
 return {mill,c,n,l,h,y,t,tk:mill?'bce':t+'/'+n,ev,places,groups,ps,os,eraNotes:materials.filter(e=>e.y<=h&&e.through>=l)}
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
  if(!within(v))return '<span class="beat off" aria-hidden="true"></span>'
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
 return `<article class="frontEvent">
 <div class="frontTitle"><span>${kind}</span>${btn('locate:'+q.key,icon('pin')+q.c,'atPin','地图查看'+q.c)}<div>${bookmark(q.key)+ic('share:'+q.key,'share','分享该事件')}</div></div>
 <h2>${a(q.key,q.t)}</h2><p>${q.d} ${a(q.key,'详情与意义'+next(),'learn')}</p>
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
 return readingPanel(s)+(bce&&c?centuryDigest(s):'')+eventBlock+(bce&&!c&&!ev.length?onboard+peeps+entities+notes:middle)+(bce&&!c?centuryDigest(s):'')
}
function atlasPart(s,mode,facet=''){
 if(mode==='start')return overview(s)
 const {ev,n,tk,c,l,h,ps,os}=s
 if(mode==='events'&&studyYear(l)&&!s.mill)return studyBrowse(s)
 if(mode==='events'){
  const options=regions.map((r,i)=>ev.some(q=>q.r===i)?'<option value="'+i+'">'+(h<0?regionalLabel(i):r)+'</option>':'').join('')
  return heading(s.mill?'前千年大事':c?'世纪大事':'本年大事',ev.length&&c?'<select id="regionFilter" aria-label="按地区筛选事件"><option value="">全部地区</option>'+areaOptions(s)+options+'</select>':a('events','事件索引'+next(),'learn'),'book')+(ev.length?'<div class="atlasNews">'+mapjoin(ev,e=>`<div data-r="${e.r}">${chartRow(e,null,c?"":"sameYear")}${a(e.key,e.d,'newsNote')}</div>`)+'</div>':empty('暂无事件专条')+readingPanel(s))+(s.mill?'':milestonesIn(l,h,ev)+near(n,s.t))
 }
 const people=mode==='people',arr=people?ps:os,k=people?'p':'o'
 const sel=arr.filter(q=>matchesField(q,facet)),spots=sel.map(q=>scopeSpot(q,s)),onMap=spots.filter(Boolean).length
 const note='<div class="scopeNote">'+scopeNote(k,sel)+'<br>'+(onMap?'地图按代表地点聚合，已定位 '+onMap+' / '+sel.length+'。':'当前没有可定位的记录。')+'</div>'
 return heading(people?(c?'人物':'同期人物'):'组织与政权',a('index/'+(facet||k)+'/'+tk,'打开名录'+next(),'learn'),people?'users':'institute')+(arr.length?facets(k,arr,facet,'',true)+note+groupedList(sel,tk,rows=>rows.map(q=>rosterRow(q,scopeSpot(q,s))).join('')):empty('此时段暂无收录')+a('index/'+k,'浏览完整名录'+next(),'link'))
}
function atlasPanel(s){
 const labels=[['powers','政体',''],['events','事件',s.ev.length],['people','人物',s.ps.length],['orgs','组织',s.os.length],['start','沿革','']]
 return `<aside class="inspector" aria-label="年代资料">
 <div class="panelTabs">${labels.map(([k,t,v])=>btn('switch:'+k,t+(k==='powers'?'<small class="trayCount">…</small>':v!==''?'<small>'+v+'</small>':''),k==='powers'?'isOn':'')).join('')}</div>
 <div id="panelBody">
 <div id="inset" hidden></div><div id="chapter"><div class="loadingP">正在读取疆域资料…</div></div>
 <div class="atlasEnd">${bookmark(s.tk,true)+btn('share',icon('share')+'分享','plain')+(!s.c&&s.ev.length?btn('poster',icon('save')+'存图','plain'):'')+a('about','来源说明','link')}</div>
 </div></aside>`
}
function timeView(t,n,political=false){
 const s=stageOf(t,n)
 const quickArea=['世界','东亚','南亚','西亚','欧洲','非洲','美洲','欧亚非'].map((t,i)=>btn('region:'+i,t)).join('')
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



// A dated event has a year. A material or object has an interval of attribution.
function studyEntry(s){
 if(s.mill||!studyYear(s.l))return ''
 const approx=s.ev.filter(e=>e.approx).length, n=centuries(s.l)
 return (s.c?trailBar(s):parallelYears(s))+'<div class="studyEntry">'+(s.c?a('c/'+(n===-1?-4:-1),n===-1?'前4世纪 · 变法与合纵':'前1世纪 · 汉与罗马','ageTab'):a('c/'+n+'/events','世纪纪事','ageTab'))+btn('switch:events','纪年 '+(s.ev.length-approx)+'　约年 '+approx+next(),'learn')+'</div>'
}
function materialList(s,host){
 const records=host?listed(host).filter(e=>e.through):s.eraNotes
 if(!records.length)return ''
 return '<details class="materials"><summary>分期材料 · '+records.length+'　<small>不计入单年事件</small></summary>'+mapjoin(records,q=>a(q.key,'<span>'+esc(q.t)+'<small>'+stampOf(q)+' · '+esc(q.c)+'</small></span>'+next()))+'</details>'
}
function exhibits(s,host){
 const items=(DB.collection||[]).filter(o=>o.l<=s.h&&o.h>=s.l&&(!host||o.links.includes(host.key)))
 if(!items.length)return ''
 return '<section class="exhibits">'+detailHeading('同期实物',items.length+' 件 · 点图细看')+'<div>'+mapjoin(items,o=>btn('object:'+o.id,'<img loading="lazy" alt="" src="assets/objects/'+o.id+'.jpg"><b>'+esc(o.name)+'</b><small>'+esc(o.region)+' · '+esc(o.media)+'</small>','artifact'))+'</div></section>'
}
function showObject(id){
 const o=DB.collection.find(o=>String(o.id)===id)
 if(!o)return
 modal(o.name,'<div class="objectCard"><img src="assets/objects/'+o.id+'.jpg" alt="'+esc(o.name)+'"><h3>'+esc(o.region)+'　·　'+esc(o.media)+'</h3><p>'+esc(o.text)+'</p><p class="muted">馆藏断代　'+esc(o.date)+'<br>实物仅作同期对读，无法据此确定具体制作年份。</p>'+followed(o.links.map(recordByKey))+'<div class="external">'+url(o.url,'克利夫兰艺术博物馆 · '+o.number+' · CC0')+'</div></div>')
}
function studyBrowse(s){
 const by=(k)=>[...new Set(s.ev.map(e=>e[k]).filter(x=>x!==undefined&&x!==''))].sort((a,b)=>s.ev.filter(e=>e[k]===b).length-s.ev.filter(e=>e[k]===a).length)
 const options=(k,f)=>mapjoin(by(k),v=>'<option value="'+esc(v)+'">'+esc(f(v))+' · '+s.ev.filter(e=>e[k]===v).length+'</option>')
 const decades=s.c?'<div class="decade">'+['全部',...Array.from({length:10},(_,i)=>String(-s.l-i*10))].map((v,i)=>'<button data-period="'+(i-1)+'" aria-pressed="'+(!i)+'" title="'+(i?span(s.l+10*(i-1),s.l+10*i-1):'整个世纪')+'">'+v+'</button>').join('')+'</div>':''
 return (s.c?trailBar(s):'')+'<section class="studyFilter">'+decades+'<div class="filterFields"><select id="whereStudy" aria-label="地区"><option value="">全部地区</option>'+options('r',regionalLabel)+'</select><select id="topicStudy" aria-label="主题"><option value="">全部主题</option>'+options('theme',x=>x)+'</select><button id="resetStudy">重置</button></div><div class="filterStats" aria-live="polite"></div></section><div id="studyFeed"></div>'+parallelYears(s)+materialList(s)+exhibits(s)+(!s.c?near(s.n,s.t):'')
}
function wireStudy(s,onFilter,initial){
 let decade=initial?.decade??-1,track=initial?.track??-1
 const where=$('#whereStudy'),topic=$('#topicStudy'),feed=$('#studyFeed')
 if(initial){where.value=initial.area||'';topic.value=initial.theme||''}
 function update(){
  const area=where.value,theme=topic.value
  const routeInfo=DB.trails[track]
  const test=e=>(!routeInfo||routeInfo.items.includes(e.key))&&(decade<0||Math.floor((e.y-s.l)/10)===decade)&&(!area||e.r===+area)&&(!theme||e.theme===theme)
  const list=(routeInfo?routeInfo.items.map(recordByKey):s.ev).filter(test),approx=list.filter(q=>q.approx).length,periods=list.filter(q=>q.through).length
  for(let b of $$('.decade button'))b.setAttribute('aria-pressed',String(+b.dataset.period===decade))
  $('.filterStats').textContent=(decade<0?fullTime(s.tk):span(s.l+decade*10,s.l+decade*10+9))+'　·　纪年 '+(list.length-approx-periods)+'　约年 '+approx+(periods?'　分期 '+periods:'')
  let previous=0
  for(const b of $$('.trailBar a'))b.classList.toggle('chosen',b.hash.endsWith('/'+track))
  feed.innerHTML=(routeInfo?'<section class="focusText"><b>'+esc(routeInfo.title)+'</b><p>'+esc(routeInfo.intro)+'</p></section>':'')+mapjoin(list,e=>{
   let label=!e.through&&previous!==e.y&&s.c?a('y/'+e.y+'/events','<b>'+year(e.y)+'</b> '+esc(era(e.y))+next(),'studyDate'):''
   previous=e.through?0:e.y
   return label+'<article data-row="'+e.key+'">'+btn('locate:'+e.key,icon('pin'),'pointAction','定位'+e.c)+a(e.key,'<b>'+(e.through?'<em>'+stampOf(e)+'</em>':e.approx?'<em>约</em>':'')+esc(e.t)+'</b><small>'+esc([e.c,e.theme,e.who.slice(0,3).join('、')].filter(Boolean).join(' · '))+'</small><p>'+esc(e.d)+'</p>')+'</article>'
  })||empty('没有符合条件的事件','可重置筛选，或查看下方分期材料。')
  onFilter(test,list[0],{area,theme,decade,track})
 }
 where.onchange=topic.onchange=update
 for(const el of $$('.decade button'))el.onclick=()=>{decade=+el.dataset.period;update()}
 $('#resetStudy').onclick=()=>{where.value=topic.value='';decade=-1;track=-1;update()}
 update()
}
function trailBar(s){
 const links=DB.trails.map((t,i)=>t.c===s.n?a(s.tk+'/events/'+i,esc(t.short),'','title="'+esc(t.title)+'"'):'').join('')
 return links?'<div class="trailBar">'+links+'</div>':''
}
function relatedTrails(q){
 return mapjoin(q.trail||[],i=>{
  const tr=DB.trails[i]
  return article(esc(tr.title),'<p>'+esc(tr.intro)+'</p><div class="tl">'+mapjoin(tr.items.map(recordByKey),r=>a(r.key,'<time>'+stampOf(r)+'</time><span>'+esc(r.t)+'</span>'+next(),q===r?'here':''))+'</div>',a('c/'+tr.c+'/events/'+i,'分布'+next(),'learn'))
 })
}
function parallelYears(s){
 if(s.c||!studyYear(s.y))return ''
 const columns=DB.clockRows[s.y],links=columns?'zhou4':'han'+(s.y<=-87?6:s.y<=-74?7:s.y<=-49?8:s.y<=-33?9:s.y<=-7?10:11)
 const cell=columns?'<div class="yearPairs">'+mapjoin(columns,([name,term,key])=>a('y/'+s.y+'/realm/'+recordByKey(key).geoId,'<b>'+name+'</b>'+term))+'</div>':''
 const desc=columns?'按《六国年表》所列各国在位年次对读。与后世考订的魏、齐等国年代有出入。点国名看疆域。':'按《汉书》本纪排列。年号按史书纪年对应，古历年首与今天的元旦不同。'
 const source=sources[links]?.[0]
 return '<details class="parallelYears"><summary>'+esc(era(s.y))+'<small>'+(columns?'周与七国纪年':'本纪出处')+'</small></summary>'+cell+'<p>'+desc+'</p>'+(source?url(source[1],source[0]):'')+'</details>'
}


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
const dateAliases={'秦始皇二十六年':-221,'始皇二十六年':-221}
const hanAlias=s=>s.replaceAll('漢','汉').replaceAll('鳳','凤').replaceAll('後','后').replaceAll('節','节').replaceAll('黃','黄').replaceAll('龍','龙').replaceAll('壽','寿').replaceAll('寧','宁').replaceAll('陽','阳').replaceAll('鴻','鸿').replaceAll('綏','绥').replaceAll('鳳','凤')
for(const [y,label] of Object.entries(DB.eras)){
 for(const t of [label,hanAlias(label)])for(const p of (+y<=-301?['','东周','東周']:['','西汉','汉']))dateAliases[p+t]=Number(y)
}
const outOfVolume=s=>/^(?:公元(?!前)|ad|ce)第?[一二三四五六七八九十百千〇零0-9]|^\d+(?:ad|ce)$/.test(norm(s))
function parseTime(s){
 const word=norm(s).replace(/[−–]/g,'-')
 if(/^(?:(?:公元)?前1000年?[~至到—-](?:公元)?前1年?|公元前一千年间|公元前千年)$/.test(word))return 'bce'
 if(Object.hasOwn(dateAliases,word))return 'y/'+dateAliases[word]
 if(outOfVolume(word))return ''
 const a=word.match(/^(?:公元前|前|-|bce?)?第?([0-9一二三四五六七八九十百千零两〇]+)(年|世纪)?(?:bce?)?$/)
 if(!a)return ''
 const n=-numeral(a[1])
 return a[2]==='世纪'?(validC(n)?'c/'+n:''):(inRange(n)?'y/'+n:'')
}
const invalidTime=s=>zeroDate(s)||outOfVolume(s)||/^(?:(?:公元)?前|-|bce?)?第?\d+(?:年|世纪)?(?:bce?)?$/.test(norm(s))&&!parseTime(s)
const locationAliases={'长安':'西安','洛阳':'洛邑','长安城':'西安'}
const similar={丝绸之路:'丝路',丝路:'丝绸之路',汉高祖:'刘邦'}
const placeItems=locations.map(([y,end,t,x,z],i)=>({key:'l/'+DB.placeKeys[t],k:'l',y,end,t,x,z,d:'地图地名',alias:locationAliases[t]||''}))
for(const row of [...periods,...events])if(!placeItems.some(q=>q.t===row.c))placeItems.push({key:'l/'+DB.placeKeys[row.c],k:'l',t:row.c,x:row.x,z:row.z,y:row.y,end:row.end||row.y,d:'地图地名',alias:locationAliases[row.c]||''})
bucket.l=indexById(placeItems)
// Validate saved links only once place records also have stable keys.
try{
 const v=JSON.parse(localStorage.getItem(idKey)||'[]')
 saved=Array.isArray(v)?[...new Set(v.filter(canSave))]:[]
}catch{storage=false}
const allEntries=[...people,...orgs,...chron,...materials,...periods,...placeItems]
for(let q of allEntries){
 q.matchTitle=norm(q.t)
 q.aliasList=(q.alias||'').split(' ').filter(Boolean).map(norm)
 q.hay=norm([q.t,q.c,q.role,q.alias,q.d,q.why,regions[q.r],q.note,q.theme,q.reading?.title,q.reading?.body?.join(" "),q.fields?.join(' '),...(q.who||[]),...(q.milestones||[]).map(t=>t[1])].join(' '))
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
 if(invalidTime(s))return {tk:'',pure:'',results:[]}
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
  if(tk&&(q.k==='l'&&!text||!overlap({...q,end:q.k==='e'?q.through||q.y:q.end},l,h)))continue
  let rank=tokens.length?Math.min(...tokens.map(w=>Math.max(relevance(q,w),Object.hasOwn(similar,w)?relevance(q,similar[w])-12:0))):({e:95,p:80,o:65,r:50,l:40})[q.k]
  if(tokens.length>1)rank=Math.max(rank,relevance(q,norm(text)))
  if(rank>0&&(tokens.length||tk))results.push({q,rank})
 }
 results.sort((a,b)=>b.rank-a.rank)
 return {tk,pure,results:results.map(x=>x.q)}
}
const qKey=text=>'q/'+encodeURIComponent(text)
const termFor=s=>{try{return decodeURIComponent(s||'').slice(0,60)}catch{return ''}}
const onlineButton=s=>a('about',icon('book')+'查阅收录说明','outline')
function resultRow(q){
 return a(q.key,tag(category[q.k])+`<span><b>${q.t}</b><small>${q.k==='l'?'查看地点与相关条目':meta(q)+(q.k==='e'?'':' · '+yearsOf(q))}</small></span>`+next(),'result')
}
function timeResult(k){
 return k?a(k,icon('calendar')+'<b>查看'+fullTime(k)+'</b>'+next(),'result timeResult'):''
}
function suggest(){
 let s=kw.value.trim(),opts=lookup(s)
 if(invalidTime(s)){
  quick.innerHTML=empty('仅收录公元前 3400 年至前 1 年','直接输入 221 即可查询公元前 221 年。')+timeResult('y/-3400')+timeResult('y/-1')
  quick.hidden=false;return
 }
 if(parts[0]==='index'){
  const candidates=directoryItems.filter(q=>!s||relevance(q,norm(s))>0)
  $('#directoryRows').innerHTML=dirResults(candidates.filter(p=>p.k==='p'),candidates.filter(p=>p.k==='o'),s)
  if(!s){quick.hidden=true;return}
  quick.innerHTML=btn('onlyList',icon('users')+'在当前名录查看 '+candidates.length+' 项','allResults')+timeResult(opts.tk)+mapjoin(opts.results.slice(0,3),resultRow)+a(qKey(s),'全站搜索“'+esc(s)+'”','allResults')
  quick.hidden=false;return
 }
 if(!s)quick.innerHTML=`<div class="suggestions"><h3>查年代</h3><div class="chips">${a('bce','公元前千年','chip')}${[-3400,-900,-221,-1].map(y=>a('y/'+y,year(y),'chip')).join('')}${a('c/-3','前3世纪','chip')}</div><h3>查人物、事件或组织</h3><div class="chips">${['秦始皇','孔子','西周','罗马共和国','亚历山大'].map(q=>a(qKey(q),q,'chip')).join('')}</div></div>`
 else quick.innerHTML=timeResult(opts.tk)+mapjoin((activeAtlas?.findPower(s)||[]).slice(0,2),r=>a(r.link,tag('地图')+'<span><b>'+esc(r.name)+'</b><small>'+esc(r.place?.[0]||r.region)+' · '+geoArea(r.area)+'</small></span>'+next(),'result'))+mapjoin(opts.results.slice(0,5),resultRow)+a(qKey(s),opts.results.length?'查看所有结果（'+opts.results.length+'）':'站内暂无专条，查看其他查阅方式','allResults')
 quick.hidden=false
}
function searchView(term,type){
 const {tk,results}=lookup(term),ks=['e','p','o','r','l'].filter(k=>results.some(q=>q.k===k))
 let list=ks.includes(type)?results.filter(q=>q.k===type):results
 const tabs=ks.length?'<div class="chips">'+['all',...ks].map(k=>a(qKey(term)+'/'+k,k==='all'?'全部':category[k],(k===(type||'all')?'active ':'')+'chip')).join('')+'</div>':''
 const no=empty('站内暂未找到相符条目','可试用简短的名称、古今地名或年份。搜索“前221 秦朝”可以限定时间。')
 return '<div class="reading">'+backLink(timeKey,'返回地图')+'<div class="pageHead"><h1>搜索“'+esc(term)+'”</h1></div>'+tabs+article('站内结果 <em>'+list.length+'</em>',timeResult(tk)+(list.length?agg(list,30,resultRow):no)) +onlinePanel(term)+'</div>'
}
function onlinePanel(term){
 return article('延伸阅读',url('https://zh.wikipedia.org/w/index.php?search='+encodeURIComponent(term),'站外检索 · '+term),'','globe')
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
 return `<div class="reading">${backLink('c/-1','首页')}<h1>关于全时空世界地图</h1>
 ${article('公元前 1 世纪 · 汉与罗马','<div class="chips">'+a('c/-1','整个世纪','chip')+a('y/-44/realm/1170','前44 · 罗马共和国','chip')+a('y/-60/realm/482','前60 · 西汉','chip')+a('y/-31/realm/1057','前31 · 埃及','chip')+'</div><p>本世纪覆盖前100年到前1年，资料以汉朝和罗马为多。缺少单年证据的地区单列背景，约年条目不作为确切纪年。可搜“河平三年”或“前26”。点年份查当年，切世纪看百年名录。世纪视图的疆域只代表顶部显示的参考年份。国家、政治联盟、城邦群及考古文化分开标识。</p><p>“本世纪收录”表示可查时段。人物按生卒、在位或有据的活动期收录。地点可为所涉事件、都城或代表性区域，不能推出逐年行踪。图源沿用时遇到有据的政权更替，会单独切换或停止绘制。没有可靠轮廓时仅标点。</p><p>罗马内战期间将各派范围合并展示，前30年埃及标作易手当年的托勒密范围。前29年至前28年并入罗马。前27年切换到帝国条目。地名与人名的外文索引用 Wikidata 辅助消歧，史实依据列在各条末尾。</p>')}
 ${article('公元前 4 世纪 · 战国与地中海','<div class="chips">'+a('c/-4','整个世纪','chip')+a('y/-356/realm/1071','前356 · 秦国','chip')+a('y/-338/events','前338 · 各地纪事','chip')+'</div><p>前400年至前301年。打开年份页即可对读周王室和战国七国的纪年。专题按时间列出变法、合纵连横和马其顿东征。继业者管区使用原图所标的控制分区，不代表这些地区当时都是独立国家。</p><p>两个世纪均把分期材料与单年纪事分开。实物图来自克利夫兰艺术博物馆开放馆藏，点图查看断代和出处。分期材料的上下限往往是本站检索区间，并非起止日期。</p>')}
 ${article('公元前 3400 年至前 1 年','<p>点击左上角年份可切换年份或世纪。搜索“221”或“前221”都能到达公元前 221 年。还可搜索“前3世纪”“孔子”“西汉”或“前221 秦朝”。</p><p>点击地图色块、标签或政体列表可在原处阅读资料。手机竖屏从欧亚非开始，点“世界”查看全球。点地图上的政体可看半屏详情，上拉底栏查看完整资料，下滑收起。地图支持双指缩放。收藏仅保存在当前浏览器。</p>')}
 ${article('怎样理解年代','<p>本卷共有 34 个世纪。公元前 3 世纪为前 300 年至前 201 年。世纪视图按代表年份绘图，各栏统计整个世纪内的收录。约年记录和考古分期不能当作确切的单年事件。延续到卷外的人物与政体只列卷内经历。</p><p>本卷收录 '+chron.length+' 条事件、'+materials.length+' 条分期材料、'+people.length+' 位人物、'+orgs.length+' 个组织或政体，另有 '+DB.readings.length+' 条早期史料。没有记录的地方仍待补充。同一时代或同地出现不表示直接参与。</p>')}
 ${article('地图与史料','<p>历史疆域取自 Aligned Cliopatria v1.2，使用 '+atlasYears.length+' 张公元前分期图。参考图可供连续年份使用，图示面积为近似值。菱形只标代表地点，留白表示本图未绘制。人口仅在有相应证据时列出。底图用现代地形、海岸和水系作地理参照。</p><div class="external">'+url('https://www.naturalearthdata.com/','Natural Earth · 地形与水系')+url(chartRef,'UC Merced · Aligned Cliopatria v1.2')+url(chartBy,'Bennett 等 · 数据和方法')+url('https://creativecommons.org/licenses/by/4.0/','疆域数据 · CC BY 4.0')+url('./LICENSES/OFL.txt','题字 Ma Shan Zheng · SIL OFL 1.1')+'</div>')}
 </div>`
}
function listed(q){
 return q.k==='p'?(q.eventKeys||[]).map(recordByKey):q.k==='o'?q.events.map(i=>events[i]).sort((a,b)=>a.y-b.y):q.k==='r'?chron.filter(e=>e.r===q.r&&overlap(q,e.y,e.y)):chron.filter(e=>[e.c,e.t,e.d].join('').includes(q.t))
}
function historyRows(q,l){
 const p=q.k==='p'
 const bio=[...q.milestones.filter(([y,text])=>!l.some(e=>e.y===y&&(e.t.includes(text)||text.includes(e.t)))).map(([y,text])=>({y,text})),...l.map(e=>({y:e.y,text:e.t,key:e.key,approx:e.approx}))]
 if(!q.period&&!bio.some(n=>n.y===q.y))bio.push({y:q.y,text:p?'出生':'收录阶段开始'})
 if(!q.continues&&!q.period&&q.end&&!bio.some(n=>n.y===q.end))bio.push({y:q.end,text:p?'逝世':'收录阶段结束'})
 if(q.period?.startsWith('在位')){
  for(const [y,text] of [[q.y,'在位纪年开始'],[q.end,'在位纪年结束']])if(y&&!bio.some(e=>e.y===y))bio.push({y,text,approx:q.period.includes('约')})
 }
 if(!bio.length&&q.period?.includes('见'))bio.push({y:q.y,text:'见于相关记载',approx:q.period.includes('约')})
 bio.sort((a,b)=>a.y-b.y)
 return bio
}
function entity(q){
 const p=q.k==='p',l=listed(q).filter(e=>!e.through),ctxt=chron.filter(e=>overlap(q,e.y,e.y)&&!l.includes(e)), org=p?orgs.filter(o=>o.who.includes(q.t)):(q.also||[]).map(t=>bucket.o[t.split('/')[1]]), related=p?[]:namesIn(q)
 const bio=historyRows(q,l)
 const [,,k,v]=indexKey.split('/'),scope=scopeFor(k,v),s=scope.tk&&overlap(q,scope.l,scope.h)?stageOf(k,+v):null
 const currentSpot=s&&scopeSpot(q,s),spot=currentSpot||q.spot,tk=currentSpot?s.tk:spot?'c/'+centuries(spot.from):''
 const category=indexKey.split('/')[1],tab=matchesField(q,category)?category:q.k
 const studyAt=[lastY,s?.y,spot?.from,-400,-100].find(y=>studyYear(y)&&overlap(q,y,y)&&(!s||(s.l<=y&&s.h>=y)))
 const focusYear=q.layer&&studyAt?studyAt:null
 const locate=focusYear?a('y/'+focusYear+'/realm/'+q.geoId,icon('pin')+full(focusYear)+' · 查看政体与区域','outline spotLink'):spot?a(tk+'/'+tab+'/'+q.key,icon('pin')+fullTime(tk)+' · '+(spot.source?'事件地点':'代表地点')+' '+spot.c,'outline spotLink'):''
 const page=`<section class="profile block"><div class="profileTop">${avatar(q)}<div><span class="typeLabel">${meta(q)}</span><h1>${q.t}</h1><span class="years">${yearsOf(q)}</span></div></div>${q.dateCaveat?small(esc(q.dateCaveat)):''}${fieldLinks(q)}${locate}${q.noDirect?small('本世纪暂缺可单独系年的关联事件。'):''}<p class="lead">${q.d}</p>${q.record?small(q.record):""}<div class="meaning"><h3>${p?'历史地位':'历史作用'}</h3><p>${q.why}</p></div></section>`
 const side=(org.length?article('相关组织与政权',mapjoin(org,n=>whoRow(n,true)),'','institute'):'')+(related.length?article('相关人物',mapjoin(related,n=>whoRow(n,true)),'','users'):'')+
 (ctxt.length?article('同期世界',small('同期发生，未必直接相关。')+mapjoin([...ctxt].sort((a,b)=>Number(!!b.parallel?.includes(q.t))-Number(!!a.parallel?.includes(q.t))).slice(0,4).sort((a,b)=>a.y-b.y),e=>entryRow(e)),'','globe'):'')+
 article('按时空地图','<div class="chips">'+[...new Set([q.y,...q.milestones.map(e=>e[0]),...l.map(e=>e.y),q.continues?null:q.end].filter(Boolean))].sort((a,b)=>a-b).map(y=>a('y/'+y,year(y),'chip')).join('')+'</div>')
 return detailFrame(q,page+materialList({},q)+mapjoin(q.topics||[],topic=>article(topic.t,small('同题对读')+'<p>'+esc(topic.d)+'</p><div class="chips">'+mapjoin(topic.see,k=>a(k,esc(bucket.o[k.split('/')[1]].t),'chip'))+'</div>'))+article(p?'生平与相关事件':'沿革与相关事件',verticalTimeline(bio)||small('本条按时期收录，暂无单独系年的事件。'),'','clock')+sourcesHTML(q.s),side)
}
function detailFrame(q,main,side){
 let entity='po'.includes(q.k)
 return `<div class="crumb">${backLink(entity?indexKey:timeKey,entity?'人物与组织':'时空地图')}${rightTools(q.key,true)}</div><div class="columns"><div>${main}</div><aside>${side}</aside></div>`
}
function eventPage(q){
 const org=hostsOf(q),ps=namesIn(q),peers=(q.parallel||[]).map(person).filter(Boolean)
 let context=q.span?.map(i=>events[i])||[],ix=chron.indexOf(q)
 if(q.through&&context.length<2)context=materials.filter(e=>e.r===q.r&&e.y<=q.through&&e.through>=q.y).slice(0,8)
 else if(context.length<2)context=chron.slice(Math.max(0,ix-2),ix+3)
 const main=`<section class="block story"><div class="typeLabel">${a('y/'+q.y,(q.through?stampOf(q):(q.approx?'约':'')+full(q.y))+next(),'link')} <span>${regions[q.r]}　·　${q.c}</span></div>
 <h1>${q.t}</h1><p class="lead">${q.d}</p>
 ${q.note?small(q.note):''}<div class="meaning"><h3>历史意义</h3><p>${q.why}</p></div>
 ${q.reading?'<div class="deepRead"><h3>'+q.reading.title+'</h3>'+mapjoin(q.reading.body,text=>'<p>'+text+'</p>')+'</div>':''}
 </section>`
 const topic=q.span?'前后脉络':'临近年代的事件'
 const rel=article(topic,'<div class="tl">'+mapjoin(context,e=>a(e.key,'<time>'+stampOf(e)+'</time><span>'+e.t+'</span>'+next(),q===e?'here':''))+'</div>','','clock')
 const sync=q.through?[]:chron.filter(p=>p!==q&&q.y===p.y&&!context.includes(p))
 const aside=(sync.length?article(q.approx||sync.some(p=>p.approx)?'同一年代的线索':'同年其他事件',mapjoin(sync,e=>entryRow(e)),'','globe'):'')+(ps.length?article('相关人物',mapjoin(ps,p=>whoRow(p,true)),'','users'):'')+(org.length?article('相关组织与政权',mapjoin(org,o=>whoRow(o,true)),'','institute'):'')+
 (peers.length?article('同一时代的人',small('记载时段相交，未必参与这件事。')+mapjoin(peers,p=>whoRow(p,true)),'','globe'):'')+
 article('回到这段历史',a('y/'+q.y,icon('calendar')+(q.through?stampOf(q):(q.approx?'约':'')+full(q.y))+next(),'menuRow')+a('c/'+centuries(q.y),icon('clock')+century(centuries(q.y))+next(),'menuRow')+a('map/'+q.y+'/0/'+q.key,icon('map')+'查看'+q.c+next(),'menuRow'))
 return detailFrame(q,main+relatedTrails(q)+rel+sourcesHTML(q.s),aside)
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
 return detailFrame(q,`<section class="block story">${is?'<div class="typeLabel">'+regions[q.r]+' · '+q.c+'</div>':''}<h1>${q.t}</h1>${is?small('地区阅读分期　'+yearsOf(q))+'<p class="lead">'+q.d+'</p>':small('地图参照地点　'+Math.abs(q.x)+'° '+(q.x>=0?'E':'W')+'　'+Math.abs(q.z)+'° '+(q.z>=0?'N':'S'))}${a('map/'+when+'/0/'+q.key,icon('map')+'地图定位','outline')}</section>`+(ev.length?article('相关事件',mapjoin(ev,e=>entryRow(e))):onlinePanel(q.t))+(is?sourcesHTML(q.s):''),article('地区与年代',a('y/'+when,full(when)+next(),'menuRow')+mapjoin(rel,q=>entryRow(q)))+(ons.length?article(label+'相关政权与组织',mapjoin(ons,o=>whoRow(o,true))):'')+(local.length?article(label+'相关人物',mapjoin(local,p=>whoRow(p,true))):''))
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


// Keep the canvas independent of the reading surface, including during a drag.
function readingTray(s,initial,onChange){
 const root=$('.atlasShell'),side=$('.inspector'),rail=$('.rail'),body=$('#panelBody'),tabs=$('.panelTabs'),left=$('.atlasLeft')
 const narrow=matchMedia('(max-width:840px), (max-height:560px) and (max-width:1024px) and (orientation:landscape)')
 const ctl=new AbortController()
 const listen=(el,type,fn,opts={})=>el.addEventListener(type,fn,{...opts,signal:ctl.signal})
 const bar=D.createElement('div')
 bar.className='sheetGrip'
 const years=s.c&&!s.mill&&studyYear(s.l)
 bar.innerHTML='<button type="button" class="trayYear">'+icon('calendar')+(years?'逐年查阅':'选择年代')+'</button>'+
  '<button type="button" class="grip" aria-controls="panelBody"><i></i></button>'+
  '<button type="button" class="trayExtent" aria-controls="panelBody"><span></span>'+icon('down')+'</button>'
 const grip=bar.querySelector('.grip'),extent=bar.querySelector('.trayExtent')
 const credit=D.createElement('small')
 credit.className='trayCredit';credit.lang='en';credit.textContent=$('footer small').textContent
 const levels=['peek','half','full']
 let enabled=false,level=initial??0,tops=[],drag=null,blockClick=0,yearRequest=false,timer=0
 const clip=(v,a,b)=>Math.min(b,Math.max(a,v))
 function display(y){
  // One transform per frame. Don't resize the map, reload tiles or lay out long lists.
  side.style.transform='translate3d(0,'+Math.round(y-tops[2])+'px,0)'
 }
 function snap(value,animate=true){
  if(!enabled)return
  drag=null;level=clip(value,0,2)
  const y=tops[level]
  root.dataset.snap=levels[level]
  root.classList.remove('sliding')
  root.classList.toggle('settling',animate&&!D.hidden)
  clearTimeout(timer)
  if(animate)timer=setTimeout(()=>root.classList.remove('settling'),310)
  root.style.setProperty('--lift',Math.round(tops[0]-y)+'px')
  root.style.setProperty('--reading-h',Math.max(0,Math.round(tops[0]-y))+'px')
  display(y)
  body.inert=level===0
  left.inert=level===2
  grip.setAttribute('aria-expanded',String(level!==0))
  grip.setAttribute('aria-label',level===2?'下拉至半屏':level===1?'上拉查看完整资料':'上拉查看资料')
  extent.setAttribute('aria-expanded',String(level===2))
  extent.querySelector('span').textContent=level===2?'收起':'展开'
  onChange()
 }
 function layout(){
  const next=narrow.matches
  if(enabled!==next){
   enabled=next
   D.body.classList.toggle('hasTray',enabled)
   if(enabled){
    side.prepend(bar,rail);body.append(credit)
    $('#nav a:last-child').setAttribute('aria-label','人物与组织')
   }else{
    left.append(rail);bar.remove();credit.remove()
    side.style.removeProperty('transform')
    body.inert=false;left.inert=false
    root.classList.remove('sliding','settling');delete root.dataset.snap
    drag=null;onChange()
   }
  }
  if(!enabled)return
  const full=Math.round($('header').getBoundingClientRect().bottom+6)
  const folded=bar.offsetHeight+rail.offsetHeight+tabs.offsetHeight+parseFloat(getComputedStyle(side).paddingBottom)+1
  const bottom=root.clientHeight-folded
  tops=[bottom,Math.round(clip(root.clientHeight*.52,full+44,bottom-44)),full]
  root.style.setProperty('--tray-full',full+'px')
  root.style.setProperty('--folded',folded+'px')
  snap(level,false)
 }
 function start(x,y,type,id){
  if(!enabled||drag)return
  blockClick=0
  drag={x,y,type,id,lastY:y,time:performance.now(),speed:0,from:side.getBoundingClientRect().top,active:false}
 }
 function move(x,y,event){
  if(!drag)return
  const dx=x-drag.x,dy=y-drag.y
  if(!drag.active){
   if(Math.max(Math.abs(dx),Math.abs(dy))<6)return
   if(Math.abs(dx)>Math.abs(dy)||drag.type==='body'&&((dy<0&&level===2)||(dy>0&&body.scrollTop>1))){drag=null;return}
   if(event.type==='touchmove'&&!event.cancelable){drag=null;return}
   drag.active=true
   root.classList.remove('settling');root.classList.add('sliding')
   if(drag.id!=null&&event.isTrusted)side.setPointerCapture(drag.id)
  }
  if(event.cancelable)event.preventDefault()
  const now=performance.now()
  if(now>drag.time){
   drag.speed=(y-drag.lastY)/Math.max(now-drag.time,8)
   drag.time=now
  }
  drag.lastY=y
  display(clip(drag.from+dy,tops[2],tops[0]))
 }
 function release(cancel=false){
  const g=drag;drag=null
  if(!g?.active)return
  blockClick=performance.now()+340
  const dy=g.lastY-g.y,velocity=performance.now()-g.time<95?g.speed:0
  const dest=g.from+dy+clip(velocity*110,-145,145)
  let pick=tops.reduce((best,v,j)=>Math.abs(v-dest)<Math.abs(tops[best]-dest)?j:best,level)
  if(pick===level&&(Math.abs(dy)>55||Math.abs(velocity)>.38&&Math.abs(dy)>14))pick=level-Math.sign(dy)
  snap(cancel?level:pick)
 }
 listen(side,'pointerdown',e=>{
  if(!enabled||e.button!==0||!e.isPrimary&&e.isTrusted)return
  blockClick=0
  if(e.target.closest('.sheetGrip,.panelTabs'))start(e.clientX,e.clientY,'handle',e.pointerId)
 })
 listen(side,'pointermove',e=>{if(e.pointerId===drag?.id)move(e.clientX,e.clientY,e)})
 for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(side,name,e=>{
  if(e.pointerId===drag?.id)release(name!=='pointerup')
 })
 // At the top of the reading pane a downward swipe moves the sheet. Otherwise
 // leave document scrolling, horizontal galleries and the time ruler native.
 listen(side,'touchstart',e=>{
  if(e.touches.length!==1){release(true);return}
  if(!e.target.closest('#panelBody,.rail')||e.target.closest('input,select,textarea'))return
  const p=e.touches[0];start(p.clientX,p.clientY,e.target.closest('.rail')?'rail':'body',null)
 },{passive:true})
 listen(side,'touchmove',e=>{
  if(drag?.id!==null||e.touches.length!==1)return
  const p=e.touches[0];move(p.clientX,p.clientY,e)
 },{passive:false})
 for(const name of ['touchend','touchcancel'])listen(side,name,()=>{if(drag?.id===null)release(name==='touchcancel')})
 listen(side,'click',e=>{
  if(enabled&&e.detail&&performance.now()<blockClick){e.preventDefault();e.stopImmediatePropagation()}
 },{capture:true})
 listen(grip,'click',()=>snap(level===2?1:level+1))
 listen(extent,'click',()=>snap(level===2?0:2))
 listen(bar,'keydown',e=>{
  const val={ArrowUp:level+1,ArrowDown:level-1,Home:2,End:0}[e.key]
  if(val!=null){e.preventDefault();snap(val)}
 })
 function showYears(){
  const picker=body.querySelector('.centuryPicker')
  if(!yearRequest||!picker)return
  yearRequest=false;picker.open=true
  body.scrollTop=0
  const box=picker.getBoundingClientRect(),parent=body.getBoundingClientRect()
  if(box.bottom>parent.bottom)body.scrollTop=Math.max(0,Math.min(box.top-parent.top-6,box.bottom-parent.bottom+12))
 }
 listen(bar.querySelector('.trayYear'),'click',()=>{
  if(!years){$('[data-act="jump"]').click();return}
  yearRequest=true
  tabs.querySelector('[data-act="switch:powers"]').click()
  snap(2);showYears()
 })
 listen(body,'click',e=>{
  if(enabled&&e.target.closest('.centuryPicker summary')&&!e.target.closest('details').open)snap(2)
 })
 listen(window,'resize',layout);listen(narrow,'change',layout)
 layout()
 return {
  get active(){return enabled},
  get level(){return enabled?level:undefined},
  get bottom(){return enabled?tops[Math.min(level,1)]:root.clientHeight},
  get top(){return enabled?tops[2]:0},
  fold:()=>snap(0),peek:()=>snap(1),browse:()=>{if(level===0)snap(1)},
  ready:showYears,
  destroy(){clearTimeout(timer);ctl.abort();D.body.classList.remove('hasTray')}
 }
}


let reliefCache,terrainCache
const shadeColors=['#edac55','#42c0a6','#ee8467','#92acec','#b5d879','#e09966','#e5db7c']
const projections=[[0,7,345],[112,34,76],[81,19,83],[46,32,72],[14,48,78],[18,4,98],[-92,12,125]]
const oceanNames=[['太  平  洋',-143,-13],['大 西 洋',-21,-15],['印 度 洋',78,-24],['太 平 洋',157,9],['北 大 西 洋',-37,34],['南 海',114,14],['地 中 海',17.7,34.4],['阿 拉 伯 海',63,12],['孟 加 拉 湾',89,11],['红 海',38,19],['北 冰 洋',62,77]]
const lands=[['北 美 洲',-109,49],['南 美 洲',-59,-13],['非 洲',15,3],['亚 洲',87,59],['欧 洲',27,58],['大 洋 洲',135,-25]]
const shortNames={}
// Drag the dates themselves. The map and browser history change only on release.
function bindAtlasRuler(line,s){
 if(!line)return ()=>{}
 const ctl=new AbortController(),listen=(node,type,fn,opts={})=>node.addEventListener(type,fn,{...opts,signal:ctl.signal})
 const mill=s.mill,current=mill?0:seq(s.n),first=mill?0:seq(s.c?firstCentury:firstYear)
 const last=mill?9:seq(s.c?lastCentury:lastYear)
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
 let refine=null,studyFilters=restored?.studyFilters
 let facet=restored?.facet||'',subset='',clusters=new Map()
 let selection=restored?.sel??initial,part=restored?.part||'powers'
 const relief=reliefCache||(reliefCache=new Image())
 const terrain=terrainCache||(terrainCache=new Image())
 const waiting=$('.mapWait')
 let w=0,h=0,dpr=1,cx=0,cy=7,sc=1,sy=1,base=1,ratio=1,fr=0,dragged=false,zone=restored?.zone??previous?.zone??0
 let alive=true,expanded=!!(restored?.expanded??previous?.expanded),labels=restored?.labels??previous?.labels??true
 let tray=null,axis=0,shiftFrame=0
 const X=x=>w/2+(x-cx)*sc,Z=y=>axis+(cy-y)*sy
 const visibleHeight=()=>tray?.active?Math.max(90,tray.bottom-tray.top-50):h
 function adjustAxis(animate=true){
  if(!alive||!h)return
  if(tray?.active&&expanded)setExpand(false)
  const target=tray?.active?(tray.bottom+tray.top+8)/2:h/2
  const from=axis,now=performance.now()
  cancelAnimationFrame(shiftFrame)
  if(!animate||D.hidden||!axis||Math.abs(target-from)<1||matchMedia('(prefers-reduced-motion:reduce)').matches){axis=target;return}
  function tick(time){
   if(!alive)return
   const u=clamp((time-now)/250,0,1)
   axis=from+(target-from)*(1-(1-u)**3);draw()
   if(u<1)shiftFrame=requestAnimationFrame(tick)
  }
  shiftFrame=requestAnimationFrame(tick)
 }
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
 const count=$('.panelTabs [data-act="switch:powers"] small')
 if(count)count.textContent=ready?powers.length:'…'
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
  if(restored?.power!=null){selectPower(restored.power,restored.x==null,restored.sheet!=null);if(restored.hidden)detail.hidden=true}
  if(restored?.sel&&located.has(restored.sel)&&detail.hidden&&!restored.hidden)rosterClick(restored.sel,restored.x==null)
  if(restored?.openSections&&power)detail.querySelectorAll('details').forEach((el,i)=>el.open=!!restored.openSections[i])
  if(restored?.scroll)panel.scrollTop=restored.scroll
  tray.ready()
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
 if(note)note.innerHTML='收录 '+shown.length+(part==='people'?' 人':studyYear(s.l)?' 条（含政体与区域）':' 个组织')+'　·　'+icon('pin')+' 已定位 '+shown.filter(q=>located.has(q.key)).length+'　·　代表地点'
 for(const link of $$('#chapter .rosterRow>a')){
  const q=located.get(link.hash.slice(1))
  if(q&&!link.nextElementSibling)link.insertAdjacentHTML('afterend',btn('entryPin:'+q.key,icon('pin'),'rowPin','定位'+q.t+' · '+q.c))
 }
}
function hitRealm(x,y){
 if(!layers.powers)return null
 const xx=cx+(x-w/2)/sc,zz=-(cy+(axis-y)/sy)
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
 fly(r.x,r.z,Math.max(base*1.22,Math.min(w*.62/span,visibleHeight()*.54/height)),instant)
}
function clearPower(){
 power=null;hoverInfo(null,0,0)
 $$('.powerRow.picked').forEach(b=>b.classList.remove('picked'))
}
function selectPower(id,move=true,restoring=false){
 const r=powers.find(row=>row.id===+id)||powers.find(row=>row.profile?.geoId===+id)
 if(!r)return
 id=r.id
 if(move&&part!=='powers'){facet='';setMode('powers')}
 if(!power)listScroll=panel.scrollTop
 clearPower();selection='';power=r;layers.powers=true;syncControls()
 ctx.save();ctx.resetTransform()
 const hot=r.path?s.ev.filter(e=>ctx.isPointInPath(r.path,e.x,-e.z,'evenodd')):[]
 ctx.restore()
 hot.total=powers.filter(z=>z.path).length
 detail.innerHTML=powerFacts(r,s,ref,at,hot);detail.hidden=false
 $('#powerList [data-act="power:'+id+'"]')?.classList.add('picked')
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
 if(!restoring)tray.peek()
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
 const a=w/sc,b=visibleHeight()/sy,x=180+cx-a/2,y=90-cy-b/2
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
 const a=Math.max(0,180-w/(2*sc)),b=Math.max(0,90-(tray?.active?Math.min(visibleHeight(),w*.87):h)/(2*sy))
 cx=clamp(cx,-a,a);cy=clamp(cy,-b,b)
}
function resize(){
 if(!alive)return
 let scale=sc/base
 dpr=Math.min(devicePixelRatio||1,2.5)
 ;[w,h]=sizeCanvas(MapC,ctx)
 if(!w||!h)return
 adjustAxis(false)
 if(zone===7)highlightZone(zone)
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
 if(selection&&q){fly(q.x,q.z,Math.min(w/58,visibleHeight()/63),instant);return}
 if(zone===7&&tray.active&&innerHeight>innerWidth){
  // Start with the Mediterranean and East Asia in frame. World remains one tap away.
  fly(61,24,w/160,instant);return
 }
 const [x,y,width]=projections[zone]||projections[0]
 fly(x,y,zone===0||zone===7?base:Math.max(base*1.2,Math.min(w/width,(visibleHeight()-40)/(width*.66))),instant)
}
function highlightZone(z){
 zone=z
 for(const b of $$('.placeSwitch button')){
  const current=+b.dataset.act.split(':')[1]===(zone===7&&innerHeight<=innerWidth?0:zone)
  b.classList.toggle('on',current);b.setAttribute('aria-pressed',String(current))
 }
}
function world(){chooseRegion(0)}
function overviewZone(){chooseRegion(tray.active&&innerHeight>innerWidth?7:0)}
function chooseRegion(z){
 clearPower();menu.hidden=true;selection='';detail.hidden=true;dragged=false;highlightZone(z);frameCurrent()
 $$('.regionRow,.chartRow').forEach(el=>el.classList.remove('hot'))
}
function zoomAt(n,x=w/2,y=axis){
 hoverInfo(null,0,0)
 cancelAnimationFrame(fr)
 const a=cx+(x-w/2)/sc,b=cy-(y-axis)/sy
 dragged=true;sc*=n;restrict();cx=a-(x-w/2)/sc;cy=b+(y-axis)/sy;draw()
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
 if(tray.active){
  block(w/2,tray.top/2,w/2,tray.top/2)
  block(w/2,(tray.bottom+h)/2,w/2,(h-tray.bottom)/2)
 }
 for(const el of $$('.mapBox .watch,.mapBox .layerBar,.mapControls,.placeSwitch,.dock,.miniBox,#fleet')){
  const r=el.getBoundingClientRect()
  if(r.width&&r.height)block(r.left-bb.left+r.width/2,r.top-bb.top+r.height/2,r.width/2+2,r.height/2+2)
 }
 const aggregate=false
 clusters.clear()
 const visible=(x,y)=>x>=2&&x<w-2&&y>=(tray.active?tray.top+2:3)&&y<(tray.active?tray.bottom-2:h-3)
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
 if(layers.events)for(const q of (part==='events'&&studyFilters?.track>=0?[...s.ev,...s.eraNotes]:s.ev))if((!subset||regionMatch(subset,q.r))&&(!refine||refine(q)))plot(q,'event',eDots)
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
  if(tray.active&&sc/base<2.65&&drawn>=(tray.level===1?7:11))continue
  if(sc/base<1.8&&drawn>=(small?6:mid?13:Math.min(22,Math.floor(w/64))))continue
  const main=drawn<(small?3:mid?7:10)||sc/base>3.2
  const fs=small?(tray.active&&main?12:11):main?12:11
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
  else if(tray.active&&tray.level)tray.fold()
 }
 tap=null;pointers.delete(e.pointerId);prevDist=0
}
// Forward drags starting on a label without turning a tap into a map drag.
let tagged=null
pins.addEventListener('pointerdown',e=>{
 if(!tray.active||e.pointerType!=='touch')return
 cancelAnimationFrame(fr);tap=null;prevDist=0
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 tagged={id:e.pointerId,x:e.clientX,y:e.clientY}
})
pins.addEventListener('pointermove',e=>{
 if(!tagged||tagged.id!==e.pointerId||!pointers.has(e.pointerId))return
 if(Math.hypot(e.clientX-tagged.x,e.clientY-tagged.y)<6)return
 if(e.isTrusted)MapC.setPointerCapture(e.pointerId)
 tagged=null;MapC.onpointermove(e)
})
for(const ev of ['pointerup','pointercancel'])pins.addEventListener(ev,e=>{
 pointers.delete(e.pointerId);prevDist=0
 if(tagged?.id===e.pointerId)tagged=null
})
MapC.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(fr);zoomAt(Math.exp(clamp(-e.deltaY*.002,-.3,.3)),e.offsetX,e.offsetY)},{passive:false})
MapC.ondblclick=e=>zoomAt(1.65,e.offsetX,e.offsetY)
MapC.onkeydown=e=>{if(e.key==="+"||e.key==="="||e.key==="-"){e.preventDefault();zoomAt(e.key==="-"?.7:1.4);return}let i=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].indexOf(e.key);if(i===-1)return;e.preventDefault();if(i===4)return world();dragged=true;cx+=[-75,75,0,0][i]/sc;cy+=[0,0,75,-75][i]/sy;draw()}


function setMode(next,restoreRegion=''){
 part=next
 clearPower();syncControls()
 if(!roster())facet=''
 indexKey='index/'+(facet||(part==='orgs'?'o':'p'))+'/'+s.tk
 $('#nav a:last-child').setAttribute('href','#'+indexKey)
 refine=null;subset='';active=s.ev[0]||s.places[0]
 selection=''
 for(let b of $$('.panelTabs button')){
  const on=b.dataset.act==='switch:'+part
  b.classList.toggle('isOn',on);b.setAttribute('aria-pressed',String(on))
 }
 if(roster())refreshRoster()
 else $('#chapter').innerHTML=part==='powers'?powersHTML():atlasPart(s,part,facet)
 const select=$('#regionFilter')
 if($('#studyFeed'))wireStudy(s,(test,first,state)=>{studyFilters=state;refine=test;active=first;selection='';detail.hidden=true;panel.scrollTop=0;draw()},studyFilters)
 else if(select){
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
 (list.length===1?'<p>'+yearsOf(q)+' · '+roleAt(q,at)+'</p><p>'+q.d+'</p>':'')+
 '<div class="scopeNote">'+(list.length===1&&q.source?'相关事件地点 · '+q.source:'按代表地点归组，位置为示意。')+'</div>'
 detail.hidden=false;panel.scrollTop=0;tray.peek()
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
 const category=q.k==='e'?stampOf(q)+' · '+regions[q.r]:q.k==='r'?yearsOf(q):'地点'
 const key=q.key+(q.k==='r'&&!s.c?'/'+s.y:'')
 const inRegion=q.k==='r'?[...located.values()].filter(i=>i.r===q.r&&overlap(i,Math.max(q.y,s.l),Math.min(q.end,s.h))):[]
 const nearby=inRegion.length?'<div class="adjacent">'+['p','o'].map(k=>{
  const rows=inRegion.filter(r=>r.k===k)
  return rows.length?'<details><summary>'+fullTime(s.tk)+' · 本地区'+(k==='p'?'人物':'组织')+' '+rows.length+'</summary><div class="rosterGroup">'+rows.map(r=>a(r.key,r.t+next(),'learn')).join('')+'</div></details>':''
 }).join('')+'</div>':''
 detail.innerHTML=`<div class="insetBar">${icon('pin')}<b>${title}</b>${category}${ic('dismiss','x','收起地点')}</div>
 ${q.k!=='l'?'<h3>'+a(key,q.t+next())+'</h3><p>'+q.d+'</p>':a(key,'查看地点资料'+next(),'learn')}
 ${q.note?'<p class="scopeNote">'+esc(q.note)+'</p>':''}
 ${q.k==='e'?'<div class="assoc">'+mapjoin(hostsOf(q),o=>a(o.layer&&studyYear(q.y)?'y/'+q.y+'/realm/'+o.geoId:o.key,esc(o.t)+next(),'learn'))+mapjoin(namesIn(q),p=>a(p.key,esc(p.t)+next(),'learn'))+'</div>':''}
 ${q.why?'<p><b>历史意义　</b>'+q.why+'</p>':''}
 ${cluster.length?'<div class="adjacent">附近事件　'+cluster.map(r=>a(r.key,stampOf(r)+' '+r.t+next(),'learn')).join('')+'</div>':''}
 ${same.length?'<div class="adjacent">'+same.map(r=>a(r.key,(r.k==='e'?stampOf(r):'')+r.t+next(),'learn')).join('')+'</div>':''}
 ${nearby}${q.k!=='l'?a(key,'完整条目与脉络'+next(),'learn'):''}`
 detail.hidden=false
 panel.scrollTop=0;tray.peek()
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
 if(op==='focusPower'&&power){tray.fold();if(expanded)setExpand(false);focusOn(power)}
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
  setMode(v);tray.browse();if(reset)overviewZone()
 }
 if(op==='object')showObject(v)
 if(op==='facet'){facet=v;setMode(part);overviewZone()}
 if(op==='dismiss'){const previous=power?listScroll:0;clearPower();detail.hidden=true;selection='';panel.scrollTop=previous;draw()}
}
const incoming=restored?.sheet??(restored?.part||initial?1:previous?.sheet===1?1:0)
tray=readingTray(s,incoming,()=>{
 if(!tray)return
 adjustAxis();requestDraw()
})
if(tray.active){
 expanded=false
 if(restored?.zone==null&&previous?.zone==null)zone=7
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
 home:()=>{tray.fold();setExpand(false);layers.powers=true;setMode('powers');overviewZone()},
 state:()=>!ready&&restored?{...restored}:({sheet:tray.level,zone,part,studyFilters,popMode,profileOnly,mini:collapsed,layers:{...layers},power:power?.id,facet,sel:selection,x:cx,z:cy,zoom:sc/base,dragged,expanded,labels,scroll:panel.scrollTop,openSections:power?[...detail.querySelectorAll('details')].map(el=>el.open):null,region:$('#regionFilter')?.value,hidden:detail.hidden}),
 escape:()=>{if(!hint.hidden)hoverInfo(null,0,0);else if(!menu.hidden)menu.hidden=true;else if(tray.level)tray.fold();else if(expanded&&power&&!detail.hidden){clearPower();detail.hidden=true;draw()}else if(expanded)setExpand(false);else if(!detail.hidden){clearPower();selection="";detail.hidden=true;draw()}}
}
stopMap=()=>{tray.destroy();cancelAnimationFrame(shiftFrame);unbindRuler();fleet.onclick=null;fleet.innerHTML='';alive=false;clearTimeout(detailTimer);observer.disconnect();relief.onload=relief.onerror=terrain.onload=terrain.onerror=null;cancelAnimationFrame(fr);scheduled<0?clearTimeout(-scheduled):cancelAnimationFrame(scheduled)}
}



function parseRoute(){
 let k=location.hash.slice(1)||'c/-1'
 if(/^(-?\d+)(,|$)/.test(k)){const [y,p,f]=k.split(',');k=p==='1'?'map/'+y+'/1':/^[er]\d+$/.test(f)?f[0]+'/'+f.slice(1):'y/'+y}
 const [mode,n]=k.split('/')
 if(mode==='bce')return k
 if(mode==='index'){
  const scope=k.split('/').slice(2).join('/')
  if(scope&&!allowedTime(scope))return 'outside'
  if(Object.hasOwn(fields,n))return k
 }
 if(['saved','about','events'].includes(mode)||mode==='q'&&n||mode==='index'&&['all','o','p','inst','group','state'].includes(n))return k
 if(!/^-?\d+$/.test(n||''))return 'outside'
 if((mode==='y'||mode==='map')&&inRange(+n)||mode==='c'&&validC(+n)||Object.hasOwn(bucket,mode)&&bucket[mode][+n])return k
 return 'outside'
}
function titleFor(k,n){return bucket[k]?.[n]?.t||({outside:'超出收录范围',bce:'公元前1000年至前1年',y:full(n),c:century(n),index:'人物与组织',map:'历史地图',saved:'我的收藏',q:'搜索',about:'资料与说明',events:'事件索引'})[k]}
function searchHint(){
 const w=kw.clientWidth,dir=parts[0]==='index'
 kw.placeholder=dir?(w<134?'搜名录':'筛选名录或搜索全站'):w<128?'全站搜索':w<197?'搜前221、人物':w<269?'搜公元前年份、人物或组织':'搜年份、世纪、地点、事件、人物或组织'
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
 D.title=titleFor(k,n)+' · 全时空世界地图'
 switch(k){
  case'bce':case'y':case'c':{
   const number=k==='bce'?-10:n,facet=k==='bce'?v:b
   const part=facet==='events'?'events':facet==='p'||Object.hasOwn(topics.p,facet)?'people':facet==='o'||Object.hasOwn(topics.o,facet)?'orgs':''
   const key=parts.slice(k==='bce'?2:3).join('/'),sel=/^[po]\/\d+$/.test(key)?key:''
   const province=facet==='realm'&&/^\d+$/.test(k==='bce'?b:m)?Number(k==='bce'?b:m):null
   const state=restore?.atlas||(province!=null?{part:'powers',power:province}:part?{part,facet,sel,studyFilters:part==='events'&&DB.trails[+m]?.c===n?{track:+m}:null}:null)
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
  case'outside':view.innerHTML='<div class="reading"><h1>此链接不在本卷收录范围内</h1><p>本卷从公元前 3400 年至前 1 年。请选择年代，或回到地图查找条目。</p><div class="chips">'+btn('jump','选择年代','primary')+a('y/-221','回到地图','outline')+'</div></div>';break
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
}
function navigate(restore){
 closeAll();if(restore){depth=restore.depth||0;timeKey=allowedTime(restore.timeKey||'')?restore.timeKey:'y/-221';lastY=inRange(restore.lastY)?restore.lastY:-221;indexKey=restore.indexKey||'index/p'}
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
async function poster(target){
 const [mode,id]=target?target.split('/'):parts,k=mode==="map"?"y":mode,n=+id, q=k==='y'?chron.find(o=>o.y===n):bucket[k]?.[n]
 const name=k==='y'?full(n):q?.t||'全时空世界地图'
 modal('保存历史卡片',small('正在准备图片…'))
 try{
 await D.fonts.ready
 const can=D.createElement('canvas');can.width=1080;can.height=1440;const g=can.getContext('2d')
 const txt=(s,y,z,c='#152e2b',font='serif')=>{g.font=z+'px '+font;g.fillStyle=c;g.fillText(s,72,y,936)}
 const para=(s,y,z)=>{g.font=z+'px serif';let buf='';for(const ch of s){if(g.measureText(buf+ch).width>925){txt(buf,y,z);y+=z*1.53;buf=''}buf+=ch}txt(buf,y,z);return y}
 g.fillStyle='#f8f4e8';g.fillRect(0,0,1080,1440)
 g.fillStyle='#113d37';g.fillRect(0,0,1080,164);txt('全时空世界地图',113,66,'#ffeaca','Ink,serif')
 txt(name,302,78)
 let y=380
 const head=k==='y'?((q?.approx?'约年 · ':'')+(q?.t||'当年暂无事件专条')):q.k==='e'?stampOf(q)+' · '+q.c:q.k==='l'?'地点索引':yearsOf(q)
 txt(head,y,40,'#94431f')
 let b=para(q?.d||'以下为所处时期的地区概况。',y+76,37)
 if(q?.why){txt(q.k==='e'?'历史意义':'历史地位',b+87,34,'#94431f');b=para(q.why,b+149,33)}
 if(k==='y'&&b<880)for(let p of periods.filter(r=>overlap(r,n,n)).slice(0,6))txt('时期概况　'+regions[p.r]+' · '+p.t,b+=68,32)
 else if(q?.milestones)for(let [date,s]of q.milestones.slice(0,3))txt(year(date)+'　'+s,b+=72,33)
 if(q?.note)txt(q.note,1295,25)
 txt('参阅 '+(sources[q?.s?.[0]]?.[0]?.[0]||'站内年代索引'),1375,26,'#475d56')
 const data=can.toDataURL('image/jpeg',.91)
 if(sheet.open)body.innerHTML=`<img class="poster" src="${data}" alt="${name}"><a download="全时空世界史-${name}.jpg" href="${data}" class="primary">保存图片</a>　手机也可长按保存`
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
 case'close':sheet.close();break
 case'back':if(depth>0)history.back();else go(val);break
 case'mark':toggle(val);break
 case'share':share(val);break
 case'refine':kw.focus();kw.select();suggest();break
 case'poster':poster(val);break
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
 if(!s||invalidTime(s)){kw.focus();suggest();return}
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
