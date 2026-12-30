const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const icon = name => name==='LinkedIn' ? '<strong style="font-size:22px">in</strong>' : `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[name][2]}"/></svg>`
const clock = () => $('time').textContent = new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})
clock()
setInterval(clock,10000)
$('#year').textContent = new Date().getFullYear()
$('.github').href = profile.social.Github
const intro = $('#intro')
const address = ['', 'localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
  ? profile.social.Github.replace('https://','') : location.hostname
const domain = $('#domain')
function finishIntro(){
  intro.hidden=true
  $('.portrait').style.animationDelay='0s'
}
if(reduced){
  domain.textContent=address
  setTimeout(finishIntro,1600)
}else{
  $('.portrait').style.animationDelay='3.55s'
  function typeAddress(){
    if(intro.hidden)return
    const elapsed=intro.getAnimations()[0]?.currentTime ?? 4300
    domain.textContent=address.slice(0,Math.max(0,Math.ceil((elapsed-940)*address.length/1700)))
    if(domain.textContent!==address)requestAnimationFrame(typeAddress)
  }
  requestAnimationFrame(typeAddress)
  intro.addEventListener('animationend',event=>{
    if(event.target===intro)intro.hidden=true
  })
}
intro.addEventListener('click',finishIntro)
addEventListener('keydown',event=>{
  if(!intro.hidden && ['Escape','Tab','Enter',' '].includes(event.key))finishIntro()
})
$('.marquee div').innerHTML = 'Prince Yadav<b>✦</b>Full Stack Developer<b>✦</b>'.repeat(8)
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$$('header a').forEach(a=>a.onclick=()=>{
  $('nav').classList.remove('open')
  $('#menu').setAttribute('aria-expanded','false')
})
function highlight(){
  const active = $$('section').filter(el=>el.getBoundingClientRect().top<=innerHeight*.4).pop()
  $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active?.id))
}
highlight()
addEventListener('scroll',highlight,{passive:true})
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
}))
$$('.reveal').forEach(el=>observer.observe(el))
for(const paragraph of profile.story){
  const p=document.createElement('p')
  p.textContent=paragraph
  $('#story').append(p)
}
$('#more').onclick=()=>$('#aboutPage').showModal()
$$('.close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close())
$('#details').onclick=e=>{if(e.target===$('#details')&&!e.target.matches(':hover')) e.target.close()}

const swing=$('#swing'), card=$('#badge'), rig=$('#rig'), toggle=$('#toggle')
let angle=0, velocity=0, drop=0, speed=0, drag=null, frame, last, moved=false
function animate(now){
  const dt=Math.min((now-last)/1000,.032)
  last=now
  if(!drag){
    velocity+=(-32*angle-3.4*velocity)*dt
    angle+=velocity*dt
    speed+=(-95*drop-12*speed)*dt
    drop+=speed*dt
  }
  swing.style.transform=`rotate(${angle}deg) translateY(${drop}px)`
  if(drag || Math.abs(angle)+Math.abs(velocity)+Math.abs(drop)+Math.abs(speed)>.02) frame=requestAnimationFrame(animate)
}
function start(){
  cancelAnimationFrame(frame)
  last=performance.now()
  frame=requestAnimationFrame(animate)
}
function dropCard(){
  angle=reduced?0:17
  drop=reduced?0:-rig.offsetHeight
  velocity=speed=0
  card.classList.remove('flip')
  start()
}
const cardEntrance=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting || rig.hidden)return
  cardEntrance.disconnect()
  dropCard()
})
if(!reduced)cardEntrance.observe(card)
toggle.onclick=()=>{
  cardEntrance.disconnect()
  rig.hidden=!rig.hidden
  toggle.textContent=rig.hidden?'Show Card':'Hide Card'
  toggle.setAttribute('aria-expanded',!rig.hidden)
  cancelAnimationFrame(frame)
  if(rig.hidden)return
  dropCard()
  if(innerWidth<=760)rig.scrollIntoView({block:'center'})
  else if(rig.getBoundingClientRect().top + rig.offsetHeight/2 + card.offsetHeight > innerHeight)
    toggle.scrollIntoView({block:'center'})
}
card.onpointerdown=e=>{
  if(e.button!==0)return
  card.setPointerCapture(e.pointerId)
  moved=false
  drag={x:e.clientX,y:e.clientY,a:angle,t:e.timeStamp}
  velocity=speed=0
  start()
}
card.onpointermove=e=>{
  if(!drag)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)>4)moved=true
  const limit=innerWidth<=760?24:30
  const next=Math.max(-limit,Math.min(limit,drag.a-Math.atan2(dx,swing.offsetHeight+100)*180/Math.PI))
  velocity=Math.max(-70,Math.min(70,(next-angle)*1000/Math.max(10,e.timeStamp-drag.t)))
  angle=next
  drop=Math.min(30,Math.max(-65,dy*.55))
  drag.t=e.timeStamp
}
card.onlostpointercapture=()=>{
  drag=null
  if(reduced)angle=velocity=drop=speed=0
}
card.onclick=e=>{if(!moved||!e.detail)card.classList.toggle('flip')}

const grid=$('#grid')
const resource=(label,url,download=false)=>url==='nil'?label+' — nil':`<a href="${url}" target="_blank" rel="noopener" ${download?'download':''}>${label} ↗</a>`
function render(index){
  $$('.tabs button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index))
  grid.classList.toggle('stack',index===2)
  if(index===2){
    grid.innerHTML=`<small>${profile.tech.length} technologies · Daily stack</small>`+profile.tech.map(key=>{
      const [name,color]=icons[key]
      return `<div class="tech" style="--accent:#${['000000','181717'].includes(color)?'ffffff':color}">${icon(key)}<small>${name}</small></div>`
    }).join('')
    return
  }
  grid.replaceChildren()
  const cert=index===1
  const list=cert?profile.certificates:profile.projects
  list.forEach((item,i)=>{
    const tile=document.createElement('button')
    tile.className='tile'
    tile.style.setProperty('--accent',['#ff459c','#c1ff00','#aa8eff'][i%3])
    tile.innerHTML=cert?
      `<span class="cover cert"><small>${item.issuer}</small>${item.name}</span><span class="meta"><small>${item.date}</small>↓</span>`:
      `<span class="cover"><b>${item.symbol}</b>${item.name}</span><span class="meta"><small>${item.stack}</small>${icon('Github')}</span>`
    if(item.featured && !cert){
      tile.classList.add('featured')
      tile.innerHTML=`
        <span class="feature-copy">
          <small>✦ Featured project</small>
          <strong>${item.name}</strong>
          <span>${item.tagline}</span>
          <span class="feature-link">View project ↗</span>
        </span>
        <span class="feature-art">
          <svg aria-hidden="true" viewBox="0 0 160 120" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M24 103V39L77 11l52 28v23M13 45l64-34 64 34M14 103h75M43 52h10v11H43zM43 78h10v11H43zM70 52h10v11H70zM70 103V78h15M97 52h10v8"/>
            <circle cx="119" cy="86" r="25"/><path d="m107 86 8 8 16-17"/>
          </svg>
          <small>${item.stack}</small>
        </span>`
    }
    tile.onclick=()=>{
      $('#details h2').textContent=item.name
      $('#details p').textContent=cert?item.issuer+' · '+item.date:item.summary
      $('#details div').innerHTML=cert?resource('Download certificate',item.file,true):[resource('Live site',item.live),resource('GitHub',item.github)].join('　')
      $('#details').showModal()
    }
    grid.append(tile)
  })
}
$$('.tabs button').forEach((btn,i)=>btn.onclick=()=>render(i))
render(0)
function link(name,url){
  const body=icon(name)
  return url==='nil'?`<span class="icon" title="${name} — nil" aria-label="${name} — nil">${body}<span class="nil">nil</span></span>`:
    `<a class="icon" aria-label="${name}" title="${name}" href="${url}" target="_blank" rel="noopener">${body}</a>`
}
const whatsapp='https://wa.me/'+profile.whatsapp
$('#direct').innerHTML=link('Gmail','mailto:'+profile.email)+link('Whatsapp',whatsapp)
$('#social').innerHTML=Object.entries(profile.social).map(([key,url])=>link(key,url)).join('')
$('#reply').textContent=profile.replyTime
$('textarea').oninput=e=>e.target.setCustomValidity(e.target.value.trim()?'':'Please enter a message.')
$('form').onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(e.target)
  const message="Hi Prince, I’m "+data.get('sender').trim()+".\n"+data.get('message').trim()
  window.open(whatsapp+'?text='+encodeURIComponent(message),'_blank','noopener')
}
