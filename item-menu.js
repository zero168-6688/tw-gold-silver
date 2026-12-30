'use strict'
const toggle=document.getElementById('toggle'), menu=document.getElementById('menu')
function show(open){
  menu.hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
}
toggle.onclick=()=>show(menu.hidden)
document.addEventListener('click',e=>{if(!toggle.contains(e.target))show(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){show(false);toggle.focus()}})

const topics=document.querySelector('.aj-filter')
if(topics){
  const buttons=[...topics.querySelectorAll('button')]
  function choose(topic){
    if(!buttons.some(b=>b.dataset.topic===topic))topic='0'
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===topic)))
    let count=0
    document.querySelectorAll('.aj-group').forEach(group=>{
      group.hidden=topic!=='0'&&group.dataset.group!==topic
      if(!group.hidden)count+=group.querySelectorAll('a').length
    })
    document.getElementById('aj-count').textContent='共 '+count+' 篇'
  }
  buttons.forEach(btn=>btn.onclick=()=>{
    const topic=btn.dataset.topic
    choose(topic)
    const url=new URL(location.href)
    if(topic==='0')url.searchParams.delete('topic')
    else url.searchParams.set('topic',topic)
    history.replaceState(null,'',url)
  })
  choose(new URLSearchParams(location.search).get('topic'))
  topics.hidden=false
}
