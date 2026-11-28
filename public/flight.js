/* One persistent companion. Scroll progress drives a lateral, reversible teleport.
   No clones, timers or viewport fallback jumps. */
(()=>{
 const avatar=document.querySelector('#mascot');
 const anchors=[...document.querySelectorAll('[data-avatar]')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let stops=[], current=null, pending=true;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const smooth=t=>t*t*(3-2*t);
 function measure(){stops=anchors.map(el=>{const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+scrollY+r.height/2,size:Math.min(r.width,r.height), trigger:r.top+scrollY+r.height/2-innerHeight*.44};});pending=false;}
 function render(){if(pending)measure(); if(!stops.length)return;
  const y=scrollY; let i=0;while(i<stops.length-1 && y>=stops[i+1].trigger)i++;
  const a=stops[i],b=stops[i+1];let x=a.x,worldY=a.y,size=a.size,alpha=1,tilt=0,blur=0;
  if(b&&!reduce.matches){const t=clamp((y-a.trigger)/Math.max(1,b.trigger-a.trigger),0,1);const f=smooth(clamp((t-.18)/.64,0,1));x=a.x+(b.x-a.x)*f;worldY=a.y+(b.y-a.y)*f;size=a.size+(b.size-a.size)*f;alpha=1-.94*Math.sin(Math.PI*f);tilt=(b.x<a.x?-1:1)*18*Math.sin(Math.PI*f);blur=7*Math.sin(Math.PI*f);}
  const target={x,y:worldY-y,size,alpha,tilt,blur};if(!current||reduce.matches)current=target;else for(const k of Object.keys(target))current[k]+=(target[k]-current[k])*.16;
  const edge=clamp((current.y+current.size/2-64)/80,0,1)*clamp((innerHeight-current.y+current.size/2)/80,0,1);
  avatar.style.width=current.size+'px';avatar.style.transform=`translate3d(${current.x-current.size/2}px,${current.y-current.size/2}px,0) rotate(${current.tilt}deg)`;avatar.style.opacity=current.alpha*edge;avatar.style.filter=`blur(${current.blur}px) drop-shadow(0 10px 24px #65ffbc30)`;
  requestAnimationFrame(render);
 }
 addEventListener('resize',()=>pending=true);new ResizeObserver(()=>pending=true).observe(document.querySelector('main'));document.fonts.ready.then(()=>pending=true);requestAnimationFrame(render);
 document.querySelector('#hello').addEventListener('click',()=>{avatar.classList.remove('greet');void avatar.offsetWidth;avatar.classList.add('greet');});
})();
