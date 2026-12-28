'use strict';
(()=>{
  const el=id=>document.getElementById('hist-'+id)
  const labels={ratio:'金銀比',gold:'黃金',silver:'白銀',compare:'黃金與白銀漲跌幅比較'}
  let series=document.body.dataset.page
  if(!Object.hasOwn(labels,series))series='ratio'
  const day=86400000,iso=t=>new Date(t).toISOString().slice(0,10)
  const today=()=>iso(Date.now()+8*3600000)
  const dates=(base,n)=>Array.from({length:n},(_,i)=>iso(Date.parse(base)-(n-i)*day))
  const key='twgs:reference-days:v1'
  const number=n=>n.toLocaleString('zh-TW',{minimumFractionDigits:2,maximumFractionDigits:2})
  const valid=x=>Number.isFinite(x)&&x>0
  function parse(data,date,baseCode){
    if(baseCode==='twd'){
      const rates=data?.twd
      if(data?.date!==date||![rates?.usd,rates?.xau,rates?.xag].every(valid))return null
      data={date,usd:{xau:rates.xau/rates.usd,xag:rates.xag/rates.usd,twd:1/rates.usd}}
    }
    if(data?.date!==date||!valid(data.usd?.xau)||!valid(data.usd?.xag))return null
    const gold=1/data.usd.xau,silver=1/data.usd.xag,ratio=gold/silver
    return [gold,silver,ratio].every(valid)?{gold,silver,ratio,fx:valid(data.usd.twd)?data.usd.twd:null}:null
  }
  const cache=new Map()
  try{
    const saved=JSON.parse(localStorage.getItem(key)||'{}')
    for(const d of dates(today(),365)){
      const q=saved[d]
      if(valid(q?.gold)&&valid(q?.silver)&&valid(q.gold/q.silver))
        cache.set(d,{gold:q.gold,silver:q.silver,ratio:q.gold/q.silver,fx:valid(q.fx)?q.fx:null})
    }
  }catch{}
  async function readDay(d,signal,retry){
    const baseCode=retry===2?'twd':'usd'
    const path='/v1/currencies/'+baseCode+(retry?'':'.min')+'.json'
    const sources=['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@'+d+path,'https://'+d+'.currency-api.pages.dev'+path]
    for(const url of sources){
      if(signal.aborted)return null
      const controller=new AbortController(),abort=()=>controller.abort()
      const timer=setTimeout(abort,5000)
      signal.addEventListener('abort',abort,{once:true})
      try{
        const r=await fetch(url,{cache:retry?'reload':'default',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal})
        if(r.ok){
          const quote=parse(await r.json(),d,baseCode)
          if(quote&&(!inTwd()||valid(quote.fx)))return quote
        }
      }catch{}finally{clearTimeout(timer);signal.removeEventListener('abort',abort)}
    }
    return null
  }
  let pinned=false,span=7,days=[],base,active,selected,lastCheck=0
  let loading=false,retryTimer,drag=null
  const currency=el('currency'),weight=el('weight')
  const inTwd=()=>series!=='ratio'&&currency.value==='twd'
  function converted(d){
    const q=cache.get(d)
    if(!q||inTwd()&&!valid(q.fx))return null
    if(series==='ratio')return q
    const factor=(inTwd()?q.fx:1)*(series==='compare'?1:Number(weight.value)/31.1034768)
    return {gold:q.gold*factor,silver:q.silver*factor,ratio:q.ratio}
  }
  function setSeries(next){

    series=next
    const dual=series==='compare'
    el('single').hidden=dual
    el('dual').hidden=!dual
    el('mass').hidden=dual
    el('options').dataset.mode=series
    el('title').textContent=dual?labels.compare:labels[series]+(series==='ratio'?'歷史走勢':'價格走勢')
    el('options').hidden=series==='ratio'
    const unit=series==='ratio'?'美元／金衡盎司':(inTwd()?'新台幣':'美元')+'／'+(dual?'金衡盎司':weight.selectedOptions[0].textContent)
    el('table-unit').textContent='金銀價單位為'+unit
    el('unit').textContent=dual?'首日為 0% · 滑動查看兩者累計漲跌幅':(series==='ratio'?'國際金銀比':unit)+' · 左右滑動圖表查價'
    document.querySelectorAll('[data-series]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.series===series)))
    if(days.length){
      if(inTwd()&&days.some(d=>cache.has(d)&&!converted(d))&&!loading)load(span,0,true)
      else paint(loading)
    }
  }
  function inspect(i){
    selected=days[i]
    el('steps').hidden=false
    el('latest').disabled=i===lastValid
    el('prev').disabled=i===0
    el('next').disabled=i===span-1
    const q=converted(selected)
    el('slider').value=i
    const msg=series==='compare'?comparePoint(i):selected+'　'+(q?(series==='ratio'?'1 : ':inTwd()?'NT$ ':'US$ ')+number(q[series]):'尚無資料')
    el('slider').setAttribute('aria-valuetext',msg)
    el('point').textContent=series==='compare'?selected:msg
    const marker=el('marker')
    if(marker){marker.setAttribute('x1',x(i));marker.setAttribute('x2',x(i))}
  }
  let lastValid=-1,W=326,H=192
  const modal=el('modal')
  const left=()=>series==='compare'?(modal.open?70:59):series==='gold'?(inTwd()?91:74):modal.open?61:49
  const x=i=>left()+(W-(modal.open?24:19)-left())*i/(days.length-1)
  function chart(rows,low,high){
    const pad=Math.max(.05,(high-low)*.12),lo=low-pad,hi=high+pad
    const y=v=>14+(H-46)*(hi-v)/(hi-lo)
    let svg='<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'
    for(const v of [hi,(hi+lo)/2,lo]){
      svg+='<path d="M'+left()+' '+y(v)+'H'+(W-17)+'"  stroke="#d7e4db"/><text x="'+(left()-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+number(v)+'</text>'
    }
    let path='',dots=''
    rows.forEach((q,i)=>{
      if(!q)return
      path+=(rows[i-1]?'L':'M')+x(i)+' '+y(q[series])+' '
      if(high!==low&&(q[series]===low||q[series]===high)&&rows.findIndex(z=>z?.[series]===q[series])===i)
        dots+='<rect x="'+(x(i)-5)+'" y="'+(y(q[series])-5)+'" width="10" height="10" rx="5" stroke="'+(q[series]===low?'#086446':'#ad6e03')+'" stroke-width="2" fill="#fffefa"/>'
      if(span<=30||!rows[i-1]||!rows[i+1]||q[series]===low||q[series]===high)dots+='<circle cx="'+x(i)+'" cy="'+y(q[series])+'" r="'+(span===7?3.5:span<=30?2.5:1.5)+'" fill="#086446"/>'
    })
    for(const i of [0,Math.floor(span/2),span-1])svg+='<text x="'+x(i)+'" y="'+(H-8)+'"  text-anchor="middle">'+days[i].slice(5).replace('-','/')+'</text>'
    el('plot').innerHTML=svg+'<line id="hist-marker" y1="6" y2="'+(H-27)+'"  stroke="#b47e19" stroke-dasharray="4 3"/><path d="'+path+'" fill="none" stroke="#086446" stroke-width="'+(span>90?1.4:span>30?1.9:2.4)+'"  stroke-linejoin="round"/>'+dots+'</svg>'
  }
  let returns=[]
  function percent(v){
    const r=Math.round(v*100)/100
    return (r>0?'+':'')+number(r||0)+'%'
  }
  function comparePoint(i){

    const q=returns[i]
    for(const k of ['gold','silver'])el(k+'-pct').textContent=q?percent(q[k]):'—'
    const gap=q?Math.round((q.gold-q.silver)*100)/100:0
    el('gap').textContent=!q?'當日無法比較':gap===0?'兩者漲跌幅相同（取至小數兩位）':(gap>0?'黃金':'白銀')+'領先 '+number(Math.abs(gap))+' 個百分點'
    return days[i]+(q?'　黃金 '+percent(q.gold)+'　白銀 '+percent(q.silver):'　尚無資料')
  }
  function dualChart(rows){
    const first=rows[0]
    returns=rows.map(q=>q&&first?{gold:(q.gold/first.gold-1)*100,silver:(q.silver/first.silver-1)*100}:null)
    const vals=returns.filter(Boolean).flatMap(q=>[q.gold,q.silver])
    const min=Math.min(0,...vals),max=Math.max(0,...vals)
    const pad=Math.max(.05,(max-min)*.12),lo=min-pad,hi=max+pad
    const y=v=>14+(H-46)*(hi-v)/(hi-lo)
    let svg='<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'
    for(const v of [hi,0,lo]){
      const label=(v===0?'0':v.toFixed(Math.abs(v)>=100?0:2))+'%'
      svg+='<path d="M'+left()+' '+y(v)+'H'+(W-17)+'"  stroke="'+(v===0?'#78988b':'#d7e4db')+'"/><text x="'+(left()-5)+'" y="'+(y(v)+4)+'" text-anchor="end">'+label+'</text>'
    }
    for(const k of ['gold','silver']){
      const color=k==='gold'?'#ad6900':'#235b82'
      let path='',dots=''
      returns.forEach((q,i)=>{
        if(!q)return
        path+=(returns[i-1]?'L':'M')+x(i)+' '+y(q[k])+' '
        if(span<=14||!returns[i-1]||!returns[i+1])dots+='<circle cx="'+x(i)+'" cy="'+y(q[k])+'" r="2.4" fill="'+color+'"/>'
      })
      svg+='<path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="'+(span>90?1.4:2.2)+'" stroke-linejoin="round"'+(k==='silver'?' stroke-dasharray="5 2"':'')+'/>'+dots
    }
    for(const i of [0,Math.floor(span/2),span-1])svg+='<text x="'+x(i)+'" y="'+(H-8)+'"  text-anchor="middle">'+days[i].slice(5).replace('-','/')+'</text>'
    el('plot').innerHTML=svg+'<line id="hist-marker" y1="6" y2="'+(H-27)+'"  stroke="#264734" stroke-dasharray="3 3"/></svg>'
  }
  function paint(busy){
    loading=busy
    const rows=days.map(converted)
    const n=rows.filter(Boolean).length,missing=span-n
    lastValid=rows.map(Boolean).lastIndexOf(true)
    W=326;H=192
    if(modal.open){
      W=Math.max(270,el('plot').clientWidth)
      H=Math.max(132,el('plot').clientHeight)
      el('heading').textContent=labels[series]+(series==='ratio'?'':inTwd()?' · 新台幣':' · 美元')
      if(series!=='ratio'&&series!=='compare')el('heading').textContent+='／'+weight.selectedOptions[0].textContent
      el('heading').textContent+=' · '+(span===365?'1 年':span+' 天')
    }
    el('count').textContent='有效資料 '+n+'／'+span+' 天'+(!loading&&missing?' · 缺 '+days.filter((d,i)=>!rows[i]).slice(0,3).map(d=>d.slice(5).replace('-','/')).join('、')+(missing>3?' 等日期':''):'')
    el('status').textContent=loading?'載入每日紀錄中… '+n+' / '+span:!n?'尚未取得歷史資料，請稍後重試。':missing?'已取得 '+n+' 天，另有 '+missing+' 天缺少資料。':'已取得 '+n+' 天的每日參考值。'
    el('retry').hidden=loading||!missing
    const dual=series==='compare'
    el('visual').hidden=!n||dual&&!rows[0]
    el('expand').hidden=el('visual').hidden
    if(dual&&!rows[0]&&!loading)el('status').textContent='缺少首日資料，無法計算漲跌幅。請改選其他區間或重試。'
    if(!el('visual').hidden){
      if(dual)dualChart(rows)
      else{
        const values=rows.filter(Boolean).map(q=>q[series])
        const low=Math.min(...values),high=Math.max(...values)
        const when=v=>days[rows.findIndex(q=>q?.[series]===v)].slice(span>30?2:5).replaceAll('-','/')
        el('min-date').textContent=when(low)
        el('max-date').textContent=when(high)
        el('low').textContent=number(low)
        el('high').textContent=number(high)
        el('mean').textContent=number(values.reduce((a,b)=>a+b,0)/n)
        const first=rows[0]?.[series],last=rows[span-1]?.[series]
        const pct=first&&last?Math.round((last/first-1)*10000)/100:null
        el('change').textContent=pct===null?'—':(pct>0?'+':'')+number(pct||0)+'%'
        el('change').dataset.sign=pct>0?'up':pct<0?'down':'flat'
        chart(rows,low,high)
      }
      el('slider').max=span-1
      inspect(dual&&!pinned?span-1:days.includes(selected)?days.indexOf(selected):dual?span-1:rows.map(Boolean).lastIndexOf(true))
    }
    if(modal.open&&visual.hidden)modal.close()
    if(footer)clearControls()
    el('rows').innerHTML=days.map((d,i)=>{
      const q=rows[i]
      return '<tr><th scope="row">'+d.slice(2).replaceAll('-','/')+'</th>'+(q?'<td>'+number(q.gold)+'</td><td>'+number(q.silver)+'</td><td>'+number(q.ratio)+'</td>':'<td colspan="3">'+(loading?'讀取中':'無資料')+'</td>')+'</tr>'
    }).reverse().join('')
  }
  async function archive(signal){
    const ctrl=new AbortController(),abort=()=>ctrl.abort(),timer=setTimeout(abort,5000)
    signal.addEventListener('abort',abort,{once:true})
    try{
      const r=await fetch('https://raw.githubusercontent.com/zero168-6688/tw-gold-silver/twgs-archive/quotes.json',{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer'})
      if(!r.ok)return
      const data=await r.json()
      if(signal.aborted)return
      for(const d of dates(base,365)){
        const q=data?.[d]
        if(!valid(cache.get(d)?.fx)&&[q?.gold,q?.silver,q?.fx].every(valid)&&valid(q.gold/q.silver))
          cache.set(d,{gold:q.gold,silver:q.silver,fx:q.fx,ratio:q.gold/q.silver})
      }
    }catch{}finally{clearTimeout(timer);signal.removeEventListener('abort',abort)}
  }
  async function load(n,attempt=0,keep=false){
    clearTimeout(retryTimer)
    if(!attempt)drag=null
    active?.abort()
    active=new AbortController()
    const signal=active.signal
    lastCheck=Date.now();base=today();span=n;days=dates(base,n)
    if(!attempt&&!keep){selected=null;pinned=false}
    el('range').textContent=days[0]+' 至 '+days[n-1]
    document.querySelectorAll('[data-days]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.days)===span)))
    if((!attempt||span>30)&&days.some(d=>!converted(d))){
      paint(true)
      await archive(signal)
      if(signal.aborted)return
      if(!pinned)selected=null
    }
    const pending=days.filter(d=>!converted(d)).slice(span>30?-3:-span)
    paint(!!pending.length)
    let failures=0
    async function worker(){
      while(pending.length&&!signal.aborted&&failures<6){
        const d=pending.pop(),q=await readDay(d,signal,attempt)
        if(signal.aborted)return
        if(q&&(!inTwd()||valid(q.fx))){cache.set(d,q);failures=0}
        else if(q){if(!cache.has(d))cache.set(d,q);failures++}
        else failures++
        if(series!=='compare'&&converted(d)&&!pinned&&(!selected||d>selected))selected=d
        paint(true)
      }
    }
    await Promise.all([worker(),worker(),worker()])
    if(signal.aborted)return
    const oldest=dates(base,365)[0]
    for(const d of cache.keys())if(d<oldest)cache.delete(d)
    try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(cache)))}catch{}
    paint(false)
    if(attempt<2&&days.some(d=>!converted(d))){
      el('status').textContent+=' 將自動重試。'
      retryTimer=setTimeout(()=>{
        if(signal.aborted)return
        if(days.every(converted))return
        if(document.hidden){lastCheck=0;return}
        load(span,attempt+1)
      },attempt===0?4000:20000)
    }
  }
  document.querySelectorAll('[data-series]').forEach(b=>b.onclick=()=>setSeries(b.dataset.series))
  const prefKey='twgs:history-options:v1'
  const unavailable=()=>el('pref-note').textContent='瀏覽器未允許儲存偏好'
  try{
    const pref=JSON.parse(localStorage.getItem(prefKey)||'{}')
    if(['usd','twd'].includes(pref?.currency))currency.value=pref.currency
    if(['31.1034768','3.75','1'].includes(pref?.weight))weight.value=pref.weight
    if([7,14,30,90,180,365].includes(pref?.span))span=pref.span
  }catch(e){if(!(e instanceof SyntaxError))unavailable()}
  function savePrefs(){
    try{
      localStorage.setItem(prefKey,JSON.stringify({currency:currency.value,weight:weight.value,span}))
      el('pref-note').textContent='偏好已存於此瀏覽器'
    }catch{unavailable()}
  }
  el('reset').onclick=()=>{
    currency.value='usd';weight.value='31.1034768'
    try{localStorage.removeItem(prefKey);el('pref-note').textContent='已重設走勢圖偏好'}catch{unavailable()}
    setSeries(series)
    return load(7)
  }
  currency.onchange=weight.onchange=()=>{setSeries(series);savePrefs()}
  setSeries(series)
  document.querySelectorAll('[data-days]').forEach(b=>b.onclick=()=>{const request=load(Number(b.dataset.days));savePrefs();return request})
  el('retry').onclick=()=>load(span)
  el('slider').oninput=e=>{pinned=true;inspect(Number(e.target.value))}
  function step(delta){
    pinned=true
    inspect(Math.max(0,Math.min(span-1,days.indexOf(selected)+delta)))
  }
  el('prev').onclick=()=>step(-1)
  el('next').onclick=()=>step(1)
  el('latest').onclick=()=>{
    if(lastValid<0)return
    pinned=true
    inspect(lastValid)
  }
  const visual=el('visual')
  const footer=document.querySelector?.('body > footer')
  function clearControls(){
    if(!footer)return
    const box=el('controls').getBoundingClientRect()
    const top=footer.getBoundingClientRect().top
    footer.classList.toggle('hist-clear',!modal.open&&!visual.hidden&&box.top<window.innerHeight&&box.bottom>top-6)
  }
  function redraw(){
    if(modal.open){
      if(visual.hidden){modal.close();return}
      paint(loading)
    }
    clearControls()
  }
  el('expand').onclick=()=>{
    if(modal.open||visual.hidden)return
    el('slot').style.minHeight=visual.offsetHeight+'px'
    el('stage').append(visual)
    modal.showModal()
    document.documentElement.classList.add('hist-lock')
    drag=null
    redraw()
  }
  el('close').onclick=()=>modal.close()
  modal.onclose=()=>{
    document.documentElement.classList.remove('hist-lock')
    el('slot').append(visual)
    el('slot').style.minHeight=''
    drag=null
    paint(loading)
    el('expand').focus({preventScroll:true})
    clearControls()
  }
  window.addEventListener('resize',redraw)
  window.addEventListener('scroll',clearControls,{passive:true})
  if(typeof ResizeObserver!=='undefined'){
    new ResizeObserver(clearControls).observe(el('controls'))
    new ResizeObserver(()=>{
      const area=el('plot')
      if(modal.open&&!visual.hidden&&(W!==Math.max(270,area.clientWidth)||H!==Math.max(132,area.clientHeight)))redraw()
    }).observe(el('plot'))
  }
  const plot=el('plot')
  function pointAt(e){
    const box=plot.getBoundingClientRect()
    if(!box.width)return
    pinned=true
    const fraction=((e.clientX-box.left)*W/box.width-left())/(W-(modal.open?24:19)-left())
    inspect(Math.min(span-1,Math.max(0,Math.round(fraction*(span-1)))))
  }
  plot.onpointerdown=e=>{
    if(e.isPrimary===false||e.button!==0)return
    drag=e.pointerId
    plot.setPointerCapture?.(drag)
    pointAt(e)
  }
  plot.onpointermove=e=>{if(drag===e.pointerId)pointAt(e)}
  plot.onpointerup=plot.onpointercancel=plot.onlostpointercapture=e=>{
    if(drag===e.pointerId)drag=null
  }
  plot.onclick=pointAt
  function refresh(){
    if(!document.hidden&&(today()!==base||!loading&&Date.now()-lastCheck>3600000&&days.some(d=>!converted(d))))load(span)
  }
  window.addEventListener('pageshow',refresh)
  document.addEventListener('visibilitychange',refresh)
  setInterval(refresh,60000)
  load(span)
})()
