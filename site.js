const $=s=>document.querySelector(s),menu=$('#menu'),toggle=$('#toggle'),app=$('#app')
const sections={prices:'行情查詢',atlas:'金銀圖鑑',learn:'金銀百科',guide:'交易指南'}
const entries=Object.entries(sections),link=(k,v)=>'<a href="#'+k+'">'+v+'</a>'
const calc='<a class="cta" href="calc/index.html">'+$('#tool svg').outerHTML+'開啟計算機</a>'
const bot='https://rate.bot.com.tw/gold/?Lang=zh-TW', mint='https://www.mint.ca/en/shop/bullion-products/silver-maple-leaf-bullion-coin'
const out=(url,title)=>'<a class="out" href="'+url+'" rel="noopener noreferrer" target="_blank">'+title+'</a>'
const qa=(a,b)=>'<details><summary>'+a+'</summary><p>'+b+'</p></details>'
const pages={
prices:'<p>以下連結會另開網站。請核對商品、重量與報價時間，再回來手動輸入。</p><h2>賣出黃金</h2><p>查找手上那款實體黃金的「本行買入」價格。黃金存摺與實體條塊分別報價。</p>'+out(bot,'臺灣銀行｜新臺幣黃金牌價')+'<h2>買入白銀</h2><p>選擇現貨銀幣或銀條，記下同一規格的現金賣出總價。下方提供不同商家的查價入口。</p>'+out('https://truney.com/','TRUNEY｜貴金屬商品')+out('https://shiny.com.tw/buy/live-board','Shiny｜白銀行情'),
atlas:'<div class="art thumb coin"></div><h2>加拿大楓葉銀幣</h2><p>常見投資版含 1 金衡盎司純銀，純度 99.99%。比較不同年份時，也要核對版別及包裝。</p>'+link('maple','閱讀楓葉銀幣介紹 ›')+'<h2>白銀條塊</h2><p>從小克重到公斤裝都有。比較時先看條面標示的重量、成色和鑄造廠，再核對商家的回收規定。</p><h2>黃金條塊</h2><p>同一廠牌可能同時有公克、台兩及金衡盎司規格。保留購買憑證與完整包裝，回售前先查原銷售機構的條件。</p>'+out('https://www.bot.com.tw/tw/personal-banking/precious-metals/business-profile/Gold-Bars','臺灣銀行｜黃金條塊規格與回售'),
learn:qa('為什麼實體金銀比和國際金銀比不同？','國際金銀比通常採相同重量的市場報價。這裡試算的是賣出黃金、買入白銀，兩筆價格已反映不同的買賣價差及商品溢價。')+qa('金銀比 1：60 代表什麼？','依你輸入的價格，賣掉 1 公克黃金的錢約可買到 60 公克白銀。若只買整枚銀幣，還要按每枚重量取整數。')+qa('金衡盎司與公克怎麼換算？','1 金衡盎司等於 31.1034768 公克。報價若標示 troy oz 或 oz t，請選金衡盎司。')+qa('什麼是溢價？','實體商品價格超過所含金屬參考價值的部分。例如純銀價值為 1,800 元，銀幣售價 1,980 元，溢價為 180 元，約為 10%。')+'<h2>延伸閱讀</h2>'+link('articles','查看全部文章 ›'),
guide:'<h2>01　確認黃金能否回售</h2><p>核對購買來源、品名、憑證和包裝。確認符合回售條件後，才採用該商品的買入價。</p>'+out('https://www.bot.com.tw/tw/personal-banking/precious-metals/business-profile/Gold-Bars','臺灣銀行｜回售條件')+'<h2>02　核對現貨銀幣</h2><p>確認現金價是單枚還是整管，並確認現貨數量。若報價是一管 20 枚，每枚 1 金衡盎司，計算機應填整管總價和 20 金衡盎司。</p><h2>03　核算實際可買數量</h2><p>例如賣金取得 120,000 元，扣掉 100 元運費後，若每枚銀幣 2,000 元，可買 59 枚，剩 1,900 元。計算機的重量比未自動扣除運費。</p>'+out('https://truney.com/sell-us','TRUNEY｜回收品項與條件'),
about:'<p>台灣金銀網 V1.1 私人測試版</p><p>提供台灣實體黃金與白銀的查價入口、重量換算與交易知識。圖片為設計示意，請以鑄幣廠公布的實物規格為準。</p><h2>資料與隱私</h2><p>計算機將報價留在此瀏覽器的本機儲存空間，可從計算機清除。本站程式沒有加入廣告、分析追蹤或上傳輸入內容的功能。網站代管服務可能處理登入及連線資訊。</p><p>站外連結會另開網站，適用各站的隱私政策。試算僅供參考，成交以商家確認為準。</p>'}
const stories=[
['bars','銀幣與銀條怎麼選？','photo','<p>比較兩件商品時，先寫下每件的純銀重量和現金總價，再看自己希望一次買賣多少。</p><h2>用相同重量比較</h2><p>假設 1 金衡盎司銀幣售價 2,000 元，每克約 64.30 元。另一款 100 公克銀條售價 6,000 元，每克為 60 元。這組例子中，銀條每克便宜約 4.30 元。</p><h2>留意日後如何出售</h2><p>持有多枚小銀幣，可以按枚出售。單根大銀條通常需要整根交易。若考慮日後分批出售，可先問商家接受哪些品牌、如何估價，以及是否要求原包裝。</p><p>最後把運費和可能的檢測費算進去，再比較相同預算實際能買到的重量。</p>'],
['weight','黃金一錢等於幾公克？','thumb','<p>台灣常用的 1 台錢等於 3.75 公克，10 台錢為 1 台兩，也就是 37.5 公克。</p><h2>看到每錢報價怎麼算？</h2><p>假設每台錢 15,000 元，除以 3.75 後就是每公克 4,000 元。若手上的黃金重 2 台錢，試算時填總價 30,000 元、重量 2、單位台錢。</p><h2>常見重量速查</h2><p>1 台分 ＝ 0.375 公克<br>5 台錢 ＝ 18.75 公克<br>1 台兩 ＝ 37.5 公克<br>1 金衡盎司 ≈ 8.2943 台錢</p>'],
['maple','認識加拿大楓葉銀幣','thumb coin','<p>加拿大皇家鑄幣廠發行的標準楓葉投資銀幣，背面以楓葉為主題，面額為 5 加元。面額與市場上的白銀售價是兩個不同的數字。</p><h2>讀懂規格</h2><p>標準 1 金衡盎司版本的白銀純度為 99.99%。比較報價時，先確認是一般投資版或特殊紀念版，再確認年份與品相。</p><h2>換算整批重量</h2><p>如果 5 枚同規格銀幣的現金總價是 10,000 元，請輸入總價 10,000 元、重量 5、單位金衡盎司。不要把單枚價格當成整批總價。</p>'+out(mint,'加拿大皇家鑄幣廠｜官方規格')]]
const tools=[
  {name:'實體金銀比計算機',url:'calc/index.html',description:'輸入黃金與白銀報價，試算可換多少白銀。'},
  {name:'金銀重量換算',url:'#mass',description:'金衡盎司、公克、公斤、台兩、台錢互換。',icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="3"/><path d="M6 8h12l3 13H3Z"/><path d="M9 14h6"/></svg>'}
]
pages.tools='<ul class="tool-list">'+tools.map(({name,url,description,icon})=>
  '<li><a href="'+url+'">'+(icon||$('#tool svg').outerHTML)+'<span><b>'+name+'</b><small>'+description+'</small></span></a></li>'
).join('')+'</ul>'
const units=[['金衡盎司',31.1034768],['公克',1],['公斤',1000],['台兩',37.5],['台錢',3.75]]
const massFormat=new Intl.NumberFormat('zh-TW',{maximumFractionDigits:10})
function convertMass(raw,index){
  const s=raw.normalize('NFKC').trim()
  if(!s)return []
  if(!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(s))return null
  const value=Number(s.replaceAll(',',''))
  const grams=value*units[index][1]
  if(!(grams>0)||!Number.isFinite(grams))return null
  return units.map(([,factor],i)=>i===index?value:grams/factor)
}
function renderMass(){
  app.innerHTML='<article class="paper"><a class="back" href="#tools">‹　工具中心</a><h1>金銀重量換算</h1>'+
    '<div class="mass-input"><label>重量<input id="mass-value" inputmode="decimal" maxlength="20" autocomplete="off" value="1" aria-describedby="mass-message"></label>'+
    '<label>單位<select id="mass-unit">'+units.map(([name])=>'<option>'+name+'</option>').join('')+'</select></label></div>'+
    '<div aria-live="polite"><p id="mass-message"></p><dl id="mass-results"></dl></div>'+
    '<details><summary>換算基準</summary><p>1 金衡盎司＝31.1034768 公克<br>1 公斤＝1,000 公克<br>1 台兩＝10 台錢＝37.5 公克<br>1 台錢＝3.75 公克</p><p>只換算重量，不計成色。結果最多顯示小數點後 10 位。</p></details></article>'
  const input=$('#mass-value'),select=$('#mass-unit'),msg=$('#mass-message')
  function refresh(){
    const idx=select.selectedIndex,values=convertMass(input.value,idx)
    msg.textContent=!values?'請輸入大於 0 的數字。':!values.length?'請輸入重量。':''
    msg.className=values?'':'error'
    msg.hidden=!msg.textContent
    input.setAttribute('aria-invalid',String(!values))
    $('#mass-results').innerHTML=units.map(([name],i)=>{
      const val=values?.[i]
      const display=val===undefined?'—':val<1e-10?'&lt; 0.0000000001':massFormat.format(val)
      return '<div class="'+(i===idx?'chosen':'')+'"><dt>'+name+'</dt><dd>'+display+'</dd></div>'
    }).join('')
  }
  input.oninput=select.onchange=refresh
  refresh()
}
const titles={mass:'金銀重量換算',tools:'工具中心',...sections,home:'首頁',articles:'精選文章',about:'關於本站',...Object.fromEntries(stories.map(s=>s.slice(0,2)))}
const menuOrder=['home','tools',...Object.keys(sections),'articles','about']
menu.innerHTML=menuOrder.map(key=>link(key,titles[key])).join('')
function show(open){menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open))}
toggle.onclick=()=>show(menu.hidden)
document.addEventListener('click',e=>{if(!toggle.contains(e.target))show(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){show(false);toggle.focus()}})
const feed='<div class="feed"><a href="#bars" class="feature"><span class="art photo"></span><h3>'+stories[0][1]+'</h3></a><div>'+stories.slice(1).map(([k,t,c])=>'<a class="row" href="#'+k+'"><span class="art '+c+'"></span><b>'+t+'</b></a>').join('')+'</div></div>'
function ratio(){
try{let a=JSON.parse(localStorage.getItem('tw-ratio-v1:'+new URL('./',location.href).pathname)).map(s=>{s=s.normalize('NFKC').trim();return /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(s)?Number(s.replaceAll(',','')):NaN})
if(a.length===6&&a.every(n=>n>0)){let [g,w,u,s,v,y]=a;let r=(g/(w*u))/(s/(v*y));if(isFinite(r))return '<strong style="font-size:clamp(24px,7.7vw,42px)">1 : '+r.toLocaleString('zh-TW',{minimumFractionDigits:2,maximumFractionDigits:2})+'</strong><small>上次試算・本機資料</small>'}}catch{}
return '<strong>1 : 60.00</strong><small>示意數據</small>'}
function render(){
const id=location.hash.slice(1),k=Object.hasOwn(titles,id)?id:'home',story=stories.find(x=>x[0]===k)
document.title=titles[k]+'｜台灣金銀網'
show(false)
if(k==='mass')renderMass()
else if(k==='home')app.innerHTML='<section class="banner"><div class="data">實體金銀比'+ratio()+'</div>'+calc+'</section><nav class="shortcuts">'+entries.map(([key,title],i)=>'<a class="shortcut" href="#'+key+'"><i class="art" style="--x:'+ [8,35.6,64.5,92][i]+'%"></i>'+title+'</a>').join('')+'</nav><div class="line"><h2>精選文章</h2><a href="#articles">查看全部　›</a></div>'+feed
else app.innerHTML='<article class="paper"><a class="back" href="'+(story?'#articles':'#home')+'">‹　'+(story?'全部文章':'回首頁')+'</a><h1>'+titles[k]+'</h1>'+(story?'<div class="art '+story[2]+'"></div>'+story[3]:pages[k]||feed)+(k==='tools'||k==='about'||k==='articles'?'':calc)+'</article>'
app.insertAdjacentHTML('beforeend','<div class="note"><a href="#about">台灣金銀網　V1.3 測試版　·　關於與隱私</a></div>')
document.querySelectorAll('.bar a').forEach(a=>{if(a.hash===(k==='tools'||k==='mass'?'#tools':story||k==='articles'?'#articles':'#home'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
window.scrollTo(0,0)}
window.onhashchange=render;window.onpageshow=render;render()
