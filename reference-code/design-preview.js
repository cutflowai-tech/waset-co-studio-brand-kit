const menuButton=document.querySelector('.menu-toggle');
const mobileNav=document.querySelector('#mobile-nav');
function closeMenu(){mobileNav.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.querySelector('span').textContent='+';}
menuButton.addEventListener('click',()=>{const opening=mobileNav.hidden;mobileNav.hidden=!opening;menuButton.setAttribute('aria-expanded',String(opening));menuButton.querySelector('span').textContent=opening?'−':'+';});
mobileNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
const filmDialog=document.querySelector('#film-dialog');
const contactDialog=document.querySelector('#contact-dialog');
const dialogVideo=document.querySelector('#dialog-video');
const dialogEmbed=document.querySelector('#dialog-embed');
const heroVideo=document.querySelector('#hero-video');
const inlineVideo=document.querySelector('#inline-video');
const motionToggle=document.querySelector('#motion-toggle');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused=false;
const heroSoundToggle=document.querySelector('#hero-sound-toggle');
let heroSoundEnabled=true;
let heroPlayPending=false;
let heroAutoplayBlocked=false;
heroVideo.volume=.7;
function updateHeroSound(){
  heroSoundToggle.setAttribute('aria-pressed',String(heroSoundEnabled));
  heroSoundToggle.querySelector('.sound-label').textContent=heroSoundEnabled?'Mute sound':heroAutoplayBlocked?'Play with sound':'Enable sound';
  heroSoundToggle.dataset.blocked=String(heroAutoplayBlocked&&!heroSoundEnabled);
}
function silenceHero(){
  heroAutoplayBlocked=false;heroSoundEnabled=false;heroVideo.muted=true;heroVideo.pause();updateHeroSound();
}
function canPlayHero(){
  return !document.hidden&&!motionPaused&&!filmDialog.open&&!contactDialog.open&&(visibleMotion.get(heroVideo)||document.documentElement.classList.contains('film-background-ready'))&&heroVideo.getAttribute('src');
}
async function playHero(){
  if(heroPlayPending)return;
  heroPlayPending=true;
  heroVideo.muted=!heroSoundEnabled;
  try{await heroVideo.play();}
  catch(error){
    // Respect the browser's autoplay decision; never try to bypass it.
    if(error.name==='NotAllowedError'){
      heroAutoplayBlocked=true;heroSoundEnabled=false;heroVideo.muted=true;updateHeroSound();
      if(canPlayHero())await heroVideo.play().catch(()=>{});
    }
  }finally{heroPlayPending=false;}
}
heroSoundToggle.addEventListener('click',()=>{
  heroAutoplayBlocked=false;heroSoundEnabled=!heroSoundEnabled;heroVideo.muted=!heroSoundEnabled;updateHeroSound();
  if(heroSoundEnabled&&canPlayHero())playHero();
});
updateHeroSound();
const visibleMotion=new Map([[heroVideo,true],[inlineVideo,false]]);
function syncHero(){
  const enabled=!document.hidden&&!reducedMotion.matches&&!motionPaused&&!filmDialog.open&&!contactDialog.open;
  for(const video of [heroVideo,inlineVideo]){
    if(enabled&&(visibleMotion.get(video)||(video===heroVideo&&document.documentElement.classList.contains('film-background-ready')))&&video.getAttribute('src')){if(video===heroVideo)playHero();else video.play().catch(()=>{});}
    else video.pause();
  }
  motionToggle.hidden=reducedMotion.matches;
}
motionToggle.addEventListener('click',()=>{motionPaused=!motionPaused;motionToggle.setAttribute('aria-pressed',String(motionPaused));motionToggle.replaceChildren(document.createTextNode(motionPaused?'Resume motion ':'Pause motion '));const icon=document.createElement('span');icon.setAttribute('aria-hidden','true');icon.textContent=motionPaused?'▶':'Ⅱ';motionToggle.append(icon);syncHero();});
document.addEventListener('visibilitychange',syncHero);
document.addEventListener('waset:background-change',syncHero);
reducedMotion.addEventListener('change',syncHero);
if('IntersectionObserver'in window){const motionObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>visibleMotion.set(entry.target.classList.contains('hero-scene')?heroVideo:inlineVideo,entry.isIntersecting));syncHero();},{threshold:.08});motionObserver.observe(document.querySelector('.hero-scene'));motionObserver.observe(document.querySelector('.inline-film'));}
function stopDialogFilm(){dialogVideo.pause();dialogVideo.removeAttribute('src');dialogVideo.classList.remove('is-portrait');dialogVideo.load();dialogEmbed.removeAttribute('src');}
dialogVideo.addEventListener('loadedmetadata',()=>dialogVideo.classList.toggle('is-portrait',dialogVideo.videoHeight>dialogVideo.videoWidth));
filmDialog.addEventListener('close',()=>{stopDialogFilm();syncHero();});
contactDialog.addEventListener('close',syncHero);
document.querySelectorAll('[data-contact]').forEach(button=>button.addEventListener('click',()=>{closeMenu();if(filmDialog.open)filmDialog.close();contactDialog.showModal();syncHero();}));
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{const box=dialog.getBoundingClientRect();if(event.target===dialog&&(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom))dialog.close();});});

const categoryNames={architecture:'Property films',luxury:'Social edits',lifestyle:'Brand films'};
const previewAssets={
  '/assets/waset-22719-e-range.mp4':{preview:'/assets/waset-hero-scene.mp4'},
  '/assets/waset-6g-630.mp4':{preview:'/assets/waset-6g-630-preview.mp4',poster:'/assets/waset-6g-630-portrait.jpg',portrait:true},
  '/assets/waset-10-years-anniversary.mp4':{preview:'/assets/waset-10-years-anniversary-preview.mp4',poster:'/assets/waset-10-years-anniversary-portrait.jpg',portrait:true}
};
const fallbackFilms=[
  {title:'22719 E Range',category:'architecture',description:'Property film · horizontal format.',poster_url:'/assets/waset-22719-e-range.jpg',playback_url:'/assets/waset-22719-e-range.mp4',kind:'video'},
  {title:'6G 630',category:'luxury',description:'Vertical property film for social.',poster_url:'/assets/waset-6g-630.jpg',playback_url:'/assets/waset-6g-630.mp4',kind:'video'},
  {title:'10 Years Anniversary',category:'lifestyle',description:'Anniversary film · vertical format.',poster_url:'/assets/waset-10-years-anniversary.jpg',playback_url:'/assets/waset-10-years-anniversary.mp4',kind:'video'}
];
let films=fallbackFilms;
let selectedFilter='all';
const workGrid=document.querySelector('#work-grid');
const workCount=document.querySelector('#filter-count');
function stopPreviews(){workGrid.querySelectorAll('video').forEach(video=>{video.pause();video.removeAttribute('src');video.load();video.classList.remove('is-ready');});}
function openFilm(film){
  silenceHero();
  stopPreviews();
  stopDialogFilm();
  document.querySelector('#film-dialog-title').textContent=film.title;
  document.querySelector('#dialog-category').textContent=(categoryNames[film.category]||'Selected work').toUpperCase();
  document.querySelector('#dialog-description').textContent=film.description||'A film shaped by Waset Co Studio.';
  dialogVideo.hidden=film.kind!=='video';dialogEmbed.hidden=film.kind!=='embed';
  if(film.kind==='embed'){dialogEmbed.src=film.playback_url;dialogEmbed.title=film.title+' film';}
  else{dialogVideo.removeAttribute('poster');dialogVideo.src=film.playback_url;}
  filmDialog.showModal();syncHero();
  if(film.kind==='video'){dialogVideo.muted=false;dialogVideo.play().catch(()=>{});}
}
function filmCard(film,index){
  const asset=previewAssets[film.playback_url];
  const button=document.createElement('button');button.type='button';button.className='work-item';button.classList.toggle('is-featured',selectedFilter==='all'&&film===films[0]);button.classList.toggle('is-portrait',!!asset?.portrait);button.setAttribute('aria-label','Watch '+film.title);
  const imageBox=document.createElement('span');imageBox.className='work-image';
  const image=document.createElement('img');image.src=asset?.poster||film.poster_url||'/assets/waset-22719-e-range.jpg';image.alt='';image.loading='lazy';
  const number=document.createElement('span');number.className='work-number';number.textContent='WASET / '+String(index+1).padStart(2,'0');
  const category=document.createElement('span');category.className='work-category';category.textContent=(categoryNames[film.category]||'Film').toUpperCase();
  const play=document.createElement('span');play.className='work-play';play.textContent='▶';
  imageBox.append(image);
  if(asset?.preview){
    const preview=document.createElement('video');preview.muted=true;preview.loop=true;preview.playsInline=true;preview.preload='none';preview.setAttribute('aria-hidden','true');
    preview.addEventListener('loadeddata',()=>preview.classList.add('is-ready'));
    const start=()=>{if(reducedMotion.matches||motionPaused||filmDialog.open||contactDialog.open)return;preview.src=asset.preview;preview.play().catch(()=>{});};
    const stop=()=>{preview.pause();preview.removeAttribute('src');preview.load();preview.classList.remove('is-ready');};
    button.addEventListener('mouseenter',start);button.addEventListener('mouseleave',stop);button.addEventListener('focus',start);button.addEventListener('blur',stop);
    imageBox.append(preview);
  }
  imageBox.append(number,category,play);
  const meta=document.createElement('span');meta.className='work-item-meta';
  const titleWrap=document.createElement('span');
  const kind=document.createElement('small');kind.textContent=(categoryNames[film.category]||'Selected film').toUpperCase();
  const title=document.createElement('strong');title.textContent=film.title;
  titleWrap.append(kind,title);
  const action=document.createElement('span');action.textContent='WATCH FILM ↗';
  meta.append(titleWrap,action);button.append(imageBox,meta);
  button.addEventListener('click',()=>openFilm(film));
  return button;
}
function renderFilms(){
  const visible=films.filter(film=>selectedFilter==='all'||film.category===selectedFilter);
  stopPreviews();
  workGrid.replaceChildren(...visible.map((film,index)=>filmCard(film,films.indexOf(film))));
  workCount.textContent=String(visible.length).padStart(2,'0')+' '+(visible.length===1?'FILM':'FILMS');
  document.querySelector('#all-count').textContent=String(films.length).padStart(2,'0');
  document.dispatchEvent(new Event('waset:films-rendered'));
}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{selectedFilter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));renderFilms();}));
function updateHero(){
  const featured=films.find(film=>film.playback_url==='/assets/waset-22719-e-range.mp4')||films[0];
  if(!featured)return;
  document.querySelector('#featured-title').textContent=featured.title;
  document.querySelector('#hero-film').setAttribute('aria-label','Watch '+featured.title);
  document.querySelector('#hero-poster').src=featured.playback_url==='/assets/waset-22719-e-range.mp4'?'/assets/waset-hero-scene.jpg':featured.poster_url||'/assets/waset-hero-scene.jpg';
  document.querySelector('#hero-film').onclick=()=>openFilm(featured);
  if(featured.playback_url!=='/assets/waset-22719-e-range.mp4'){heroVideo.removeAttribute('src');heroVideo.load();}
}
renderFilms();updateHero();syncHero();
fetch('/api/videos',{cache:'no-store'}).then(response=>response.ok?response.json():null).then(data=>{
  if(!data||!Array.isArray(data.videos))return;
  const published=data.videos.filter(film=>Object.hasOwn(categoryNames,film.category)&&['video','embed'].includes(film.kind)&&film.playback_url);
  if(!published.length)return;
  films=published;renderFilms();updateHero();
}).catch(()=>{});

document.querySelector('#brief-form').addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const content=`WASET CO STUDIO — PROJECT BRIEF\n\nProject: ${data.get('type')}\nName: ${data.get('name')}\nEmail: ${data.get('email')}\n\nFilm details:\n${data.get('details')}\n\nPrepared locally in the design preview. This brief has not been sent.\n`;
  const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='waset-project-brief.txt';document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  document.querySelector('#brief-status').textContent='Your brief was downloaded. Nothing has been sent to the studio.';
});

