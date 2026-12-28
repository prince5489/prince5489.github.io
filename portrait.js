// The drawing and the SVG share the same 1254-unit coordinate system.
(() => {
  const root = document.querySelector('.portrait')
  const blink = root.querySelector('#blink')
  const [lid, lashes, farLid, farLashes] = blink.children
  const path = (el, d) => el.setAttribute('d', d)
  // Each lash line follows a cubic arc from the open lid to the lower lid.
  function closeEyes(t) {
    blink.setAttribute('opacity', Math.min(t * 5, 1))
    if (!t) return
    const y = 154 + 154*t, z = 155 + 182*t
    path(lid, `M715 349 Q751 223 811 197 Q938 137 1102 259 L1102 282 C1015 ${y} 822 ${z} 715 349Z`)
    path(lashes, `M715 349 C822 ${z-13} 1015 ${y-15} 1102 274 L1081 283 L1110 ${281+t*15} Q1088 287 1078 286 C975 ${y+28} 802 ${z+10} 715 349Z`)
    const a = 257 + 163*t, b = 265 + 146*t
    path(farLid, `M158 425 Q89 306 172 282 Q257 252 333 334 L333 ${336+58*t} C290 ${b} 139 ${a} 158 425Z`)
    path(farLashes, `M115 ${305+99*t} Q143 ${325+85*t} 158 425 C139 ${a-20} 290 ${b-12} 333 ${332+62*t} C290 ${b+13} 162 ${a+15} 158 425Z`)
  }

  // Root, control points, tip, thickness, and sway for each tapered lock.
  const locks = [
    [496,207,512,271,537,308,592,339,11,12],
    [485,213,502,257,515,294,552,313,4,15],
    [477,216,490,242,491,264,510,286,2,10],
    [465,224,423,241,418,304,398,332,7,12],
    [429,234,397,248,381,314,394,356,4,10],
    [400,228,341,255,343,309,363,343,2,15],
    [391,193,315,197,313,264,281,236,3,18],
    [547,249,613,347,725,290,768,352,14,9],
    [609,294,681,337,731,304,788,374,6,14],
    [633,283,726,305,747,273,810,351,3,11],
    [869,125,942,151,997,225,987,287,3,12]
  ].map((points,i) => {
    const strand = document.createElementNS('http://www.w3.org/2000/svg','path')
    strand.setAttribute('fill','#090709')
    strand.setAttribute('stroke',i===10?'#ff2181':i<7?'#76432b':'#433239')
    strand.setAttribute('stroke-width',i===10?1.4:.75)
    root.querySelector('#fringe').append(strand)
    return {points,strand}
  })
  function breeze(time) {
    locks.forEach(({points,strand},i)=>{
      const [x,y,a,b,c,d,u,v,w,amp]=points
      const phase=time*1.85-i*.24
      const shift=amp*(Math.sin(phase)*.75+Math.sin(phase*1.8+i)*.25)
      const lift=amp*.45*Math.cos(phase-.6)
      path(strand,`M${x} ${y} C${a+shift*.16} ${b} ${c+shift*.58} ${d+lift*.6} ${u+shift} ${v+lift} C${c+w+shift*.53} ${d-w+lift*.65} ${a+w} ${b-w} ${x} ${y}Z`)
    })
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false, frame, next, previous=0
  const ease = n => .5-.5*Math.cos(n*Math.PI)
  function tick(now) {
    frame=requestAnimationFrame(tick)
    const elapsed=now-next
    if(elapsed<0 && now-previous<30)return
    previous=now
    breeze(now*.001)
    if(elapsed<0)return
    if(elapsed<105) closeEyes(ease(elapsed/105))
    else if(elapsed<150) closeEyes(1)
    else if(elapsed<325) closeEyes(1-ease((elapsed-150)/175))
    else {
      closeEyes(0)
      next=now+2700+Math.random()*3200
    }
  }
  function sync(){
    cancelAnimationFrame(frame)
    closeEyes(0)
    if(visible && !document.hidden && !motion.matches){
      next=performance.now()+($('#intro').hidden?1700:5400)
      frame=requestAnimationFrame(tick)
    }
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(root)
  document.addEventListener('visibilitychange',sync)
  motion.addEventListener('change',sync)
})()
