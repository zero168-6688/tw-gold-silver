'use strict';
window.twFavorites=(()=>{
  const key='twgs.favorites.v1'
  let ids=new Set(),error='',refresh=()=>{}
  function read(){
    try{
      const data=JSON.parse(localStorage.getItem(key)||'[]')
      if(!Array.isArray(data)||!data.every(v=>typeof v==='string'&&/^[a-z0-9-]+$/.test(v)))throw Error()
      ids=new Set(data);error=''
    }catch{error='無法讀取收藏，請確認瀏覽器允許儲存網站資料。'}
  }
  function toggle(id){
    read()
    if(error)return
    const next=new Set(ids)
    if(next.has(id))next.delete(id);else next.add(id)
    try{
      if(next.size)localStorage.setItem(key,JSON.stringify([...next]))
      else localStorage.removeItem(key)
      ids=next
    }catch{error='無法儲存，請檢查瀏覽器的儲存空間與設定。'}
  }
  const star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 15 9l7 .8-5.2 4.9 1.4 7L12 18l-6.2 3.7 1.4-7L2 9.8 9 9Z"/></svg>'
  function button(id,title,wide=false){
    const b=document.createElement('button')
    b.type='button';b.className='fav-star'
    b.setAttribute('aria-pressed',ids.has(id))
    b.setAttribute('aria-label','收藏'+title)
    b.innerHTML=star+(wide?(ids.has(id)?'已收藏':'加入收藏'):'')
    b.onclick=()=>{
      const y=b.getBoundingClientRect().top
      toggle(id)
      refresh()
      const focus=document.getElementById('fav-'+id)||document.getElementById('fav-switch')
      if(focus){focus.focus({preventScroll:true});if(focus.id!=='fav-switch')window.scrollBy(0,focus.getBoundingClientRect().top-y)}
    }
    b.id='fav-'+id
    return b
  }
  function bind(render){
    refresh=render
    read()
  }
  function decorate(){
    const list=document.getElementById('atlas-list')
    if(!list)return
    document.getElementById('fav-count').textContent=ids.size
    document.getElementById('fav-error').textContent=error
    for(const link of list.querySelectorAll('a.entry')){
      const id=link.getAttribute('href').split('.')[0]
      const row=document.createElement('div')
      row.className='fav-row'
      link.replaceWith(row)
      row.append(link,button(id,link.querySelector('b').textContent))
    }
  }
  if(document.body.dataset.page==='item'){
    const title=document.querySelector('.catalog h1')
    const id=location.pathname.split('/').pop().replace(/\.html$/,'')
    const panel=document.createElement('div')
    panel.className='fav-panel'
    const msg=document.createElement('div')
    msg.className='fav-error';msg.setAttribute('role','alert')
    title.after(panel,msg)
    bind(()=>{
      const a=document.createElement('a')
      a.href='atlas.html#favorites';a.textContent='我的收藏（'+ids.size+'） ›'
      panel.replaceChildren(button(id,title.textContent,true),a)
      msg.textContent=error
    })
    refresh()
  }
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null){read();refresh()}})
  window.addEventListener('pageshow',()=>{read();refresh()})
  return {bind,decorate,has:id=>ids.has(id),size:()=>ids.size}
})()
