(() => {
  const root=document.documentElement;
  const scene=document.querySelector('.hero-scene');
  const backdrop=scene?.querySelector('.hero-backdrop');
  const shade=scene?.querySelector('.hero-scene-shade');
  const sound=document.querySelector('#hero-sound-toggle');
  const motion=document.querySelector('#motion-toggle');
  if(!scene||!backdrop||!shade||!sound||!motion)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const world=document.createElement('div');world.className='film-background';world.setAttribute('aria-hidden','true');
  const content=[...scene.children].filter(element=>element!==backdrop&&element!==shade);
  const dock=document.createElement('div');dock.className='background-controls';dock.hidden=true;dock.setAttribute('role','group');dock.setAttribute('aria-label','Background film controls');
  const soundCopy=document.createElement('button');soundCopy.type='button';
  const motionCopy=document.createElement('button');motionCopy.type='button';
  dock.append(soundCopy,motionCopy);document.body.append(dock);
  let attached=false,frame=0,complete=false;
  const clamp=value=>Math.max(0,Math.min(1,value));
  const smooth=value=>{const p=clamp(value);return p*p*(3-2*p);};
  function labels(){
    soundCopy.textContent=sound.querySelector('.sound-label').textContent;
    soundCopy.setAttribute('aria-pressed',sound.getAttribute('aria-pressed'));
    motionCopy.textContent=motion.getAttribute('aria-pressed')==='true'?'Resume motion':'Pause motion';
    motionCopy.setAttribute('aria-pressed',motion.getAttribute('aria-pressed'));
    motionCopy.hidden=reduced.matches;
  }
  soundCopy.addEventListener('click',()=>sound.click());
  motionCopy.addEventListener('click',()=>motion.click());
  new MutationObserver(labels).observe(scene.querySelector('.hero-topline'),{subtree:true,attributes:true,attributeFilter:['aria-pressed'],childList:true});
  labels();
  function update(){
    frame=0;
    if(!attached||document.hidden)return;
    // Measure the unchanged hero frame, never the expanding video surface.
    const rect=scene.getBoundingClientRect();
    const pageTop=rect.top+scrollY;
    const progress=smooth(scrollY/(Math.min(rect.height,innerHeight)*1.05));
    const textProgress=smooth(scrollY/(Math.min(rect.height,innerHeight)*.52));
    const width=document.documentElement.clientWidth;
    const startRadius=parseFloat(getComputedStyle(scene).borderTopLeftRadius)||0;
    world.style.top=`${pageTop*(1-progress)}px`;
    world.style.left=`${rect.left*(1-progress)}px`;
    world.style.width=`${rect.width+(width-rect.width)*progress}px`;
    world.style.height=`${rect.height+(innerHeight-rect.height)*progress}px`;
    world.style.borderRadius=`${startRadius*(1-progress)}px ${startRadius*(1-progress)}px 0 0`;
    world.style.setProperty('--hero-shade-opacity',String(1-progress));
    world.style.setProperty('--film-veil',String(progress*.76));
    root.style.setProperty('--hero-content-opacity',String(1-textProgress));
    root.style.setProperty('--hero-content-y',`${-24*textProgress}px`);
    const hidden=textProgress>.98;
    content.forEach(element=>{element.inert=hidden;});
    dock.hidden=!hidden;
    complete=progress===1;
  }
  function schedule(){if(attached&&!frame)frame=requestAnimationFrame(update);}
  function sync(){
    // Let the viewport entrance finish before handing over the same video element.
    if(root.classList.contains('intro-active'))return;
    const enabled=!reduced.matches&&motion.getAttribute('aria-pressed')!=='true';
    if(enabled&&!attached){
      attached=true;complete=false;
      world.append(backdrop,shade);document.body.prepend(world);
      root.classList.add('film-background-ready');
      update();
      document.dispatchEvent(new Event('waset:background-change'));
    }else if(!enabled&&attached){
      attached=false;cancelAnimationFrame(frame);frame=0;
      scene.prepend(backdrop,shade);world.remove();
      root.classList.remove('film-background-ready');
      content.forEach(element=>{element.inert=false;});
      // Keep the resume control reachable when pausing far below the hero.
      dock.hidden=reduced.matches||scrollY<scene.offsetHeight*.34;
      document.dispatchEvent(new Event('waset:background-change'));
    }
    labels();
  }
  addEventListener('scroll',()=>{
    if(attached){
      if(!complete||scrollY<Math.min(scene.offsetHeight,innerHeight)*1.05)schedule();
    }else if(!root.classList.contains('intro-active'))dock.hidden=reduced.matches||scrollY<scene.offsetHeight*.34;
  },{passive:true});
  addEventListener('resize',()=>{complete=false;schedule();},{passive:true});
  document.addEventListener('visibilitychange',schedule);
  document.addEventListener('waset:intro-end',sync);
  document.fonts?.ready.then(schedule);
  reduced.addEventListener('change',sync);
  motion.addEventListener('click',sync);
  // Also recover if the entrance had to fail open before emitting its event.
  new MutationObserver(()=>{if(!root.classList.contains('intro-active'))sync();}).observe(root,{attributes:true,attributeFilter:['class']});
  sync();
})();
