'use strict'
const toggle=document.getElementById('toggle'), menu=document.getElementById('menu')
function show(open){
  menu.hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
}
toggle.onclick=()=>show(menu.hidden)
document.addEventListener('click',e=>{if(!toggle.contains(e.target))show(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){show(false);toggle.focus()}})
