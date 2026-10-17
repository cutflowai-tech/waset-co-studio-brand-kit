(() => {
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const navigation=performance.getEntriesByType('navigation')[0];
  if(reduced.matches||location.hash||scrollY>0||navigation?.type==='back_forward')return;
  root.classList.add('intro-active');
  // Fail open if a resource or script is unavailable.
  const safety=setTimeout(()=>root.classList.remove('intro-active'),4500);
  document.addEventListener('DOMContentLoaded',()=>{
    const scene=document.querySelector('.hero-scene');
    const backdrop=scene?.querySelector('.hero-backdrop');
    const shade=scene?.querySelector('.hero-scene-shade');
    if(!backdrop||!shade){root.classList.remove('intro-active');clearTimeout(safety);return;}
    const animations=[];
    let finished=false;
    const skip=document.createElement('button');skip.type='button';skip.className='intro-skip';skip.textContent='Skip intro ↗';document.body.append(skip);
    const reveal=()=>{
      const elements=[...scene.querySelector('.site-header').children,...scene.querySelector('.hero-message').children,...scene.querySelector('.hero-scene-footer').children];
      elements.forEach((element,index)=>{
        const animation=element.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:index*75,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
        animations.push(animation);
      });
    };
    function finish(){
      if(finished)return;
      finished=true;clearTimeout(safety);clearTimeout(failsafe);soundObserver.disconnect();
      animations.forEach(animation=>animation.cancel());
      root.classList.remove('intro-active');
      backdrop.style.removeProperty('position');shade.style.removeProperty('position');
      if(document.activeElement===skip)document.querySelector('#hero-sound-toggle')?.focus({preventScroll:true});
      skip.remove();
      removeEventListener('scroll',interrupt);removeEventListener('resize',interrupt);
      document.removeEventListener('keydown',keyInterrupt);document.removeEventListener('visibilitychange',interrupt);
      reduced.removeEventListener('change',interrupt);
      document.dispatchEvent(new Event('waset:intro-end'));
    }
    const interrupt=()=>finish();
    const keyInterrupt=event=>{if(event.key==='Escape'||event.key==='Tab')finish();};
    const failsafe=setTimeout(()=>finish(),3600);
    const soundButton=document.querySelector('#hero-sound-toggle');
    const updateSkip=()=>{skip.textContent=soundButton?.dataset.blocked==='true'?'Enter with sound ↗':'Skip intro ↗';};
    const soundObserver=new MutationObserver(updateSkip);
    if(soundButton)soundObserver.observe(soundButton,{attributes:true,attributeFilter:['data-blocked']});
    updateSkip();
    skip.addEventListener('click',()=>{if(soundButton?.dataset.blocked==='true')soundButton.click();finish();});
    addEventListener('scroll',interrupt,{passive:true});addEventListener('resize',interrupt,{passive:true});
    document.addEventListener('keydown',keyInterrupt);document.addEventListener('visibilitychange',interrupt);
    reduced.addEventListener('change',interrupt);
    const rect=scene.getBoundingClientRect();
    const radius=getComputedStyle(scene).borderTopLeftRadius;
    const target={top:`${rect.top}px`,left:`${rect.left}px`,right:`${document.documentElement.clientWidth-rect.right}px`,bottom:`${innerHeight-rect.bottom}px`,borderRadius:`${radius} ${radius} 0px 0px`};
    // At most 25% larger than the frame, with visible gutters at every size.
    const viewportWidth=document.documentElement.clientWidth;
    const gutter=viewportWidth<760?12:24;
    const startWidth=Math.max(rect.width,Math.min(rect.width*1.25,viewportWidth-gutter*2));
    const startHeight=Math.max(rect.height,Math.min(rect.height*1.25,innerHeight-gutter*2));
    const left=(viewportWidth-startWidth)/2;
    const top=Math.max(gutter,rect.top-(startHeight-rect.height)/2);
    const enlarged={top:`${top}px`,left:`${left}px`,right:`${viewportWidth-left-startWidth}px`,bottom:`${innerHeight-top-startHeight}px`,borderRadius:`${radius} ${radius} 0px 0px`};
    backdrop.style.position='fixed';shade.style.position='fixed';
    const settings={duration:1900,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'};
    animations.push(backdrop.animate([enlarged,target],settings));
    animations.push(shade.animate([{...enlarged,opacity:.8},{...target,opacity:1}],settings));
    // A consistent 25% camera pull-back, even when a narrow screen limits the frame.
    for(const media of backdrop.children)animations.push(media.animate([{transform:'scale(1.25)'},{transform:'scale(1)'}],settings));
    const entrance=animations[0];
    // Copy fades in over the zooming film instead of waiting for it.
    reveal();
    entrance.finished.then(()=>finish()).catch(()=>{});
  },{once:true});
})();
