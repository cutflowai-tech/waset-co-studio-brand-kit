(() => {
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=matchMedia('(max-width: 760px)');
  const toggle=document.querySelector('#motion-toggle');
  const clients=document.querySelector('.client-names');
  const capsule=document.querySelector('.inline-film');
  const closing=document.querySelector('.closing-stage');
  if(!clients||!capsule||!closing||!('IntersectionObserver' in window))return;
  let films=[],frame=0;
  const active=new Set();
  const clamp=value=>Math.min(1,Math.max(0,value));
  const smooth=value=>{const p=clamp(value);return p*p*(3-2*p);};
  const enabled=()=>!reduced.matches&&toggle?.getAttribute('aria-pressed')!=='true';
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting)active.add(entry.target);else active.delete(entry.target);
    }
    schedule();
  },{rootMargin:'120px 0px',threshold:0});
  [clients,capsule,closing].forEach(element=>observer.observe(element));
  function findFilms(){
    films.forEach(film=>{observer.unobserve(film);active.delete(film);});
    films=[...document.querySelectorAll('.work-item')];
    films.forEach(film=>observer.observe(film));
    schedule();
  }
  function update(){
    frame=0;
    if(!enabled()||document.hidden)return;
    const height=innerHeight;
    // Read stable layout before applying styles. Native scroll stays untouched.
    const names=active.has(clients)?[...clients.children].map(element=>({element,top:element.getBoundingClientRect().top-parseFloat(element.style.getPropertyValue('--name-y')||0)})):[];
    const cards=films.filter(film=>active.has(film)).map(element=>({element,rect:element.getBoundingClientRect()}));
    const c=active.has(capsule)?capsule.getBoundingClientRect():null;
    const end=active.has(closing)?closing.getBoundingClientRect():null;
    names.forEach(({element,top},index)=>{
      const progress=smooth((height*.92-top)/(height*.38)-index*.055);
      element.style.setProperty('--name-opacity',(.2+progress*.8).toFixed(3));
      element.style.setProperty('--name-y',`${((1-progress)*(mobile.matches?18:32)).toFixed(1)}px`);
    });
    cards.forEach(({element,rect})=>{
      const progress=smooth((height*.94-rect.top)/(height*.62));
      element.style.setProperty('--film-inset',`${((1-progress)*(element.classList.contains('is-featured')?12:5)).toFixed(2)}%`);
      element.style.setProperty('--film-scale',(.94+progress*.06).toFixed(4));
      element.style.setProperty('--film-y',`${((1-progress)*(mobile.matches?16:32)).toFixed(1)}px`);
    });
    if(c){
      const progress=smooth((height*.9-c.top)/(height*.52));
      capsule.style.setProperty('--capsule-inset',`${((1-progress)*29).toFixed(2)}%`);
    }
    if(end){
      // Complete by the bottom of the document, including tall screens.
      const remaining=Math.max(0,document.documentElement.scrollHeight-height-scrollY);
      const travel=Math.min(height*.65,Math.max(1,remaining+height*.95-end.top));
      const progress=smooth((height*.95-end.top)/travel);
      closing.style.setProperty('--closing-scale',((mobile.matches ? .94 : .88)+progress*(mobile.matches ? .06 : .12)).toFixed(4));
      closing.style.setProperty('--closing-y',`${((1-progress)*(mobile.matches?16:30)).toFixed(1)}px`);
    }
  }
  function schedule(){if(!frame&&enabled()&&!document.hidden)frame=requestAnimationFrame(update);}
  function sync(){
    root.classList.toggle('motion-ready',enabled());
    if(!enabled()){cancelAnimationFrame(frame);frame=0;}else schedule();
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule,{passive:true});
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('waset:films-rendered',findFilms);
  document.fonts?.ready.then(schedule);
  reduced.addEventListener('change',sync);
  mobile.addEventListener('change',schedule);
  toggle?.addEventListener('click',sync);
  findFilms();sync();
})();
