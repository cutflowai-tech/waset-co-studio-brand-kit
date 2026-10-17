(() => {
  const root=document.documentElement;
  // Gradient is the approved presentation, including older comparison URLs.
  root.dataset.surface='gradient';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const motion=document.querySelector('#motion-toggle');
  const dialogs=[...document.querySelectorAll('dialog')];
  let scroller=null;
  function syncDialog(){
    if(!scroller)return;
    if(dialogs.some(dialog=>dialog.open))scroller.stop();else scroller.start();
  }
  function sync(){
    const enabled=!reduced.matches&&motion?.getAttribute('aria-pressed')!=='true'&&!document.hidden;
    if(enabled&&!scroller&&typeof Lenis==='function'){
      scroller=new Lenis({autoRaf:true,lerp:.065,smoothWheel:true,wheelMultiplier:.65,syncTouch:true,syncTouchLerp:.085,touchMultiplier:.85,anchors:{offset:-90},stopInertiaOnNavigate:true,prevent:node=>node.matches?.('dialog,.filter-row'),virtualScroll:data=>{
        if(data.event.ctrlKey||data.event.metaKey)return false;
        if(data.event.type==='wheel')data.deltaY=Math.max(-180,Math.min(180,data.deltaY));
      }});
      syncDialog();
    }else if(!enabled&&scroller){scroller.destroy();scroller=null;}
  }
  // Preserve form controls, media dialogs, modifiers and normal keyboard activation.
  addEventListener('keydown',event=>{
    if(!scroller||event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||dialogs.some(dialog=>dialog.open)||event.target.closest?.('input,textarea,select,button,[contenteditable="true"]'))return;
    const steps={ArrowDown:70,ArrowUp:-70,PageDown:innerHeight*.8,PageUp:-innerHeight*.8,' ':innerHeight*(event.shiftKey?-.8:.8)};
    let target;
    if(Object.hasOwn(steps,event.key))target=scroller.targetScroll+steps[event.key];
    else if(event.key==='Home')target=0;
    else if(event.key==='End')target=scroller.limit;
    else return;
    event.preventDefault();scroller.scrollTo(target);
  });
  dialogs.forEach(dialog=>new MutationObserver(syncDialog).observe(dialog,{attributes:true,attributeFilter:['open']}));
  reduced.addEventListener('change',sync);motion?.addEventListener('click',sync);
  document.addEventListener('visibilitychange',sync);
  sync();
})();
