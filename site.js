const $=s=>document.querySelector(s),menu=$('#menu'),toggle=$('#toggle'),app=$('#app')
const sections={prices:'行情查詢',atlas:'金銀圖鑑',learn:'金銀百科',guide:'交易指南'}
const entries=Object.entries(sections),link=(k,v)=>'<a href="#'+k+'">'+v+'</a>'
const calc='<a class="cta" href="calc/index.html">'+$('#tool svg').outerHTML+'開啟計算機</a>'
const bot='https://rate.bot.com.tw/gold/?Lang=zh-TW', mint='https://www.mint.ca/en/shop/bullion-products/silver-maple-leaf-bullion-coin'
const out=(url,title)=>'<a class="out" href="'+url+'" rel="noopener noreferrer" target="_blank">'+title+'</a>'
const learnGroups=[
  ['看懂行情',[
    ['金銀比 1：60 代表什麼？','以相同重量單位計價，黃金單價是白銀的 60 倍。假設 1 金衡盎司黃金可賣 12 萬元，1 金衡盎司白銀要 2,000 元，兩者相除就是 60。','calc/index.html','試算實體金銀比'],
    ['為什麼首頁有兩個金銀比？','國際金銀比用黃金和白銀的美元現貨參考價相除。首頁估算用折價後的黃金回收價除以含溢價的白銀購買價，兩者都按每金衡盎司計算。商品重量只影響每件估價。手動計算機則採用你輸入的價格。商家買賣價差、商品溢價和報價時間都可能讓結果不同。','#prices','查國際金銀行情'],
    ['美元金價怎麼換成每克台幣？','把每金衡盎司的美元價格乘上每美元可換的新台幣，再除以 31.1034768。例如 3,000 美元乘以匯率 32，再除以 31.1034768，約為每克 3,086.47 元。這是換算值，商家另有買賣報價。','#prices','看新台幣參考價']
  ]],
  ['認識重量與純度',[
    ['金衡盎司、台兩、台錢怎麼換算？','1 金衡盎司等於 31.1034768 公克。1 台兩是 10 台錢，也就是 37.5 公克。看到商品只寫 oz，先確認規格有標明 troy ounce，再選金衡盎司。','#mass','換算金銀重量'],
    ['純度 91.67% 的金幣也能含 1 盎司純金嗎？','可以。以 1 金衡盎司版美國鷹揚金幣為例，整枚約重 1.0909 金衡盎司，其中含 1 金衡盎司純金。比價時填純金重量 1 金衡盎司，直接用這個數字，不用再乘純度。','eagle-gold.html','查鷹揚金幣規格'],
    ['30 公克和 1 金衡盎司的銀幣差多少？','若兩者標示的都是純銀含量，1 金衡盎司就多了約 1.10 公克。比較兩枚銀幣時，把各自售價除以純銀公克數，就能看出哪枚每克成本較低。','#compare','比較每克成本']
  ]],
  ['算清買入成本',[
    ['什麼是溢價？怎麼算？','假設一枚銀幣的純銀參考價值是 1,800 元，售價是 1,980 元。多出的 180 元就是溢價，除以 1,800 元得出溢價率 10%。比較時請使用同一時間、同一幣別的參考價。','#premium','試算商品溢價'],
    ['整管銀幣在金銀比計算機怎麼填？','例如一管 20 枚，每枚含銀 1 金衡盎司，整管售價 40,000 元。白銀總價填 40000，重量填 20，單位選金衡盎司。若改用單枚價格，就填 2000 和 1。','calc/index.html','開啟實體金銀比計算機'],
    ['單價比較低，加上運費還划算嗎？','假設買 5 枚同款銀幣，甲店每枚 1,980 元，另收運費 150 元，合計 10,050 元。乙店每枚 2,000 元，免運，合計 10,000 元。這筆訂單在乙店少付 50 元。','#compare','比較含運成本']
  ]],
  ['回售與換銀',[
    ['我要賣黃金，該看買進還是賣出？','看銀行或商家的買進價，因為這筆交易是對方買進你的黃金。先確認對方接受這款商品，再核對重量、包裝和憑證要求。買銀幣時則看商家的賣出價。','#guide','查看交易前檢查項目'],
    ['金銀比是 1：60，就能買到 60 枚銀幣嗎？','還要看每枚重量和費用。例如賣金實收 120,000 元，每枚 1 金衡盎司的銀幣售價 2,000 元。先留 100 元運費，剩 119,900 元，最多買 59 枚，還餘 1,900 元。若只賣整管，還要按每管枚數計算。','#guide','核對實際可買數量'],
    ['回售價要多少才能打平？','假設 5 枚銀幣含運共花 10,000 元，這次賣出另需支付 100 元。要收回成本，5 枚合計要賣 10,100 元，平均每枚 2,020 元。已計入成本的費用只算一次。','#profit','試算損益與打平價']
  ]]
]
const learnHTML='<div class="learn"><p>點選問題展開解答。以下價格與匯率都是試算範例。</p>'+
  learnGroups.map(([title,items])=>'<h2>'+title+'</h2>'+items.map(([question,answer,url,label])=>
    '<details><summary>'+question+'</summary><p>'+answer+'</p><a href="'+url+'">'+label+' ›</a></details>'
  ).join('')).join('')+'</div><h2>延伸閱讀</h2>'+link('articles','查看全部文章 ›')
const quoteUnits=[['1 公克',1],['1 台錢',3.75],['1 台兩',37.5],['1 金衡盎司',31.1034768]]
const marketBoard=`<section id="market" aria-label="國際行情">
<div class="board">
<div class="across"><div><h2>國際金銀現貨參考價</h2><small>美元／金衡盎司</small></div><button id="quote-refresh" type="button">更新</button></div>
<div class="pair"><div><span class="gold">黃金</span><strong id="q-XAU">—</strong><small id="t-XAU">—</small></div>
<div><span>白銀</span><strong id="q-XAG">—</strong><small id="t-XAG">—</small></div></div>
<div class="across band"><b>國際金銀比</b><strong id="intl-ratio">—</strong></div>`
const marketSources=`<div class="src">行情來源　<a href="https://gold-api.com/" target="_blank" rel="noopener noreferrer">Gold API</a> · <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">Rates By Exchange Rate API</a></div>`
const dailyLinks='<nav class="daily-links" aria-label="行情專頁"><a href="gold.html">台灣黃金價格</a><a href="silver.html">台灣白銀價格</a><a href="ratio.html">每日金銀比</a></nav>'
const homeMarket=marketBoard+`
<div class="across home-fx"><div><b>美元兌新台幣</b><small id="home-fx-time">每日更新</small></div><strong id="home-rate">—</strong></div>
<div id="quotes-note" role="status"></div>
<div class="home-source">台灣時間 · ${marketSources}</div>
</div></section>`
const marketHTML=marketBoard+`</div>
<div class="stamp" id="quotes-note" role="status">讀取行情中…</div>
<div class="convert"><h2>新台幣參考價</h2><div id="fx-basis">讀取換算匯率中…</div><div class="stamp" id="fx-time"></div>
<table aria-label="金銀台幣換算"><thead><tr><th>重量</th><th>黃金（元）</th><th>白銀（元）</th></tr></thead><tbody id="nt-prices"></tbody></table>
<div class="src">不含實體商品溢價、買賣價差及手續費。匯率每日更新，僅供換算參考。</div></div>
${marketSources}
</section><h2>台灣實體金銀查價</h2>`
const quoteFeeds={XAU:'https://api.gold-api.com/price/XAU',XAG:'https://api.gold-api.com/price/XAG',USD:'https://open.er-api.com/v6/latest/USD'}
const quoteState={},cachePrefix='tw-metals:v1:'
const quoteTime=new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
const quoteMoney=n=>n.toLocaleString('zh-TW',{minimumFractionDigits:2,maximumFractionDigits:2})
function validQuote(q,now){
  return q&&Number.isFinite(q.value)&&q.value>0&&Number.isFinite(q.time)&&q.time>0&&q.time<=now+120000
}
function parseQuote(id,d,now){
  const fx=id==='USD'
  if(fx?(d.result!=='success'||d.base_code!=='USD'):(d.symbol!==id||(d.currency&&d.currency!=='USD')))throw Error('Unexpected quote')
  const q=fx?{value:d.rates.TWD,time:d.time_last_update_unix*1000}:{value:d.price,time:Date.parse(d.updatedAt)}
  if(!validQuote(q,now))throw Error('Invalid quote')
  return q
}
function showDaily(page,gold,silver,fx,same){
  const stamp=$('#daily-stamp')
  if(page==='ratio'){
    stamp.textContent=same?'黃金 '+quoteTime.format(gold.time)+' · 白銀 '+quoteTime.format(silver.time)+'（台灣時間）':'等待時間相近的金銀報價'
    return
  }
  const q=page==='gold'?gold:silver
  const unit=page==='gold'?3.75:31.1034768
  const nt=grams=>q&&fx?quoteMoney(q.value*fx.value*grams/31.1034768):'—'
  $('#daily-value').textContent=q&&fx?'NT$ '+nt(unit):'—'
  stamp.textContent=q?'現貨時間 '+quoteTime.format(q.time)+'（台灣）'+(fx?'':' · 等待有效匯率'):'等待現貨報價'
  document.querySelectorAll('[data-grams]').forEach(el=>el.textContent=nt(Number(el.dataset.grams)))
}
function showQuotes(){
  if(!$('#market'))return
  const now=Date.now()
  const [gold,silver,fx]=Object.keys(quoteFeeds).map(k=>quoteState[k]?.data)
  const problems=[]
  for(const [id,label] of [['XAU','黃金'],['XAG','白銀']]){
    const state=quoteState[id],q=state?.data
    $('#q-'+id).textContent=q?quoteMoney(q.value):'—'
    $('#t-'+id).textContent=q?quoteTime.format(q.time):state?.error?'暫無報價':'讀取中…'
    if(state?.error)problems.push(label+(q?'更新失敗，顯示舊報價':'暫時無法取得'))
    else if(q&&now-q.time>300000)problems.push(label+'資料已逾 5 分鐘，可能休市或延遲')
  }
  const same=gold&&silver&&Math.abs(gold.time-silver.time)<=300000
  if(gold&&silver&&!same)problems.push('金銀報價時間差過大，暫停計算比率')
  $('#intl-ratio').textContent=same?'1 : '+quoteMoney(gold.value/silver.value):'—'
  const busy=Object.values(quoteState).some(s=>s.busy)
  const button=$('#quote-refresh')
  button.disabled=busy
  button.textContent=busy?'更新中':'更新'
  const fxBad=quoteState.USD?.error
  const expired=fx&&now-fx.time>48*3600000
  if($('#home-rate')){
    if(dailyPage())showDaily(currentPage(),gold,silver,fx&&!expired?fx:null,same)
    else renderEstimate()
    $('#home-rate').textContent=fx&&!expired?fx.value.toFixed(4):'—'
    $('#home-fx-time').textContent=fx?'每日更新 · '+quoteTime.format(fx.time):fxBad?'暫無匯率':'讀取中…'
    if(expired)problems.push('匯率已過期')
    else if(fxBad)problems.push(fx?'匯率更新失敗，顯示舊匯率':'暫時無法取得匯率')
    $('#quotes-note').textContent=problems.join('。')
    return
  }
  $('#quotes-note').className='stamp'+(problems.length?' warn':'')
  $('#quotes-note').textContent=(problems.length?problems.join('。')+'。':'')+'台灣時間 · 金銀價自動更新，紅漲綠跌。'
  $('#fx-basis').textContent=fx?'換算依據　1 美元 ≈ '+fx.value.toFixed(4)+' 元':fxBad?'暫無匯率，無法換算':'讀取換算匯率中…'
  $('#fx-time').className='stamp'+(expired||fxBad?' warn':'')
  $('#fx-time').textContent=fx?(expired?'匯率已過期，暫停換算。':fxBad?'更新失敗，沿用先前匯率。':'')+'匯率更新於 '+quoteTime.format(fx.time)+'（台灣時間）':fxBad?'請稍後再試。':''
  $('#nt-prices').innerHTML=quoteUnits.map(([name,g])=>'<tr><th scope="row">'+name+'</th>'+[gold,silver].map(q=>'<td>'+(fx&&!expired&&q?quoteMoney(q.value*fx.value*(g/31.1034768)):'—')+'</td>').join('')+'</tr>').join('')
}
const quotePeriod=30000
async function requestQuote(id,manual){
  const now=Date.now(),s=quoteState[id]??={next:0}
  if(s.busy)return
  if(!s.data)try{
    const cached=JSON.parse(localStorage.getItem(cachePrefix+id))
    if(validQuote(cached,now)&&now-cached.time<7*86400000){
      s.data=cached
      if(Number.isFinite(cached.next))s.next=Math.max(s.next,Math.min(cached.next,now+(id==='USD'?86400000:30000)))
    }
  }catch{}
  if(now<s.next&&!(manual&&s.error&&now-s.attempt>=10000))return
  s.busy=true;s.attempt=now
  const ac=new AbortController(),timeout=setTimeout(()=>ac.abort(),10000)
  try{
    const r=await fetch(quoteFeeds[id],{credentials:'omit',referrerPolicy:'no-referrer',signal:ac.signal,cache:'no-store'})
    if(!r.ok)throw Error('Feed unavailable')
    const d=await r.json(),q=parseQuote(id,d,Date.now())
    if(s.data&&q.time<s.data.time)throw Error('Older quote')
    const next=d.time_next_update_unix*1000
    s.next=id==='USD'?Math.min(now+86400000,Math.max(now+3600000,Number.isFinite(next)?next+60000:now+3600000)):now+quotePeriod
    s.data=q;s.error=false
    try{localStorage.setItem(cachePrefix+id,JSON.stringify({...q,next:s.next}))}catch{}
  }catch{
    s.error=true;s.next=now+(id==='USD'?3600000:quotePeriod)
  }finally{clearTimeout(timeout);s.busy=false}
}
let quoteTimer,loadingQuotes=false
const marketActive=()=>!document.hidden&&!!$('#market')
function stopQuotes(){clearTimeout(quoteTimer)}
function scheduleQuotes(){
  stopQuotes()
  if(!marketActive()||loadingQuotes)return
  const due=Math.max(quoteState.XAU?.next||0,quoteState.XAG?.next||0)
  quoteTimer=setTimeout(()=>updateQuotes(),Math.max(0,due-Date.now()))
}
function flashQuote(selector,oldValue){
  const el=$(selector)
  if(!el||oldValue==null||el.textContent==='—')return
  const current=Number(el.textContent.replace('1 : ','').replaceAll(',',''))
  if(!Number.isFinite(current)||current===oldValue)return
  const cls=current>oldValue?'quote-up':'quote-down'
  el.classList.remove('quote-up','quote-down')
  el.classList.add(cls)
  setTimeout(()=>el.classList.remove(cls),1350)
}
function displayedValue(selector){
  const text=$(selector).textContent
  return text==='—'?null:Number(text.replace('1 : ','').replaceAll(',',''))
}
async function updateQuotes(manual=false){
  if(!marketActive()||loadingQuotes)return
  stopQuotes()
  const selectors=['#q-XAU','#q-XAG','#intl-ratio']
  const previous=selectors.map(displayedValue)
  const before=quoteState.XAU?.attempt
  const board=$('#market')
  loadingQuotes=true
  const requests=Object.keys(quoteFeeds).map(id=>requestQuote(id,manual))
  showQuotes()
  try{await Promise.all(requests)}
  finally{
    loadingQuotes=false
    if(marketActive()){
      showQuotes()
      if(manual&&before===quoteState.XAU?.attempt){
        const button=$('#quote-refresh')
        button.textContent='已快取'
        setTimeout(()=>{if(button.textContent==='已快取')button.textContent='更新'},1500)
      }
      if(board===$('#market'))selectors.forEach((key,i)=>flashQuote(key,previous[i]))
      scheduleQuotes()
    }
  }
}
function syncMarket(){
  stopQuotes()
  if(!marketActive())return
  $('#quote-refresh').onclick=()=>updateQuotes(true)
  if(loadingQuotes){showQuotes();return}
  updateQuotes()
}
document.addEventListener('visibilitychange',syncMarket)
window.addEventListener('pagehide',stopQuotes)
const guideSteps=[
  ['購買前，先確認總價',[
    '核對賣家與收款人。若對方臨時換帳號，先用官網公布的電話查證。',
    '確認品名、年份、純度、每件含金或含銀量，以及報價是單枚、整管或整箱。',
    '問清楚現貨數量、報價有效時間、含運總價、交貨方式，以及日後回收的條件。'
  ],'<p>一管 20 枚銀幣，每枚含銀 1 金衡盎司。用整管總價試算金銀比時，白銀重量就填 20 金衡盎司。</p>'+link('compare','比較含運成本 ›')],
  ['驗貨時，核對實物',[
    '對照同年份、同版本的官方圖片和規格，查看圖案、刻字、邊緣與尺寸。',
    '檢查封裝是否破損。若商品和證書都有序號，逐碼核對，並保留發票或收據。',
    '若實物和規格不符，先暫停交易，請可信賴的專業機構檢測。'
  ],'<p>外觀、重量和包裝相符仍無法保證真品。先確認拆封是否影響回售，避免自行刮磨或酸測。</p>'+link('atlas','查金銀圖鑑與規格 ›')+out('https://www.perthmint.com/customer-care/scams-and-counterfeits/tips-for-avoiding-fake-coins-and-bars','伯斯鑄幣廠｜防偽提醒（英文）')],
  ['回售前，算清實收金額',[
    '先問回收方是否接受這款商品、購買來源及目前品況，再確認要帶的證件與憑證。',
    '查同一規格的買進價。問清楚何時定價、檢測是否拆封、有哪些扣費，以及何時付款。',
    '確認檢測結果和扣費後的實收金額再成交。收款時自行核對到帳紀錄，保留交易明細。'
  ],'<p>例如向臺銀回售符合條件的黃金條塊，需備妥身分證件和原收據或統一發票正本，商品外觀也須符合規定。其他商家另有收購範圍。</p>'+link('profit','試算回售損益 ›')+out('https://www.bot.com.tw/tw/personal-banking/precious-metals/business-profile/Gold-Bars','臺灣銀行｜黃金條塊回售條件')+out('https://www.truney.com/en/sell-us','TRUNEY｜回收品項與條件')]
]
const guideHTML='<div class="trade-guide"><aside><strong>對方要求先匯款才能收款？</strong><p>先停止操作。不要點對方傳來的收款連結，也不要提供簡訊驗證碼。有疑問可撥 165 查證。</p></aside>'+
  '<p class="hint">依交易情境勾選已核對的項目。離開本頁後，勾選紀錄會清除。</p>'+
  guideSteps.map(([title,items,extra],i)=>'<section><h2>0'+(i+1)+'　'+title+'</h2><div class="checks">'+items.map(item=>'<label><input type="checkbox" autocomplete="off"><span>'+item+'</span></label>').join('')+'</div>'+extra+'</section>').join('')+
  '<h2>04　遇到疑似詐騙怎麼辦？</h2>'+
  '<details><summary>買家傳來付款截圖，催我寄貨</summary><p>先自行開啟銀行或交易平台的官方 App 查帳。若沒有入帳，暫停出貨。不要跟著對方提供的客服連結操作 ATM 或網銀。</p></details>'+
  '<details><summary>已經匯款或提供驗證碼</summary><p>立即透過銀行官方客服通報，請銀行協助處理帳戶或卡片風險。撥 165 尋求協助並儘速報警，保留對話、網址、對方帳號及轉帳紀錄。</p></details>'+
  out('https://165.npa.gov.tw/','警政署｜165 全民防騙網')+
  '<h2>賣金換銀，實際能買幾枚？</h2><p>假設賣金實收 120,000 元，先留 100 元運費，剩下 119,900 元。每枚銀幣 2,000 元，單枚購買最多可買 59 枚，餘 1,900 元。若只賣整管，每管 20 枚，同樣預算只能買 2 管，共 40 枚。</p><p>下方計算機顯示重量比，運費和整管限制需另外計算。</p></div>'
const pages={
prices:dailyLinks+marketHTML+'<p>以下連結會另開網站。請核對商品、重量與報價時間，再回來手動輸入。</p><h2>賣出黃金</h2><p>查找手上那款實體黃金的「本行買入」價格。黃金存摺與實體條塊分別報價。</p>'+out(bot,'臺灣銀行｜新臺幣黃金牌價')+'<h2>買入白銀</h2><p>選擇現貨銀幣或銀條，記下同一規格的現金賣出總價。下方提供不同商家的查價入口。</p>'+out('https://truney.com/','TRUNEY｜貴金屬商品')+out('https://shiny.com.tw/buy/live-board','Shiny｜白銀行情'),
barsGuide:'<h2>白銀條塊</h2><p>從小克重到公斤裝都有。比較時先看條面標示的重量、成色和鑄造廠，再核對商家的回收規定。</p><h2>黃金條塊</h2><p>同一廠牌可能同時有公克、台兩及金衡盎司規格。保留購買憑證與完整包裝，回售前先查原銷售機構的條件。</p>'+out('https://www.bot.com.tw/tw/personal-banking/precious-metals/business-profile/Gold-Bars','臺灣銀行｜黃金條塊規格與回售'),
learn:learnHTML,
guide:guideHTML,
about:"<p>台灣金銀網提供繁體中文的金銀行情、商品規格與換算工具。你可以先看國際現貨，再把手上的台幣報價換成相同重量，了解實際能換到多少黃金或白銀。</p>\n<h2>從哪裡開始？</h2><p>想看每台錢黃金或每公斤白銀的換算價，可到<a href=\"prices.html\">行情查詢</a>。手上有店家的現金報價，可用<a href=\"calc/index.html\">實體金銀比計算機</a>試算換購數量，或到<a href=\"tools.html\">工具中心</a>比較含運成本。</p>\n<h2>資料從哪裡來？</h2><p>國際金銀現貨參考價取自 <a href=\"https://gold-api.com/\">Gold API</a>，美元兌新台幣匯率取自 <a href=\"https://www.exchangerate-api.com/\">ExchangeRate-API</a>。歷史圖表使用 <a href=\"https://github.com/fawazahmed0/exchange-api\">Exchange API</a> 的每日資料及本站備份。請分別查看行情時間與圖表日期。</p>\n<h2>如何核對商品？</h2><p><a href=\"atlas.html\">金銀圖鑑</a>列出各款商品的規格與參考連結。圖示只協助分類，核對年份、重量和純度時，請以原廠規格與商品證明為準。</p>\n<h2>更正資料</h2><p>如果你發現數字、單位或連結有誤，請透過<a href=\"contact.html\">聯絡我們</a>提供頁面網址及可公開查證的來源。</p>"}
const stories=[
['bars','銀幣與銀條怎麼選？','photo','<p>比較兩件商品時，先寫下每件的純銀重量和現金總價，再看自己希望一次買賣多少。</p><h2>用相同重量比較</h2><p>假設 1 金衡盎司銀幣售價 2,000 元，每克約 64.30 元。另一款 100 公克銀條售價 6,000 元，每克為 60 元。這組例子中，銀條每克便宜約 4.30 元。</p><h2>留意日後如何出售</h2><p>持有多枚小銀幣，可以按枚出售。單根大銀條通常需要整根交易。若考慮日後分批出售，可先問商家接受哪些品牌、如何估價，以及是否要求原包裝。</p><p>最後把運費和可能的檢測費算進去，再比較相同預算實際能買到的重量。</p>'],
['weight','黃金一錢等於幾公克？','thumb','<p>台灣常用的 1 台錢等於 3.75 公克，10 台錢為 1 台兩，也就是 37.5 公克。</p><h2>看到每錢報價怎麼算？</h2><p>假設每台錢 15,000 元，除以 3.75 後就是每公克 4,000 元。若手上的黃金重 2 台錢，試算時填總價 30,000 元、重量 2、單位台錢。</p><h2>常見重量速查</h2><p>1 台分 ＝ 0.375 公克<br>5 台錢 ＝ 18.75 公克<br>1 台兩 ＝ 37.5 公克<br>1 金衡盎司 ≈ 8.2943 台錢</p>'],
['maple','認識加拿大楓葉銀幣','thumb coin','<p>加拿大皇家鑄幣廠發行的標準楓葉投資銀幣，背面以楓葉為主題，面額為 5 加元。面額與市場上的白銀售價是兩個不同的數字。</p><h2>讀懂規格</h2><p>標準 1 金衡盎司版本的白銀純度為 99.99%。比較報價時，先確認是一般投資版或特殊紀念版，再確認年份與品相。</p><h2>換算整批重量</h2><p>如果 5 枚同規格銀幣的現金總價是 10,000 元，請輸入總價 10,000 元、重量 5、單位金衡盎司。不要把單枚價格當成整批總價。</p>'+out(mint,'加拿大皇家鑄幣廠｜官方規格')]]
const tools=[
  {name:'實體金銀比計算機',url:'calc/index.html',description:'金換銀、銀換金，依回售價和買入價試算。'},
  {name:'金銀重量換算',url:'#mass',description:'金衡盎司、公克、公斤、台兩、台錢互換。',icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="3"/><path d="M6 8h12l3 13H3Z"/><path d="M9 14h6"/></svg>'},
  {name:'金銀溢價計算機',url:'#premium',description:'比較商品總價與金屬價值，算出溢價或折價。',icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5"/><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/></svg>'},
  {name:'金銀損益計算機',url:'#profit',description:'扣除賣出費用，試算損益、報酬率與打平價。',icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18M6 15l5-5 3 3 7-8M15 5h6v6"/></svg>'},
  {name:'金銀商品比價計算機',url:'#compare',description:'把重量、件數與運費換算成每克成本，比較哪款便宜。',icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M6 21h12M3 6h18M6 6l-4 9h8L6 6zm12 0-4 9h8l-4-9z"/></svg>'}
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
function premiumResult(price,weight,weightUnit,spot,quoteUnit,fx){
  const basis=weight*units[weightUnit][1]/units[quoteUnit][1]*spot*fx
  const delta=price-basis
  const percent=delta/basis*100
  if(!(basis>0)||!Number.isFinite(percent)||!Number.isFinite(basis))return null
  return {basis,delta,percent}
}
function renderPremium(){
  const options=units.map(([name])=>'<option>'+name+'</option>').join('')
  const field=(id,placeholder,value='')=>'<input id="pr-'+id+'" inputmode="decimal" maxlength="20" autocomplete="off" placeholder="'+placeholder+'" value="'+value+'">'
  app.innerHTML='<article class="paper premium"><a class="back" href="#tools">‹　工具中心</a><h1>金銀溢價計算機</h1>'+
    '<section class="banner" aria-live="polite"><div id="pr-title">溢價率</div><output id="pr-rate">—</output><div id="breakdown"></div></section>'+
    '<form id="pr-form"><label>商品總價（新台幣）'+field('price','輸入整筆購買金額')+'</label>'+
    '<div class="pair"><label>純金或純銀總重量'+field('weight','純金屬重量','1')+'</label><label>重量單位<select id="pr-unit">'+options+'</select></label></div>'+
    '<div class="pair"><label>參考現貨價'+field('spot','手動輸入單價')+'</label><label>報價幣別<select id="pr-currency"><option value="TWD">新台幣</option><option value="USD">美元</option></select></label></div>'+
    '<label>現貨價的計價單位<select id="pr-quote">'+units.map(([name])=>'<option>每'+name+'</option>').join('')+'</select></label>'+
    '<label id="pr-exchange" hidden>匯率（1 美元兌多少新台幣）'+field('fx','手動輸入匯率')+'</label>'+
    '<p class="sub">黃金請用金價，白銀請用銀價。多件商品請填合計重量與總價。</p>'+
    '<div class="actions"><button type="button" id="pr-demo">帶入銀幣範例</button><button type="button" id="pr-clear">清除</button></div></form>'+
    '<details><summary>溢價怎麼算？</summary><p>先將純金屬重量換成現貨價的計價單位，再乘以現貨價。美元報價另乘匯率，得到新台幣金屬價值。</p><p>溢價率＝（商品總價－金屬價值）÷ 金屬價值 × 100%。低於金屬價值時顯示折價。</p><p>範例為假設價格。1 金衡盎司銀幣售價 2,200 元，若同重量白銀現貨價為 2,000 元，溢價為 200 元（10%）。</p></details></article>'
  const el=id=>$('#pr-'+id),form=el('form'),info=$('#breakdown')
  const fmt=n=>Math.abs(n).toLocaleString('zh-TW',{minimumFractionDigits:2,maximumFractionDigits:2})
  function refresh(){
    const usd=el('currency').value==='USD'
    el('exchange').hidden=!usd
    let invalid=false
    const numbers=['price','weight','spot','fx'].map(id=>{
      const input=el(id)
      if(id==='fx'&&!usd)return 1
      const values=convertMass(input.value,1)
      input.setAttribute('aria-invalid',String(values===null))
      if(values===null)invalid=true
      return values?.[1]
    })
    const [price,weight,spot,fx]=numbers
    const ready=numbers.every(n=>n>0)
    const r=ready&&premiumResult(price,weight,el('unit').selectedIndex,spot,el('quote').selectedIndex,fx)
    el('title').textContent='溢價率'
    el('rate').textContent='—'
    if(!r){
      info.textContent=invalid?'請在標示欄位輸入大於 0 的數字。':ready?'數值超出範圍，請檢查輸入。':'填妥下方欄位即可試算'
      return
    }
    const even=Math.abs(r.percent)<1e-12
    const kind=even?'平價':r.delta<0?'折價':'溢價'
    el('title').textContent=even?kind:kind+'率'
    el('rate').textContent=even?'0.00%':Math.abs(r.percent)<0.005?'＜ 0.01%':fmt(r.percent)+'%'
    info.textContent='金屬價值 NT$ '+fmt(r.basis)+(even?'':' · '+kind+' NT$ '+fmt(r.delta))
  }
  form.onsubmit=e=>e.preventDefault()
  form.oninput=form.onchange=refresh
  el('clear').onclick=()=>{form.reset();refresh()}
  el('demo').onclick=()=>{form.reset();el('price').value='2200';el('spot').value='2000';refresh()}
  refresh()
}
function profitNumber(raw,optional=false){
  const s=raw.normalize('NFKC').trim()
  if(!s)return optional?0:null
  if(!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(s))return NaN
  const n=Number(s.replaceAll(',',''))
  return n<=1e12?n:NaN
}
function profitResult(cost,fees,qty,quote){
  const breakEven=(cost+fees)/qty
  if(quote===null)return {breakEven}
  const net=quote*qty-fees
  const diff=net-cost
  const gain=Math.abs(diff)<1e-12*Math.max(cost,1)?0:diff
  return {breakEven,net,gain,rate:gain/cost*100}
}
function renderProfit(){
  const field=(id,hint,value='')=>'<input inputmode="decimal" autocomplete="off" maxlength="20" id="pl-'+id+'" placeholder="'+hint+'" value="'+value+'" aria-describedby="pl-message">'
  const options=['整筆總價','每枚',...units.map(([name])=>'每'+name)]
  app.innerHTML='<article class="paper premium profit"><a class="back" href="#tools">‹　工具中心</a><h1>金銀損益計算機</h1>'+
    '<section class="banner" aria-live="polite"><div id="pl-title">預估損益</div><output id="pl-gain">—</output><div id="pl-rate">輸入成本與回售價即可試算</div>'+
    '<dl><div><dt>回售淨額</dt><dd id="pl-net">—</dd></div><div><dt id="pl-target">打平總價</dt><dd id="pl-even">—</dd></div></dl></section>'+
    '<form id="pl-form" autocomplete="off"><label>買入總成本（新台幣）'+field('cost','含買入時的運費、手續費')+'</label>'+
    '<div class="pair"><label>回售報價（元）'+field('quote','商家收購價')+'</label><label>報價方式<select id="pl-mode">'+options.map(s=>'<option>'+s+'</option>').join('')+'</select></label></div>'+
    '<label id="pl-qty-row" hidden><span id="pl-label">回售數量</span>'+field('qty','請輸入數量','1')+'</label>'+
    '<label>賣出費用合計（元）'+field('fees','選填，留空視為 0')+'</label>'+
    '<p id="pl-message" role="alert" hidden></p><p class="sub">只填這次要賣的部分所對應的買入成本。若報價已扣除費用，請勿重複扣款。</p>'+
    '<div class="actions"><button id="pl-demo" type="button">帶入銀幣範例</button><button id="pl-clear" type="button">清除</button></div></form>'+
    '<details><summary>損益與打平價怎麼算？</summary><p>回售淨額＝回售總價－賣出費用。損益＝回售淨額－買入總成本。報酬率＝損益 ÷ 買入總成本 × 100%。</p><p>打平總價＝買入總成本＋賣出費用。若按枚或重量報價，再除以回售數量，得到每單位打平價。打平價向上取至小數點後兩位。</p><p>範例為假設數字。5 枚銀幣買入總成本 10,000 元，每枚回售 2,200 元，扣掉 100 元費用後可拿回 10,900 元，獲利 900 元。</p></details></article>'
  const el=id=>$('#pl-'+id),form=el('form')
  const money=n=>'NT$ '+n.toLocaleString('zh-TW',{minimumFractionDigits:2,maximumFractionDigits:2})
  function update(){
    const mode=el('mode').selectedIndex
    el('qty-row').hidden=mode===0
    el('label').textContent=mode===1?'回售數量（枚）':mode>1?'回售重量（'+units[mode-2][0]+'）':'回售數量'
    el('target').textContent=mode?options[mode]+'打平價':'打平總價'
    let error=''
    function read(id,name){
      const input=el(id),n=profitNumber(input.value,id==='fees')
      const bad=Number.isNaN(n)||(id==='cost'&&n===0)||(id==='qty'&&n!==null&&(n===0||mode===1&&!Number.isInteger(n)))
      input.setAttribute('aria-invalid',String(bad))
      if(bad&&!error)error=name+(id==='qty'&&mode===1?'請填正整數。':id==='cost'||id==='qty'?'請填大於 0 的有效數字。':'請填 0 或正數。')
      return n
    }
    const cost=read('cost','買入總成本'),fees=read('fees','賣出費用'),qty=mode?read('qty','回售數量'):1,quote=read('quote','回售報價')
    const result=!error&&cost&&qty?profitResult(cost,fees,qty,quote):null
    el('message').hidden=!error
    el('message').textContent=error
    el('title').textContent='預估損益'
    el('gain').textContent=el('net').textContent='—'
    el('even').textContent=result?money(Math.ceil(Number((result.breakEven*100).toPrecision(15)))/100):'—'
    if(!result||quote===null){
      el('rate').textContent=error?'請檢查輸入欄位':result?'輸入回售報價即可試算損益':'請填寫買入總成本與回售資料'
      return
    }
    const {net,gain,rate}=result
    el('title').textContent=gain>0?'預估獲利':gain<0?'預估虧損':'損益兩平'
    el('gain').textContent=money(Math.abs(gain))
    el('rate').textContent='報酬率 '+(rate>0?'+':'')+rate.toFixed(2)+'%'
    el('net').textContent=money(net)
  }
  form.onsubmit=e=>e.preventDefault()
  form.oninput=form.onchange=update
  el('clear').onclick=()=>{form.reset();update()}
  el('demo').onclick=()=>{
    form.reset()
    el('cost').value='10000';el('quote').value='2200';el('mode').selectedIndex=1
    el('qty').value='5';el('fees').value='100';update()
  }
  update()
}
const selectedForCompare=new Set()
const compareKey='twgs.compare.selection'
function specsForCompare(){
  const specs=catalog.map(c=>({id:c[0],name:c[1],metal:c[2],purity:c[3],...coinSpec(c),basis:'純金屬含量'}))
  for(const [id,name,metal,amount,purity] of bars){
    let [n,unit]=amount.split(' '),weight=Number(n),basis='按標示規格概算'
    if(id==='bot-tael'||id==='bot-swiss'){
      weight=Number((weight*units.find(u=>u[0]===unit)[1]*Number(purity)/100).toFixed(6))
      unit='公克';basis='依總重與純度估算'
    }
    if(id==='royal-100g'){weight=3.215;unit='金衡盎司';basis='約含純銀'}
    specs.push({id,name,metal,amount,purity,weight,unit,basis})
  }
  return new Map(specs.map(s=>[s.id,s]))
}
function pickFavorites(){
  const chosen=selectedForCompare, specs=specsForCompare(),fav=window.twFavorites
  for(const id of chosen)if(!fav.has(id))chosen.delete(id)
  const bar=$('#pick-bar')
  if(!bar)return
  bar.hidden=!fav.size()
  const inputs=[]
  function sync(){
    const first=specs.get([...chosen][0])
    for(const [box,id] of inputs){
      box.checked=chosen.has(id)
      box.disabled=!box.checked&&(chosen.size>=3||!!first&&first.metal!==specs.get(id).metal)
    }
    $('#pick-go').disabled=!chosen.size
    $('#pick-go').textContent='帶入比價（'+chosen.size+'）'
    $('#pick-note').textContent=first?'已選'+(first.metal==='金'?'黃金':'白銀')+' · 最多 3 款':'勾選 1 至 3 款同類金屬'
    $('#pick-reset').hidden=!chosen.size
  }
  for(const row of document.querySelectorAll('#atlas-list .fav-row')){
    const id=row.querySelector('.fav-star').id.slice(4)
    const label=document.createElement('label'),box=document.createElement('input')
    box.type='checkbox';box.setAttribute('aria-label','比價 '+specs.get(id).name+' '+specs.get(id).amount)
    label.className='pick-check';label.append(box);row.prepend(label)
    inputs.push([box,id])
    box.onchange=()=>{if(box.checked)chosen.add(id);else chosen.delete(id);sync()}
  }
  $('#pick-reset').onclick=()=>{chosen.clear();sync()}
  $('#pick-go').onclick=()=>{
    try{sessionStorage.setItem(compareKey,JSON.stringify([...chosen]))}
    catch{$('#fav-error').textContent='無法暫存選擇，請到工具中的商品比價計算機選取收藏。';return}
    location.assign('compare.html#picked')
  }
  sync()
}
function compareItem(price,qty,weight,unit,fee){
  const cost=price*qty+fee
  const grams=weight*units[unit][1]*qty
  return {cost,grams,perGram:cost/grams}
}
function renderCompare(){
  const options=units.map(([name])=>'<option>'+name+'</option>').join('')
  const field=(id,hint,value='')=>'<input id="'+id+'" inputmode="decimal" maxlength="20" autocomplete="off" placeholder="'+hint+'" value="'+value+'">'
  const cards=['A','B','C'].map((letter,i)=>{
    const id='cmp-'+i+'-'
    return '<form id="'+id+'box" autocomplete="off" aria-label="商品 '+letter+'"'+(i===2?' hidden':'')+'>'+
      '<div class="cmp-head"><strong>商品 '+letter+'</strong><span id="'+id+'unitprice">每克 —</span></div>'+
      '<label>從收藏選取<select id="'+id+'product"></select></label><p class="cmp-summary" hidden id="'+id+'spec"></p>'+
      '<div class="pair"><label>每件現金價（元）'+field(id+'price','未含運費')+'</label><label>件數'+field(id+'qty','件數','1')+'</label></div>'+
      '<div class="pair"><label>每件純金屬重量'+field(id+'weight','純金或純銀')+'</label><label>重量單位<select id="'+id+'unit">'+options+'</select></label></div>'+
      '<label>整筆運費及其他費用（元）'+field(id+'fee','選填，留空視為 0')+'</label>'+
      '<p class="cmp-summary" id="'+id+'summary"></p>'+
      (i===2?'<button type="button" class="cmp-remove" id="cmp-remove">移除商品 C</button>':'')+'</form>'
  }).join('')
  app.innerHTML='<article class="paper premium compare"><a class="back" href="#tools">‹　工具中心</a><h1>金銀商品比價計算機</h1>'+
    '<p class="sub">請比較同一種金屬，以新台幣輸入。重量填每件的純金或純銀含量，不含包裝與其他金屬。</p>'+
    '<a class="fav-link" href="atlas.html#favorites">從我的金銀收藏挑選 ›</a>'+
    '<section class="cmp-spot"><div class="cmp-head"><strong>現貨參考價</strong><button type="button" id="cmp-update">更新行情</button></div><div class="pair"><label>比較金屬<select id="cmp-metal"><option value="銀">白銀</option><option value="金">黃金</option></select></label><label>每克新台幣（選填）'+field('cmp-spot','留空採行情')+'</label></div><p class="cmp-summary" id="cmp-stamp"></p>'+marketSources+'</section>'+
    '<div class="cmp-actions"><button id="cmp-demo">帶入銀幣與銀條範例</button><button id="cmp-clear">全部清除</button></div>'+
    cards+'<button id="cmp-add">＋ 加入商品 C</button>'+
    '<section class="banner" aria-live="polite"><div>含費用的每克成本</div><output id="cmp-result">等待比價</output><div id="cmp-ranking"></div></section>'+
    '<details><summary>怎麼比較不同規格？</summary><p>每克成本＝（每件價格 × 件數＋整筆費用）÷（每件純金屬公克數 × 件數）。若標示的是純金屬重量，直接填入，不需再乘純度。</p><p>範例為假設價格。商品 A 是 3 枚各含 1 金衡盎司純銀的銀幣，商品 B 是 1 條含 100 公克純銀的銀條。含費溢價率＝（每克成本 ÷ 同金屬每克現貨價 − 1）× 100%。負值代表折價。收藏商品按圖鑑規格帶入，若證書另列純重，可選「自行輸入重量」。比較的是每克成本，未計收藏價值或未來回售價格。</p></details></article>'
  const el=id=>$('#cmp-'+id)
  const amt=n=>n.toLocaleString('zh-TW',{minimumFractionDigits:2,maximumFractionDigits:2})
  const per=n=>n<0.005?'＜0.01':amt(n)
  const specs=specsForCompare()
  const product=i=>specs.get(el(i+'-product').value)
  function populate(){
    for(let i=0;i<3;i++){
      const box=el(i+'-product'),old=box.value
      box.replaceChildren(new Option('自行輸入重量',''))
      for(const x of specs.values())if(window.twFavorites?.has(x.id)||old===x.id)
        box.add(new Option(x.name+' · '+x.amount,x.id))
      box.value=old
    }
  }
  function apply(i){
    const x=product(i),item=k=>el(i+'-'+k)
    item('spec').hidden=!x
    item('spec').textContent=x?x.name+' · '+x.amount+' · 純度 '+x.purity+'%（'+x.basis+'）':''
    item('weight').value=x?x.weight:''
    item('unit').selectedIndex=x?units.findIndex(u=>u[0]===x.unit):0
    item('weight').readOnly=!!x
    item('unit').disabled=!!x
  }
  let loading=false
  async function loadSpot(){
    if(loading)return
    loading=true
    el('update').disabled=true;el('update').textContent='更新中…'
    await Promise.all(Object.keys(quoteFeeds).map(id=>requestQuote(id,true)))
    loading=false
    if(!el('update'))return
    el('update').disabled=false;el('update').textContent='更新行情'
    refresh()
  }
  function spot(metal){
    const custom=el('spot').value.trim(),stamp=el('stamp')
    if(custom){
      const n=profitNumber(custom)
      stamp.textContent=n>0?'使用自訂每克現貨價，點更新行情可切回自動報價':'請填大於 0 的每克現貨價'
      return n>0?n:null
    }
    const a=quoteState[metal==='金'?'XAU':'XAG'],b=quoteState.USD
    const q=a?.data,fx=b?.data,now=Date.now()
    if(!q||!fx||now-fx.time>48*3600000||now-q.time>300000||a.error||b.error){
      stamp.textContent=loading?'讀取行情中…':'行情未取得或已過期，請更新或輸入每克現貨價。'
      return null
    }
    const value=q.value*fx.value/units[0][1]
    stamp.textContent='每克 NT$ '+amt(value)+' · 現貨 '+quoteTime.format(q.time)+' · 匯率 '+quoteTime.format(fx.time)+'（台灣時間）'
    return value
  }
  function useMetal(m){
    if(el('metal').value!==m){el('metal').value=m;el('spot').value=''}
  }
  function refresh(){
    const metals=new Set([0,1,2].filter(i=>!el(i+'-box').hidden&&product(i)).map(i=>product(i).metal))
    el('metal').disabled=!!metals.size
    if(metals.size===1)useMetal([...metals][0])
    const basis=spot(el('metal').value)
    if(metals.size>1)el('stamp').textContent='請改選相同金屬，才能比價。'
    const rows=[],missing=[]
    for(const [i,letter] of ['A','B','C'].entries()){
      const item=k=>el(i+'-'+k)
      if(item('box').hidden)continue
      let error=''
      function read(key,label){
        const input=item(key),n=profitNumber(input.value,key==='fee')
        const invalid=Number.isNaN(n)||(n!==null&&key!=='fee'&&n<=0)||(key==='qty'&&n!==null&&!Number.isInteger(n))
        input.setAttribute('aria-invalid',String(invalid))
        if(invalid&&!error)error=label+(key==='qty'?'請填正整數。':key==='fee'?'請填 0 或正數。':'請填大於 0 的數字。')
        return n
      }
      const price=read('price','價格'),qty=read('qty','件數'),weight=read('weight','重量'),fee=read('fee','費用')
      const note=item('summary')
      note.className='cmp-summary'+(error?' error':'')
      if(error||!price||!qty||!weight){
        missing.push(letter)
        item('unitprice').textContent='每克 —'
        note.textContent=error
        note.hidden=!error
        continue
      }
      const row=compareItem(price,qty,weight,item('unit').selectedIndex,fee)
      rows.push({...row,letter})
      note.hidden=false
      note.textContent='合計 NT$ '+amt(row.cost)+' · 純重 '+massFormat.format(row.grams)+' 公克'
      item('unitprice').textContent='每克 NT$ '+per(row.perGram)
      if(metals.size<2){
        const pct=basis?(row.perGram/basis-1)*100:null
        note.textContent+=' · 含費溢價率 '+(Number.isFinite(pct)?(pct>0?'+':'')+pct.toFixed(2)+'%':'—')
      }
    }
    if(metals.size>1){
      el('result').textContent='金銀請分開比較'
      el('ranking').textContent='請選擇同一種金屬的商品'
      return
    }
    if(rows.length===1 && missing.length===1 && el('2-box').hidden && !el('1-price').value && !product(1) && product(0) && rows[0].letter==='A'){
      el('result').textContent='每克 NT$ '+per(rows[0].perGram)
      el('ranking').textContent='再填商品 B 即可比較成本'
      return
    }
    if(missing.length){
      el('result').textContent='等待比價'
      el('ranking').textContent='請填妥商品 '+missing.join('、')+' 的資料'
      return
    }
    rows.sort((a,b)=>a.perGram-b.perGram)
    const best=rows[0].perGram
    const tied=rows.filter(r=>Math.abs(r.perGram-best)<1e-12*best)
    el('result').textContent=tied.length===rows.length?'每克成本相同':'商品 '+tied.map(r=>r.letter).join('、')+(tied.length>1?' 並列最低':' 每克最便宜')
    el('ranking').textContent=rows.map(r=>'商品 '+r.letter+'　NT$ '+per(r.perGram)+'／克'+(tied.includes(r)?'':'　多 '+per(r.perGram-best)+' 元')).join('\n')
  }
  function third(show){
    el('2-box').hidden=!show
    el('add').hidden=show
    if(!show){el('2-box').reset();apply(2)}
    refresh()
  }
  for(let i=0;i<3;i++){
    const form=el(i+'-box')
    form.onsubmit=e=>e.preventDefault()
    form.oninput=form.onchange=refresh
  }
  window.twFavorites?.bind(populate)
  populate()
  for(let i=0;i<3;i++){
    el(i+'-product').onchange=()=>{
      const id=el(i+'-product').value
      el(i+'-box').reset();el(i+'-product').value=id;apply(i);refresh()
    }
  }
  el('metal').onchange=()=>{el('spot').value='';refresh()}
  el('spot').oninput=refresh
  el('update').onclick=()=>{el('spot').value='';loadSpot()}
  function clear(){if(location.hash==='#picked'){try{sessionStorage.removeItem(compareKey)}catch{} history.replaceState(null,'',location.pathname)}el('spot').value='';useMetal('銀');el('0-box').reset();el('1-box').reset();apply(0);apply(1);third(false)}
  el('add').onclick=()=>{third(true);el('2-price').focus()}
  el('remove').onclick=()=>third(false)
  el('clear').onclick=clear
  el('demo').onclick=()=>{
    clear()
    el('0-price').value='2000';el('0-qty').value='3';el('0-weight').value='1';el('0-fee').value='60'
    el('1-price').value='6200';el('1-weight').value='100';el('1-unit').selectedIndex=1
    refresh()
  }
  if(location.hash==='#picked'){
    try{
      const selected=JSON.parse(sessionStorage.getItem(compareKey)||'[]').filter(id=>specs.has(id)&&window.twFavorites?.has(id)).slice(0,3)
      if(selected.length===3)third(true)
      selected.forEach((id,i)=>{el(i+'-product').value=id;apply(i)})
    }catch{}
  }
  const panel=el('stamp')
  const expire=setInterval(()=>{
    if(!panel.isConnected){clearInterval(expire);return}
    if(!document.hidden)refresh()
  },30000)
  loadSpot()
  refresh()
}
const usCoins='https://www.usmint.gov/coins-precious-metal-coins/bullion-coin-programs/'
const perthCoins='https://www.perthmint.com/shop/bullion/bullion-coins/australian-kangaroo-2026-1oz-'
const catalog=[
 ['maple-silver','加拿大楓葉銀幣','銀','99.99','38','5 加元','加拿大皇家鑄幣廠','https://www.mint.ca/en-us/shopping/bullion-products/silver-maple-leaf-bullion-coin','楓葉圖案也用在金幣上。核對銀幣時可找幣面的 FINE SILVER 字樣，再看重量與年份。'],
 ['eagle-silver','美國鷹揚銀幣','銀','99.9','40.60','1 美元','美國鑄幣局',usCoins,'又稱美鷹銀幣。正面是行走中的自由女神，背面在 2021 年改版。同一年份可能看見不同的鷹圖案。'],
 ['kangaroo-silver','澳洲袋鼠銀幣','銀','99.99','40.90','1 澳元','伯斯鑄幣廠',perthCoins+'silver-bullion-coin-in-pouch/','2026 年投資版以放射狀日光襯托躍起的袋鼠。彩色、高浮雕等收藏版本的尺寸可能不同。'],
 ["britannia-silver","英國不列顛銀幣","銀","99.9","38.61","2 英鎊","英國皇家鑄幣廠","https://www.royalmint.com/invest/bullion/bullion-coins/silver-coins/bb26s1c-britannia-2026-1oz-silver-bullion-coin/","2026 年版可在不列顛女神身旁找到隱藏圖案。輕輕傾斜幣面，掛鎖與三叉戟會隨角度交替出現。"],
 ["philharmonic-silver","奧地利維也納愛樂銀幣","銀","99.9","37.00","1.50 歐元","奧地利鑄幣廠","https://www.muenzeoesterreich.at/produkte/1-unze-silber-wiener-philharmoniker","銀幣和同系列 1 金衡盎司金幣的直徑都是 37 毫米。核對銀幣時，除了樂器圖案，也要看 SILBER 字樣與 1.50 歐元面額。"],
 ["krugerrand-silver","南非克魯格銀幣","銀","99.9","38.725","1 南非蘭特","南非鑄幣廠、蘭德精煉廠","https://www.samint.co.za/collectable-coins/bullion/","一面是保羅・克魯格肖像，另一面是跳羚。銀幣有 R1 面額，核對時請區分一般投資版與精鑄收藏版。"],
 ["panda-silver","中國熊貓銀幣","銀","99.9","40","10 元人民幣","瀋陽、上海、深圳國寶造幣廠","https://www.bjrcb.com/pc/cn/touzilicai/swgjs/xmjb/xmpz/20190916/78485.shtml","這款普制銀幣每枚含純銀 30 公克。與 1 金衡盎司銀幣相比，每枚少約 1.10 公克純銀，請換成每克成本再比較。",{"weight":30,"unit":"公克","edition":"2026 年普制版"}],
 ["libertad-silver","墨西哥自由女神銀幣","銀","99.9","40.00","無固定貨幣面額","墨西哥鑄幣廠","https://www.banxico.org.mx/billetes-y-monedas/nueva-serie-libertad-plata-ba.html","Libertad 系列以有翼勝利女神為主題。新系列另有 2 盎司、5 盎司等規格，請核對幣上的 1 ONZA 與 PLATA PURA 字樣。",{"edition":"新系列"}],
 ["koala-silver","澳洲無尾熊銀幣","銀","99.99","40.90","1 澳元","伯斯鑄幣廠","https://www.perthmint.com/shop/bullion/bullion-coins/australian-koala-2026-1oz-silver-bullion-coin","2026 年版的無尾熊坐在尤加利樹上，嘴裡銜著帶葉的樹枝。可對照 KOALA 字樣、年份及伯斯鑄幣廠的 P 記號。"],
 ["kookaburra-silver","澳洲笑翠鳥銀幣","銀","99.99","40.90","1 澳元","伯斯鑄幣廠","https://www.perthmint.com/shop/bullion/bullion-coins/australian-kookaburra-2026-1oz-silver-bullion-coin","2026 年版描繪笑翠鳥飛過河道，兩側可見樹木與岩石。幣面有 KOOKABURRA 字樣，其他年份的圖案可能不同。"],
 ['maple-gold','加拿大楓葉金幣','金','99.99','30','50 加元','加拿大皇家鑄幣廠','https://www.mint.ca/en/shop/bullion-products/gold-maple-leaf-bullion-coin','同系列有不同重量。這裡列的是現行 1 金衡盎司投資版，較早年份請另查當年的成色與規格。'],
 ['eagle-gold','美國鷹揚金幣','金','91.67','32.70','50 美元','美國鑄幣局',usCoins,'又稱美鷹金幣。整枚重約 33.931 公克，含 1 金衡盎司純金，其餘為銀和銅。試算時請填純金含量，別把整枚重量當成純金重量。'],
 ['kangaroo-gold','澳洲袋鼠金幣','金','99.99','32.60','100 澳元','伯斯鑄幣廠',perthCoins+'gold-bullion-coin/','2026 年版可見兩隻袋鼠躍過水面。比對時請同時核對年份與重量，其他年份的圖案可能不同。'],
 ["britannia-gold","英國不列顛金幣","金","99.99","32.69","100 英鎊","英國皇家鑄幣廠","https://www.royalmint.com/invest/bullion/bullion-coins/gold-coins/bb26g1c-britannia-2026-1oz-gold-bullion-coin/","2026 年版的盾牌帶有細緻線條，女神身後的波浪會隨光線變化。辨識時請比對同年份的官方圖片。"],
 ["philharmonic-gold","奧地利維也納愛樂金幣","金","99.99","37.00","100 歐元","奧地利鑄幣廠","https://www.muenzeoesterreich.com/en/products/1-ounce-gold-vienna-philharmonic-coin","正面是維也納金色大廳的管風琴，另一面排列多種管弦樂器。這裡列的是歐元面額版，購買時也要核對幣上的重量。"],
 ["krugerrand-gold","南非克魯格金幣","金","91.67","32.77","無固定貨幣面額","南非鑄幣廠、蘭德精煉廠","https://www.samint.co.za/collectable-coins/bullion/","22K 金合金含銅，整枚約重 33.930 公克，純金仍是 1 金衡盎司。這裡列的是投資版直徑，精鑄版的尺寸可能不同。"],
 ["panda-gold","中國熊貓金幣","金","99.9","32","500 元人民幣","瀋陽、上海、深圳國寶造幣廠","https://www.bjrcb.com/pc/cn/touzilicai/swgjs/xmjb/xmpz/20190916/78485.shtml","同年普制熊貓金幣有多種重量。這款直徑 32 毫米，每枚含純金 30 公克。比價時請核對重量，避免套用其他規格的單枚售價。",{"weight":30,"unit":"公克","edition":"2026 年普制版"}],
 ["libertad-gold","墨西哥自由女神金幣","金","99.9","34.50","無固定貨幣面額","墨西哥鑄幣廠","https://www.banxico.org.mx/billetes-y-monedas/nueva-serie-libertad-oro-banc.html","墨西哥於 2000 年推出新版 Libertad 金幣。1 金衡盎司版的中央國徽周圍排列歷代鷹徽，另一面可見有翼勝利女神。",{"edition":"新系列"}]
]
function coinSpec([id,,,,,,issuer,,,options={}]) {
  const perth=issuer==='伯斯鑄幣廠'
  const {weight=1,unit='金衡盎司',edition=perth||id.startsWith('britannia')?'2026 年投資版':'投資版'}=options
  return {weight,unit,edition,perth,amount:weight+' '+unit}
}
const bars=[
  ['bot-tael','臺銀金鑽條塊','金','1 台兩','99.99','臺灣銀行／中央造幣廠','https://www.cmc.gov.tw/Product/Detail/8C9DFE2212B74AFDA8BE47B2F2C9B0C5',
   [['重量換算','37.5 公克']],'辨認臺灣輪廓的幻彩圖案，核對條號與證明書的流水號。保留原廠封裝與購買憑證，回售前先查臺銀規定。','1 台兩是 37.5 公克。若以標示重量乘成色估算，每條約含純金 37.49625 公克。若證書另列純金含量，優先採用證書數值。'],
  ['bot-swiss','臺銀銷售的瑞士黃金條塊','金','100 公克','99.99','臺灣銀行（銷售）','https://www.bot.com.tw/tw/share/bb0c28e7-5a86-ed11-a6e0-e76ad77bdb12',
   [['成色標記','Gold 999.9']],'核對條面上的重量、瑞士產地及條號，並確認有對應的重量與成色證明書。臺銀另有其他公克規格，查價時請選 100 公克。','若 100 公克是條塊總重，依標示成色估算為 99.99 公克純金。若證書已列純金重量，直接填該數值。'],
  ['perth-10g','澳洲袋鼠壓鑄金條','金','10 公克','99.99','伯斯鑄幣廠','https://www.perthmint.com/shop/bullion/minted-bars/kangaroo-10g-minted-gold-bar/',
   [['最低總重','10.000 公克'],['含金量','約 0.322 金衡盎司'],['最大長 × 寬','26 × 16 毫米']],'正面是天鵝標誌，背面有袋鼠圖案。檢視封裝邊緣是否有拆封痕跡，不必拆開卡片。','以 10 公克規格作概算。官網的盎司數經過四捨五入，精算時以證書所列的純金公克數為準。'],
  ['perth-1oz','澳洲袋鼠壓鑄金條','金','1 金衡盎司','99.99','伯斯鑄幣廠','https://www.perthmint.com/shop/bullion/minted-bars/kangaroo-1oz-minted-gold-bar',
   [['最低總重','31.107 公克'],['含金量','1 金衡盎司'],['最大長 × 寬','41.6 × 24.6 毫米']],'同系列有多種重量，先核對包裝與條面的盎司標記，再對照天鵝及袋鼠圖案。','每件填 1，單位選金衡盎司。最低總重包含其他微量金屬，請以含金量計算。'],
  ["pamp-fortuna-gold-1oz","PAMP 幸運女神金條","金","1 金衡盎司","99.99","PAMP","https://www.pamp.com/product/minted-ingots/lady-fortunatm-gold-minted-bar-1-oz",[["系列","Lady Fortuna"],["尺寸","24 × 41 毫米"],["厚度","1.73 毫米"]],"包裝卡內附檢驗證明。比對時先找幸運女神圖案，再確認是 1 oz 版，同系列也有其他重量。","每件填 1，單位選金衡盎司。若購買兩條，件數選 2，價格填單條價格。"],
  ["valcambi-gold-50","Valcambi 分割金條","金","50 公克","99.99","Valcambi","https://valcambi.com/product/combibar/",[["系列","CombiBar™"],["分格","50 格 × 1 公克"],["整片尺寸","74 × 52.5 毫米"]],"整片含純金 50 公克。若只買其中幾格，核對剩餘格數及每格的重量標示。","整片報價就填每件 50 公克、1 件。按格報價就填每件 1 公克，件數填實際格數，價格填每格單價。"],
  ["kinebar-gold-10","Argor-Heraeus 幻彩金條","金","10 公克","99.99","Argor-Heraeus","https://www.argor-heraeus.com/en/products-and-services/products/cast-and-minted-bars/10g-au-minted-kinebar-999.9/",[["系列","Kinebar®"],["尺寸","31.5 × 18.5 毫米"],["厚度","1 毫米"]],"金條背面的 KINEGRAM 光學圖案會隨角度變化。尺寸指金條本體，不含外面的檢驗卡。","按 10 公克規格概算時，每件填 10，單位選公克。若證書另列純金重量，請優先採用。"],
  ["kinebar-gold-1oz","Argor-Heraeus 幻彩金條","金","1 金衡盎司","99.99","Argor-Heraeus","https://www.argor-heraeus.com/en/products-and-services/products/cast-and-minted-bars/1oz-au-minted-kinebar-999.9/",[["系列","Kinebar®"],["包裝","透明封裝與檢驗卡"]],"這款與 10 公克版都有幻彩圖案。比價前請核對條面上的 1 oz 標記與檢驗卡。","每件填 1，單位選金衡盎司。若要和 10 公克版比較，兩款可分別使用不同重量單位。"],
  ["rcm-gold-2026","加拿大皇家鑄幣廠金條","金","1 金衡盎司","99.99","加拿大皇家鑄幣廠","https://www.mint.ca/en/shop/coins/2026/2026-1-oz-9999-pure-gold-bar-bullion",[["版本","2026 年版"]],"2026 年版調整了霧面處理，讓雕刻圖案與光滑底面更容易區分。請用同年份的官方圖比對。","每件填 1，單位選金衡盎司。若報價為整批總價，先除以條數再填每件價格。"],
  ['royal-1oz','英國不列顛與自由女神銀條','銀','1 金衡盎司','99.99','英國皇家鑄幣廠','https://www.royalmint.com/invest/bullion/bullion-bars/silver-bars/britannia-and-liberty-1oz-silver-bullion-bar/',
   [['含銀量','1 金衡盎司'],['長 × 寬','35 × 35 毫米']],'這款 Britannia and Liberty 是正方形銀條，比對商品時請核對兩位女神的主題與外形。','每件填 1，單位選金衡盎司。若同時買多條，另填件數。'],
  ['royal-100g','英國不列顛銀條','銀','100 公克','99.9','英國皇家鑄幣廠','https://www.royalmint.com/britannia/bullion/britannia-bar-100g-minted-silver/',
   [['含銀量','約 3.215 金衡盎司'],['長 × 寬','47 × 27 毫米']],'條塊附獨立序號。辨識時可比對序號及封裝，並核對 100 公克的規格。','每件可按官網所列的含銀量填 3.215，單位選金衡盎司。此數值已取近似值。'],
  ['royal-10oz','英國不列顛銀條','銀','10 金衡盎司','99.9','英國皇家鑄幣廠','https://www.royalmint.com/britannia/bullion/britannia-10-oz-silver-minted-bar/',
   [['含銀量','10 金衡盎司'],['長 × 寬','90.02 × 51.92 毫米']],'同系列的 100 公克及 10 金衡盎司款外觀相近，請核對重量單位與長寬。','每件填 10，單位選金衡盎司。若購買一條，件數填 1。'],
  ['perth-1kg','澳洲伯斯澆鑄銀條','銀','1 公斤','99.99','伯斯鑄幣廠','https://www.perthmint.com/shop/bullion/cast-bars/perth-mint-1-kilo-silver-cast-bar',
   [['含銀量','約 32.151 金衡盎司'],['最低總重','1,000.2 公克'],['最大長 × 寬','99 × 49 毫米']],'伯斯鑄幣廠自 2023 年 5 月起更新標記。澆鑄銀條的表面紋理與邊緣形狀可能略有不同。','每件可填 1，單位選公斤，按標稱含銀量概算。請勿把最低總重當成純銀重量。'],
  ["valcambi-silver-100","Valcambi 分割銀條","銀","100 公克","99.9","Valcambi","https://valcambi.com/product/combibar/",[["系列","CombiBar™"],["分格","100 格 × 1 公克"]],"同樣重 100 公克的分割銀條還有 10 格、每格 10 公克的版本。此頁收錄的是 100 格版。","整片報價就填每件 100 公克、1 件。若按格購買 5 格，就填每件 1 公克、5 件，價格填每格單價。"],
  ["rcm-silver-2026","加拿大皇家鑄幣廠銀條","銀","1 金衡盎司","99.99","加拿大皇家鑄幣廠","https://www.mint.ca/en/shop/coins/2026/pure-silver-bar-in-proudly-canadian-packaging-1-oz-99-99-pure-silver-2026-premium-bullion",[["版本","2026 年 Proudly Canadian"],["尺寸","49.8 × 28.6 毫米"]],"此款採用 Proudly Canadian 主題包裝。比價時可對照相同含銀量的普通版，看包裝版本的每克價差。","每件填 1，單位選金衡盎司。若售價已含包裝費，不用再把它填入其他費用。"],
  ["heraeus-silver-1oz","賀利氏壓鑄銀條","銀","1 金衡盎司","99.99","Heraeus","https://www.heraeus-gold.de/1-oz-silberbarren-gepraegt-87893031",[["尺寸","49.7 × 28.5 毫米"],["厚度","2.2 毫米"]],"此款為單條封裝。外形與其他品牌的 1 盎司銀條相近，核對時請一併查看品牌及 999.9 成色標記。","每件填 1，單位選金衡盎司。同一筆訂單的運費只填一次。"],
  ["heraeus-silver-100","賀利氏壓鑄銀條","銀","100 公克","99.99","Heraeus","https://www.heraeus-precious-metals.com/en/precious-metal-trading/precious-metals-as-investment/precious-metal-bars/",[["製作方式","壓鑄"],["包裝","透明封裝"]],"賀利氏的壓鑄銀條有 1 金衡盎司與 100 公克等規格，請核對包裝內的重量標記。","按標示規格概算時填 100 公克。若同時購買多條，件數另填，勿將整批重量填入每件重量。"],
  ["heraeus-silver-1kg","賀利氏澆鑄銀條","銀","1 公斤","99.99","Heraeus","https://www.heraeus-precious-metals.com/en/precious-metal-trading/precious-metals-as-investment/precious-metal-bars/",[["製作方式","澆鑄"],["重量換算","1,000 公克"]],"同品牌也有 250 公克、500 公克等澆鑄規格，核對重量時請看條面標記。","按標示規格概算時填 1 公斤或 1,000 公克，兩者擇一。若證書另列純銀重量，請優先採用。"]
]
const filters={atlas:'全部','atlas-gold':'金幣','atlas-silver':'銀幣','atlas-gold-bars':'金條','atlas-silver-bars':'銀條'}
const catalogTitles=Object.fromEntries([...catalog.map(([id,name])=>[id,name]),...bars.map(([id,name,,size])=>[id,name+' · '+size])])
function barPage(bar){
  const [id,name,metal,size,purity,brand,url,details,note,hint]=bar
  const fields=[['品牌／機構',brand],['標示規格',size],['純度',purity+'%'],...details]
  return '<a class="back" href="#'+atlasCategory+'">‹　金銀圖鑑</a><h1>'+name+'</h1>'+
    '<div class="identity ingot">'+badge(metal)+'<strong>'+metal+'條 · '+size+'</strong></div><dl>'+fields.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'+
    '<h2>辨識重點</h2><p>'+note+'</p>'+out(url,id==='bot-swiss'?'資料來源：臺灣銀行':id==='bot-tael'?'中央造幣廠｜官方規格':brand+'｜官方規格')+
    '<h2>比價時怎麼填？</h2><p>'+hint+'</p><a class="cta" href="#compare">金銀商品比價</a>'
}
const badge=metal=>'<span aria-hidden="true" class="metal '+(metal==='金'?'au':'ag')+'">'+(metal==='金'?'Au':'Ag')+'</span>'
let atlasQuery='',atlasCategory='atlas'
function atlasText(value){
  return value.normalize('NFKC').toLowerCase().replaceAll('臺','台').replace(/(\d)\s+(?=公克|公斤|台兩|金衡盎司|盎司|oz|kg|g\b)/g,'$1')
    .replace(/(\d)(?:金衡盎司|盎司|oz)/g,'$1oz').replace(/(\d)公斤/g,'$1kg').replace(/(\d)公克/g,'$1g')
}
function thumb(id){return '<img class="spec-thumb" width="54" height="54" loading="lazy" decoding="async" alt="" src="figures/'+id+'.svg">'}
function atlasResults(key){
    const fav=window.twFavorites, saved=location.hash==='#favorites' && !!fav
    const selected=filters[key]
    const terms=atlasText(atlasQuery).trim().split(/\s+/)
    function matches(name,type,issuer,size,purity){
      if(key!=='atlas'&&selected!==type)return false
      const label=atlasText([name,type,issuer,size,purity+'%'].join(' '))
      return terms.every(t=>/^\d+(?:oz|kg|g|台兩)$/.test(t)?atlasText(size)===t:label.includes(t))
    }
    const rows=catalog.filter(c=>(!saved||fav.has(c[0]))&&matches(c[1],c[2]+'幣',c[6],coinSpec(c).amount,c[3]))
    const pieces=bars.filter(b=>(!saved||fav.has(b[0]))&&matches(b[1],b[2]+'條',b[5],b[3],b[4]))
    const count=rows.length+pieces.length
    $('#atlas-status').textContent=!count?(saved&&!fav.size()?'還沒有收藏。點「瀏覽全部」後，按商品旁的星號即可加入。':'找不到符合的商品，請換個關鍵字或分類。'):atlasQuery.trim()?'找到 '+count+' 款商品':''
    $('#atlas-list').innerHTML=
      (pieces.length?'<h2>'+(key==='atlas'?'金銀條塊':selected)+' · 共 '+pieces.length+' 款</h2>'+pieces.map(([id,name,metal,size,purity])=>'<a class="entry ingot" href="'+id+'.html">'+thumb(id)+'<span><b>'+name+'</b><small>'+size+' · 純度 '+purity+'%</small></span></a>').join(''):'')+
      (rows.length?'<h2>投資幣 · 共 '+rows.length+' 款</h2><p class="intro">點選幣種查看面額、直徑及規格來源。</p>'+
      rows.map(item=>{const [id,name,metal,purity]=item;const {edition,amount}=coinSpec(item);return '<a class="entry" href="'+id+'.html">'+thumb(id)+'<span><b>'+name+'</b><small>'+(edition.startsWith('2026')?'2026 · ':'')+amount+' · 純度 '+purity+'%</small></span></a>'}).join(''):'')+
      (pieces.length&&!saved&&!atlasQuery.trim()?pages.barsGuide.split(/(?=<h2>)/).filter(x=>key==='atlas'||x.startsWith('<h2>'+(selected==='金條'?'黃金':'白銀'))).join(''):'')
    fav?.decorate()
    if(saved)pickFavorites()
}
function renderAtlas(key){
  const item=catalog.find(c=>c[0]===key)
  const back=(to,label)=>'<a class="back" href="#'+to+'">‹　'+label+'</a>'
  let html=''
  const bar=bars.find(b=>b[0]===key)
  if(bar)html=barPage(bar)
  else if(item){
    const [id,name,metal,purity,diameter,face,issuer,url,note]=item
    const {weight,unit,edition,perth,amount}=coinSpec(item),kr=id.startsWith('krugerrand')
    const specs=[[id.startsWith('panda')?'系列鑄造單位':'鑄造單位',issuer],['純'+metal+'含量',amount],['純度',purity+'%'],[perth?'最大直徑':'直徑',diameter+' 毫米'],['面額',face]]
    html=back(atlasCategory,'金銀圖鑑')+'<h1>'+name+'</h1><div class="identity">'+badge(metal)+'<strong>'+edition+' · '+amount+'</strong></div>'+
      '<dl>'+specs.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl><h2>辨識重點</h2><p>'+note+'</p>'+
      out(url,id.startsWith('panda')?'北京農商銀行｜圖片與規格':kr?'南非鑄幣廠｜投資版介紹':'官方實物圖與規格')+(kr?out(metal==='金'?'https://www.fnb.co.za/share-investing/krugerrands.html':'https://auragentum.de/media/pdf/d2/3a/68/1oz_Silbermuenze_Kruegerrand_2020_Datenblatt.pdf',metal==='金'?'南非 FNB｜金幣規格':'銀幣規格表（PDF）'):'')+'<h2>比價時怎麼填？</h2><p>每枚純'+metal+'重量填「'+weight+'」，單位選「'+unit+'」。這已是純金屬含量，不用再乘一次純度。'+(face==='無固定貨幣面額'?'請使用實際商品報價。':'面額與市場售價不同。')+'</p>'+
      '<a class="cta" href="#compare">金銀商品比價</a>'+(id==='maple-silver'?'<p>'+link('maple','延伸閱讀｜認識加拿大楓葉銀幣 ›')+'</p>':'')
  }else{
    atlasCategory=key
    const saved=location.hash==='#favorites'&&!!window.twFavorites
    const switcher=window.twFavorites?'<div class="fav-panel"><a id="fav-switch" href="'+(saved?'#atlas':'#favorites')+'">'+(saved?'‹ 瀏覽全部':'☆ 我的收藏')+'</a><span>已收藏 <span id="fav-count">0</span> 款</span></div><div class="fav-error" id="fav-error" role="alert"></div>':''
    html=back('home','回首頁')+'<h1>'+(saved?'我的金銀收藏':'金銀圖鑑')+'</h1>'+switcher+'<p class="diagram-note">'+(saved?'只儲存在此瀏覽器，清除網站資料後收藏會消失。點金色星號可取消收藏。':'點星號收藏商品。圖示僅供分類辨識，實物外觀請見商品來源。')+'</p><input type="search" id="atlas-search" aria-label="搜尋圖鑑商品、品牌或重量" placeholder="搜尋商品、品牌或重量" autocomplete="off" maxlength="60">'+(saved?'':'<nav aria-label="金屬分類">'+Object.entries(filters).map(([id,title])=>'<a href="#'+id+'" '+(key===id?'aria-current="page"':'')+'>'+title+'</a>').join('')+'</nav>')+
      (saved?'<div id="pick-bar" hidden><span id="pick-note"></span><button id="pick-reset">重選</button><button id="pick-go"></button></div>':'')+
      '<div id="atlas-status" role="status"></div><div id="atlas-list"></div>'
  }
  app.innerHTML='<article class="paper catalog">'+html+'</article>'
  if(Object.hasOwn(filters,key)){
    const input=$('#atlas-search')
    if(location.hash==='#favorites'||location.hash==='#atlas')atlasQuery=''
    window.twFavorites?.bind(()=>atlasResults(key))
    input.value=atlasQuery
    input.oninput=()=>{atlasQuery=input.value;atlasResults(key)}
    atlasResults(key)
  }
}
const titles={gold:'台灣黃金價格',silver:'台灣白銀價格',ratio:'每日金銀比',...catalogTitles,'atlas-gold':'金幣圖鑑','atlas-silver':'銀幣圖鑑','atlas-gold-bars':'金條圖鑑','atlas-silver-bars':'銀條圖鑑',compare:'金銀商品比價計算機',profit:'金銀損益計算機',premium:'金銀溢價計算機',mass:'金銀重量換算',tools:'工具中心',...sections,home:'首頁',articles:'精選文章',about:'關於本站',...Object.fromEntries(stories.map(s=>s.slice(0,2)))}
const menuOrder=['home','tools',...Object.keys(sections),'articles','about']
menu.innerHTML=menuOrder.map(key=>link(key,titles[key])).join('')
function show(open){menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open))}
toggle.onclick=()=>show(menu.hidden)
document.addEventListener('click',e=>{if(!toggle.contains(e.target))show(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){show(false);toggle.focus()}})
const guides42="<section class=\"read42\"><h2>金銀入門指南</h2><a href=\"gold-buyback.html\"><small>黃金回收</small><b>黃金回收價格怎麼計算？</b></a><a href=\"ratio-guide.html\"><small>金銀比</small><b>金銀比多少算高？多少算低？</b></a><a href=\"silver-kilo.html\"><small>白銀重量</small><b>白銀一公斤等於幾盎司？</b></a><a href=\"gold-units.html\"><small>黃金重量</small><b>黃金一錢、一兩、一盎司如何換算？</b></a><a href=\"silver-premium.html\"><small>溢價試算</small><b>銀幣與銀條的溢價怎麼計算？</b></a><a href=\"silver-spot.html\"><small>實體報價</small><b>為什麼國際銀價與實體銀價不同？</b></a></section>", teaser42="<nav class=\"series-nav\" aria-label=\"阿金專欄\"><a href=\"ajin.html#notes\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M5 3h14v18H5z M9 3v18 M12 9h4 M12 13h3\"/></svg>金銀筆記</a><a href=\"ajin.html#research\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 20h18 M6 16v-5 M12 16V4 M18 16V8\"/></svg>金銀研究室</a><a href=\"ajin.html#market\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M2 13h5l3-8 4 14 3-9 2 3h3\"/></svg>市場隨行筆記</a></nav><div class=\"read42\"><a href=\"silver-coin-price-differences.html\"><small>金銀筆記</small><b>為什麼同樣一盎司的銀幣，價格卻差這麼多？</b></a><a href=\"silver-coins-vs-bars.html\"><small>金銀筆記</small><b>買白銀，銀幣、公斤銀條還是台灣銀條比較划算？</b></a><a href=\"silver-above-ground-stocks.html\"><small>金銀研究室</small><b>全球究竟還剩下多少白銀？白銀真的比黃金更稀有嗎？</b></a><a href=\"physical-gold-silver-ratio.html\"><small>金銀筆記</small><b>國際金銀比是85，為什麼我的黃金卻換不到85盎司白銀？</b></a><a href=\"gold-silver-swap.html\"><small>金銀筆記</small><b>什麼是金銀比？為什麼我想用黃金換白銀？</b></a><a href=\"why-silver.html\"><small>金銀筆記</small><b>白銀只是窮人的黃金嗎？我為什麼開始關注白銀？</b></a><a href=\"gold-value.html\"><small>金銀筆記</small><b>五千年前的黃金，為什麼今天依然有價值？</b></a><a href=\"gold-buyback.html\"><small>黃金回收</small><b>黃金回收價格怎麼計算？</b></a><a href=\"ratio-guide.html\"><small>金銀比</small><b>金銀比多少算高？多少算低？</b></a></div>"
const feed='<div class="feed"><a href="#bars" class="feature"><span class="art photo"></span><h3>'+stories[0][1]+'</h3></a><div>'+stories.slice(1).map(([k,t,c])=>'<a class="row" href="#'+k+'"><span class="art '+c+'"></span><b>'+t+'</b></a>').join('')+'</div></div>'
const estimateKey='twgs:estimate:v1'
const productsAg=['國際銀幣','公斤銀條','台灣銀條']
const scenarios=[[1,20],[2,40],[3,60]]
function estimateHTML(){
  const buttons=(name,list)=>'<div class="choices">'+list.map((label,i)=>'<button type="button" data-'+name+'="'+i+'">'+label+'</button>').join('')+'</div>'
  const field=(id,label)=>'<label>'+label+'<input id="est-'+id+'" inputmode="decimal" maxlength="10" autocomplete="off"></label>'
  return '<section id="estimate" class="banner"><h1>實體金銀比估算</h1>'+
    buttons('product',productsAg)+'<strong id="est-ratio">—</strong><div id="est-unit">每 1 金衡盎司黃金可換的白銀重量</div>'+
    '<div class="est-prices"><div>黃金回收估價／盎司<b id="est-gold">—</b></div><div><span id="est-label"></span><b id="est-silver">—</b></div></div>'+
    '<div id="est-note"></div><details id="est-settings"><summary id="est-summary"><span>設定條件</span><small id="est-current"></small></summary>'+
    buttons('scenario',['低溢價','一般','高溢價'])+'<div class="est-fields">'+field('discount','黃金回收折價 %')+field('premium','白銀購買溢價 %')+'</div>'+
    '<div id="est-weight">'+field('tael','每條純銀重量（台兩）')+'1 台兩 = 37.5 克</div>'+
    '<details class="est-method"><summary>計算方式</summary><p>金銀比按相同純金屬重量計算。黃金現貨價扣除折價，除以白銀現貨價加上溢價後的價格。台幣估價另乘匯率及商品重量。每盎司指 1 金衡盎司。</p></details>'+
    '<span id="est-save">各商品設定只存在此瀏覽器。</span> <button id="est-reset">重設全部</button></details>'+
    '<details id="est-compare"><summary><span>商品換購比較</span><small>國際銀幣、公斤銀條、台灣銀條</small></summary><div id="est-lots"></div><small id="est-basis"></small></details>'+
    '<details id="est-analysis"><summary><span>金銀比分析</span><small>與國際金銀比的差距及溢價成本</small></summary><div id="est-gap"></div><div id="est-extra"></div></details>'+
    '<small>折價與溢價為假設值，非商家報價</small><div class="est-manual"><div>'+ratio()+'</div>'+calc+'</div></section>'
}
function validEstimate([d,p,t]){
  return [d,p,t].every(Number.isFinite)&&d>=0&&d<100&&p>=0&&p<=1000&&t>0&&t<=10000
}
function estimateValues(g,s,fx,i,[d,p,t]){
  const gold=g*(1-d/100),silver=s*(1+p/100)
  const grams=[31.1034768,1000,t*37.5][i],oz=grams/31.1034768
  return {grams,ratio:gold/silver,buy:gold*fx,cost:silver*fx*oz}
}
function silverLots(g,s,fx,d,settings){
  return settings.map(([,p,t],i)=>{
    const {buy,cost,ratio,grams}=estimateValues(g,s,fx||1,i,[d,p,t])
    const units=ratio*31.1034768/grams
    const count=Math.floor(units+Number.EPSILON*units)
    return {count,ratio,total:count*grams,perGram:fx?cost/grams:null,
      remaining:fx?Math.max(0,buy-count*cost):null,premium:p,
      weight:['1 金衡盎司','1 公斤',t+' 台兩'][i]}
  })
}
function showLots(root,g,s,fx,d,i){
  const rows=silverLots(g,s,fx,d,root.estimateSettings)
  // Same spot price and currency for each product, so equal premiums tie exactly.
  const min=Math.min(...rows.map(r=>r.premium))
  const ties=rows.filter(r=>r.premium===min).length
  const most=Math.max(...rows.map(r=>r.total))
  $('#est-lots').innerHTML=rows.map(({count,remaining,premium,weight,ratio,total,perGram},j)=>{
    const badge=premium===min&&ties<rows.length?'<span class="lot-best">'+(ties>1?'並列':'')+'每克最低</span>':''
    return '<div class="lot-row'+(i===j?' lot-active':'')+'">'+
      '<div>'+productsAg[j]+badge+'</div><b>'+count.toLocaleString('zh-TW')+(j?' 條':' 枚')+'</b>'+
      '<small>'+weight+' · 溢價 '+premium+'%</small><small>'+(remaining===null?'餘額待換算':'餘 NT$ '+quoteMoney(remaining))+'</small>'+
      '<div>純銀總重</div><strong>'+quoteMoney(total)+' 克</strong>'+
      '<div>每克成本</div><strong>'+(perGram===null?'待換算':'NT$ '+quoteMoney(perGram))+'</strong>'+
      '<div>實體金銀比</div><strong>1 : '+quoteMoney(ratio)+'</strong></div>'
  }).join('')
  const best=rows.map((r,j)=>r.total===most?productsAg[j]:'').filter(Boolean)
  $('#est-basis').textContent=(most>0?'純銀總重最多的商品為'+best.join('、')+'。':'目前預算不足以購買任一整件。')+
    (ties===rows.length?'三種商品每克成本相同。':'')+
    '以 1 金衡盎司黃金折價 '+d+'% 的回收款，分別按各商品溢價試算。總重只計整件，金銀比按同重量單價計算，未含其他費用。'
}
function estimateFields(){
  return ['discount','premium','tael'].map(k=>$('#est-'+k))
}
function estimateInputs(){
  return estimateFields().map(input=>{
    const s=input.value.normalize('NFKC').trim()
    return /^(?:\d+\.?\d*|\.\d+)$/.test(s)?Number(s):NaN
  })
}
// Reveal newly opened content without pushing the disclosure title offscreen.
function estimateScrollDistance(top,bottom,limit){
  return Math.max(0,Math.min(top-12,bottom-limit+12))
}
function bindEstimatePanels(){
  const footer=$('footer')
  document.querySelectorAll('#estimate > details, #estimate .est-method').forEach(panel=>{
    panel.addEventListener('toggle',()=>{
      if(!panel.open)return
      requestAnimationFrame(()=>{
        if(!panel.isConnected||!panel.open)return
        const {top,bottom}=panel.getBoundingClientRect()
        const viewport=window.visualViewport
        const limit=Math.min(footer.getBoundingClientRect().top,viewport?viewport.offsetTop+viewport.height:window.innerHeight)
        const distance=estimateScrollDistance(top,bottom,limit)
        if(distance>0)window.scrollBy(0,Math.ceil(distance))
      })
    })
  })
}
function initEstimate(){
  const defaults=()=>({i:0,values:productsAg.map(()=>[2,40,1])})
  let state=defaults()
  try{
    const x=JSON.parse(localStorage.getItem(estimateKey))
    if(x&&[0,1,2].includes(x.i)&&Array.isArray(x.values)&&x.values.length===3&&x.values.every(v=>Array.isArray(v)&&v.length===3&&validEstimate(v)))state=x
  }catch{}
  const fields=estimateFields()
  function save(){
    try{localStorage.setItem(estimateKey,JSON.stringify(state))}
    catch{$('#est-save').textContent='瀏覽器無法儲存，設定僅本次有效。'}
  }
  function select(i){
    state.i=i
    $('#estimate').dataset.index=i
    $('#estimate').estimateSettings=state.values
    $('#est-weight').hidden=i!==2
    fields.forEach((f,n)=>f.value=String(state.values[i][n]))
    document.querySelectorAll('[data-product]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
    renderEstimate()
  }
  document.querySelectorAll('[data-product]').forEach((b,i)=>b.onclick=()=>{select(i);save()})
  document.querySelectorAll('[data-scenario]').forEach((b,n)=>b.onclick=()=>{
    state.values[state.i]=[...scenarios[n],state.values[state.i][2]]
    select(state.i);save()
  })
  fields.forEach(f=>f.oninput=()=>{
    const values=estimateInputs()
    if(validEstimate(values)){state.values[state.i]=values;save()}
    renderEstimate()
  })
  $('#est-reset').onclick=()=>{state=defaults();select(0);try{localStorage.removeItem(estimateKey)}catch{}}
  select(state.i)
}
function renderEstimate(){
  const root=$('#estimate')
  if(!root)return
  const i=Number(root.dataset.index),values=estimateInputs(),[d,p,t]=values,ok=validEstimate(values)
  const g=quoteState.XAU?.data,s=quoteState.XAG?.data,fx=quoteState.USD?.data,now=Date.now()
  const currency=fx&&now-fx.time<=48*3600000?fx.value:null
  const ready=g&&s&&Math.abs(g.time-s.time)<=300000
  const result=ok&&ready?estimateValues(g.value,s.value,currency,i,values):null
  const write=(k,v)=>$('#est-'+k).textContent=v
  document.querySelectorAll('[data-scenario]').forEach((b,n)=>b.setAttribute('aria-pressed',String(d===scenarios[n][0]&&p===scenarios[n][1])))
  write('current',ok?'黃金折價 '+d+'%　白銀溢價 '+p+'%':'請修正估算條件')
  write('label',['銀幣／枚（1 盎司）','銀條／條（1 公斤）','銀條／條（'+(ok?t:'—')+' 台兩）'][i])
  write('ratio',result?'1 : '+quoteMoney(result.ratio):'—')
  write('unit',result?'1 金衡盎司黃金約換 '+quoteMoney(result.ratio)+' 金衡盎司白銀':'以相同重量的黃金與白銀比較')
  write('gold',result&&currency?'NT$ '+quoteMoney(result.buy):'—')
  write('silver',result&&currency?'NT$ '+quoteMoney(result.cost):'—')
  if(result){
    showLots(root,g.value,s.value,currency,d,i)
    const spot=g.value/s.value
    write('gap','國際金銀比 1 : '+quoteMoney(spot)+'，以 1 金衡盎司黃金計算，實體估算比現貨少換 '+quoteMoney(spot-result.ratio)+' 金衡盎司白銀（'+quoteMoney(100*(1-result.ratio/spot))+'%）。')
    write('extra',currency?productsAg[i]+(i?'每條':'每枚')+'含溢價 NT$ '+quoteMoney(result.cost*p/(100+p))+'，已計入上方估價。':'等待有效匯率後顯示每件溢價。')
  }else{
    $('#est-lots').innerHTML=''
    write('basis','暫無可用估算')
    write('gap','暫無可用估算')
    write('extra','')
  }
  const warnings=[]
  if(!ok)warnings.push('折價需介於 0 至未滿 100%，溢價 0 至 1000%，重量大於 0 且不超過 10000 台兩')
  else if(!ready)warnings.push(g&&s?'報價時間差過大，暫停估算':quoteState.XAU?.error||quoteState.XAG?.error?'金銀報價不足，請稍後更新':'讀取金銀報價中…')
  else{
    if(now-Math.min(g.time,s.time)>300000||quoteState.XAU.error||quoteState.XAG.error)warnings.push('使用先前報價，請查看下方行情時間')
    if(!currency)warnings.push('等待有效匯率，暫停台幣換算')
    else if(quoteState.USD.error)warnings.push('使用先前匯率')
  }
  write('note',warnings.join('。'))
}
function ratio(){
try{const key='tw-ratio-v1:'+new URL('./',location.href).pathname,reverse=localStorage.getItem(key+':direction')==='sg';
let a=JSON.parse(localStorage.getItem(key+(reverse?':sg':''))).map(s=>{s=s.normalize('NFKC').trim();return /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(s)?Number(s.replaceAll(',','')):NaN})
if(a.length===6&&a.every(n=>n>0)){let [g,w,u,s,v,y]=a;let r=(g/(w*u))/(s/(v*y));if(isFinite(r))return '<strong style="font-size:clamp(24px,7.7vw,42px)">1 : '+r.toLocaleString('zh-TW',{minimumFractionDigits:2,maximumFractionDigits:2})+'</strong><small>上次試算・'+(reverse?'銀換金':'金換銀')+'</small>'}}catch{}
return '<small>輸入實際報價試算</small>'}
const routes={gold:'gold.html',silver:'silver.html',ratio:'ratio.html',"home":"./","tools":"tools.html","prices":"prices.html","atlas":"atlas.html","learn":"learn.html","guide":"guide.html","articles":"articles.html","bars":"bars.html","weight":"weight.html","maple":"maple.html","mass":"mass.html","premium":"premium.html","profit":"profit.html","compare":"compare.html","about":"about.html"}
const pageCrumbs=document.querySelector?.('.crumbs')
const currentPage=()=>document.body.dataset.page||'home'
const dailyPage=()=>['gold','silver','ratio'].includes(currentPage())
function render(){
if(dailyPage()&&(!location.hash||location.hash==='#'+currentPage())){
  show(false)
  document.querySelector('.bar a[data-nav="#home"]').setAttribute('aria-current','page')
  syncMarket()
  return
}
const id=location.hash==='#picked'&&currentPage()==='compare'?'compare':location.hash==='#favorites'&&currentPage()==='atlas'?'atlas':location.hash.slice(1)||currentPage(),k=Object.hasOwn(titles,id)?id:'home',story=stories.find(x=>x[0]===k)
if(Object.hasOwn(catalogTitles,k)){location.replace(k+'.html');return}
if(Object.hasOwn(routes,k)&&k!==currentPage()){
  location.replace(routes[k])
  return
}
document.title=k===currentPage()?document.querySelector('meta[property="og:title"]').content:titles[k]+'｜台灣金銀網'
show(false)
if(!Object.hasOwn(filters,k)&&!Object.hasOwn(catalogTitles,k)){atlasQuery='';atlasCategory='atlas'}
if(Object.hasOwn(filters,k)||Object.hasOwn(catalogTitles,k))renderAtlas(k)
else if(k==='compare')renderCompare()
else if(k==='profit')renderProfit()
else if(k==='premium')renderPremium()
else if(k==='mass')renderMass()
else if(k==='home')app.innerHTML='<nav class="home-tools" aria-label="常用工具"><a href="calc/index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1" stroke-width="2.5"/></svg>計算機</a><a href="atlas.html#favorites" class="fav-link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.4 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z"/></svg>我的收藏</a><a href="atlas.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>金銀圖鑑</a><a href="compare.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h17l-4-4m5 14H4l4 4M7 7v5m10 0v5"/></svg>商品比價</a></nav><div class="home-grid">'+estimateHTML()+'<div class="home-quotes">'+homeMarket+'<div class="home-charts"><h2>歷史走勢</h2><nav class="daily-links" aria-label="歷史走勢"><a href="ratio.html">金銀比</a><a href="gold.html">黃金價格</a><a href="silver.html">白銀價格</a></nav></div><nav class="home-more" aria-label="更多資訊"><a href="prices.html">行情查詢</a><a href="learn.html">金銀百科</a><a href="guide.html">交易指南</a></nav></div></div><div class="line"><h2>精選文章</h2><a href="#articles">查看全部　›</a></div>'+teaser42+feed
else app.innerHTML='<article class="paper"><a class="back" href="'+(story?'#articles':'#home')+'">‹　'+(story?'全部文章':'回首頁')+'</a><h1>'+titles[k]+'</h1>'+(story?'<div class="art '+story[2]+'"></div>'+story[3]:pages[k]||guides42+feed)+(k==='tools'||k==='about'||k==='articles'?'':calc)+'</article>'
if(pageCrumbs && k===currentPage())app.querySelector?.('.back')?.replaceWith(pageCrumbs)
app.insertAdjacentHTML('beforeend','<div class="note"><nav class="info43" aria-label="網站資訊"><a href="about.html">關於本站</a><a href="privacy.html">隱私權政策</a><a href="disclaimer.html">免責聲明</a><a href="contact.html">聯絡我們</a></nav>台灣金銀網　V5.2.0 測試版</div>')
document.querySelectorAll('.bar a').forEach(a=>{if((a.dataset.nav||a.hash)===(k==='tools'||k==='mass'||k==='premium'||k==='profit'||k==='compare'?'#tools':story||k==='articles'?'#articles':'#home'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  const dest=a.hash.slice(1)
  if(Object.hasOwn(routes,dest)){
    if(dest==='atlas'&&currentPage()==='atlas'&&a.closest('main'))return
    a.setAttribute('href',routes[dest])
  }
})
if(k==='home'){initEstimate();bindEstimatePanels()}
syncMarket();window.scrollTo(0,0)}
window.onhashchange=render;window.onpageshow=()=>{if(currentPage()!=='compare')render()};render()
