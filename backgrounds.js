// Original interactive background: gold starfield that drifts and reacts to pointer.
document.querySelectorAll('.hero,.closing,.bg-interactive').forEach(sec=>{
  const c=document.createElement('canvas');c.className='stars';sec.prepend(c);
  const x=c.getContext('2d');let w,h,stars=[],mx=-999,my=-999;
  function size(){w=c.width=sec.offsetWidth;h=c.height=sec.offsetHeight;
    stars=Array.from({length:Math.min(140,w/9)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.4,s:Math.random()*.25+.05}));}
  size();addEventListener('resize',size);
  sec.addEventListener('pointermove',e=>{const r=sec.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
  sec.addEventListener('pointerleave',()=>{mx=my=-999});
  (function draw(){x.clearRect(0,0,w,h);
    for(const s of stars){s.y-=s.s;if(s.y<0){s.y=h;s.x=Math.random()*w}
      const d=Math.hypot(s.x-mx,s.y-my),glow=d<140?(140-d)/140:0;
      x.beginPath();x.arc(s.x,s.y,s.r+glow*2.2,0,7);
      x.fillStyle=`rgba(198,158,44,${.35+glow*.65})`;x.fill();}
    requestAnimationFrame(draw);})();
});
document.querySelectorAll('.promo-note').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
    el.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
    el.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');});
});
