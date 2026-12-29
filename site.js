'use strict';
const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const copy={
fa:{
 title:'های‌ویندور | در و پنجره UPVC',home:'خانه',parts:'اجزای پنجره',styles:'انواع بازشو',about:'درباره ما',contact:'محاسبه قیمت',tag:'در و پنجره UPVC های‌ویندور',
 scroll:'اسکرول کنید',play:'پخش انیمیشن',pause:'توقف پخش',replay:'پخش دوباره',menu:'فهرست',language:'English',alt:'مقطع سه‌بعدی پنجره، از قاب و تقویت‌کننده‌های گالوانیزه تا شیشهٔ دوجداره',
 track:['نمای کلی','زهوار','شیشه','گالوانیزه','پروفیل','مونتاژ'],
 labels:['نمای کلی','زهوار و درزگیر','شیشهٔ دوجداره','تقویت‌کنندهٔ گالوانیزه','پروفیل قاب و لنگه','مونتاژ کامل'],
 stages:[
 ['مهندسی','یک پنجره','پیش از انتخاب پنجره برای خانه‌تان، از نزدیک ببینید شیشه، پروفیل و گالوانیزه چطور کنار هم قرار می‌گیرند.'],
 ['زهوار و','درزگیرها','زهوار، شیشه را در قاب نگه می‌دارد. نوارهای لاستیکی فاصلهٔ بین شیشه و پروفیل را می‌بندند.'],
 ['شیشهٔ','دوجداره','دو لایه شیشه را از هم جدا کنید تا اسپیسر را ببینید. این قطعه فاصلهٔ بین دو شیشه را ثابت نگه می‌دارد.'],
 ['تقویت‌کنندهٔ','گالوانیزه','دو قوطی فولادی از دل قاب و لنگه بیرون می‌آیند. این قطعات به حفظ شکل پنجره زیر وزن شیشه کمک می‌کنند.'],
 ['قاب و لنگهٔ','یوپی‌وی‌سی','قاب به دیوار متصل می‌شود و لنگه، بخش بازشوی پنجره است. هر دو یک محفظه برای قوطی گالوانیزه دارند.'],
 ['از قطعات','تا پنجره','حالا شیشه و درزگیرها سر جایشان هستند. برای انتخاب نوع بازشو، فضای کنار پنجره را در نظر بگیرید.']
 ],
 inspo:'ایده‌هایی برای خانهٔ شما',
 slides:[
 ['کشویی','راهی به تراس','وقتی کنار در جایی برای چرخش لنگه ندارید، بازشوی کشویی روی ریل حرکت می‌کند و فضای اتاق را آزاد می‌گذارد.','نمای ویلایی با در کشویی رو به حیاط'],
 ['لولایی','هوای تازه در اتاق','اگر جلوی پنجره فضای کافی دارید، بازشوی لولایی به شما اجازه می‌دهد تمام عرض لنگه را برای جریان هوا باز کنید.','پنجرهٔ لولایی سفید در اتاق نشیمن'],
 ['ثابت','قابی برای منظره','جایی که فقط به نور و دید نیاز دارید، پنجرهٔ ثابت را انتخاب کنید. برای تهویه می‌توانید کنار آن یک لنگهٔ بازشو بگذارید.','پنجرهٔ ثابت با چشم‌انداز کوهستان']
 ],
 who:'های‌ویندور',intro:'ما در و پنجرهٔ UPVC می‌سازیم. برای مشاوره، عرض و ارتفاع تقریبی هر دهانه و تعداد پنجره‌ها را آماده کنید تا دربارهٔ مدل مناسب و برآورد قیمت صحبت کنیم.',
 help:'مشاوره و استعلام قیمت',call:'تماس با های‌ویندور',copy:'کپی شماره تماس',copied:'شماره کپی شد',notice:'مدل سه‌بعدی و تصاویر فضاها برای نمایش ایده‌های طراحی هستند.',back:'بازگشت به بالا'
},
en:{
 title:'HIWINDOOR | UPVC Windows & Doors',home:'Home',parts:'Components',styles:'Window styles',about:'About us',contact:'Price calculator',tag:'HIWINDOOR UPVC Windows & Doors',
 scroll:'Scroll to explore',play:'Play animation',pause:'Pause',replay:'Play again',menu:'Menu',language:'فارسی',alt:'3D window section with double glazing, seals and steel reinforcement inside the sash and frame',
 track:['Overview','Bead','Glass','Steel','Frame','Assembly'],
 labels:['Overview','Bead and seals','Double glazing','Galvanized steel','Frame and sash','Assembly'],
 stages:[
 ['Inside a','window','Before you choose a window for your home, see how the glass, UPVC profiles and steel cores fit together.'],
 ['Bead and','seals','The glazing bead holds the glass in place. Flexible seals close the gaps between the panes and the sash.'],
 ['Double','glazing','Look between the two panes. A hollow spacer keeps them a fixed distance apart around the edge of the glass.'],
 ['Galvanized','steel','Two steel cores slide out of the frame and sash. They help the window hold its shape under the weight of the glass.'],
 ['Frame','and sash','The frame attaches to the wall. The sash opens and closes. Each profile has a hollow chamber for a steel core.'],
 ['Fully','assembled','With the glass and seals in place, consider how much room you have around the window to choose an opening style.']
 ],
 inspo:'Ideas for your home',
 slides:[
 ['Sliding','Open to the terrace','Sliding doors travel along a track, leaving space for furniture where a hinged door would swing into the room.','A sliding patio door overlooking a courtyard'],
 ['Casement','Let the air in','When you have space for a sash to swing, a side hinge opens the full width of the window to fresh air.','White casement window in a sunlit living room'],
 ['Fixed','Frame the view','A fixed window brings in light and frames the landscape. Pair it with an opening sash if the room needs ventilation.','Mountain view through a fixed picture window']
 ],
 who:'Hiwindoor',intro:'We make UPVC windows and doors. Have the approximate width, height and number of openings ready when you call. We’ll discuss the right style for your space and estimate the cost.',
 help:'Advice and pricing',call:'Call Hiwindoor',copy:'Copy phone number',copied:'Number copied',notice:'The 3D model and interiors are illustrative design concepts.',back:'Back to top'
}};
const scene=q('#home'), canvas=q('canvas'), ctx=canvas.getContext('2d'), stages=[0,.16,.32,.5,.715,1];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lang=location.hash==='#en'?'en':'fa', stage=-1, slide=0, playing=false, task=0, lastActive='', lastFrame=-1;
try{ if(location.hash!=='#en'&&localStorage.getItem('hiwindoor-lang')==='en')lang='en' }catch{}
const t=()=>copy[lang], clamp=x=>Math.max(0,Math.min(x,1));
function extent(){return scene.offsetHeight-q('.stage').offsetHeight}
function progress(){return clamp(scrollY/extent())}
function nearest(p){return stages.reduce((m,v,i)=>Math.abs(v-p)<Math.abs(stages[m]-p)?i:m,0)}
// The first and last views are independently available before the animation bundle loads.
const sources={0:'profile.webp',80:'exploded.webp'}, images=new Map();
let desired=0,available=[0,80];
function loadFrame(n){
 if(!images.has(n)){
  const img=new Image();
  images.set(n,img);
  img.onload=()=>{if(desired===n)paint(n)};
  img.src=sources[n];
 }
 return images.get(n);
}
function paint(n){
 const img=images.get(n);
 if(!img?.naturalWidth||n===lastFrame)return;
 lastFrame=n;canvas.style.backgroundImage='none';
 ctx.clearRect(0,0,1000,1000);ctx.drawImage(img,0,0,1000,1000);
}
function frame(n){
 desired=available.includes(n)?n:available.reduce((a,b)=>Math.abs(a-n)<=Math.abs(b-n)?a:b);
 const dir=desired>=lastFrame?1:-1;
 loadFrame(desired);paint(desired);
 for(let i=1;i<=5;i++){
  const next=desired+dir*i;
  if(sources[next])loadFrame(next);
 }
 if(images.size>21)for(const k of images.keys())if(k!==0&&k!==80&&Math.abs(k-desired)>8)images.delete(k);
}
window.installAssembly=frames=>{
 for(const [key,value] of Object.entries(frames)) sources[key]='data:image/webp;base64,'+value;
 available=Object.keys(sources).map(Number);
 update();
};
function setSlide(i){
 slide=i;
 const [name,title,body]=t().slides[i];
 q('.galleryText h2').textContent=title;q('.galleryText p').textContent=body;
 all('.photos img').forEach((el,k)=>{el.classList.toggle('active',k===i);el.alt=k===i?t().slides[k][3]:''});
 all('.tabs button').forEach((el,k)=>{el.setAttribute('aria-pressed',i===k);el.classList.toggle('active',k===i);el.querySelector('span').textContent=t().slides[k][0]});
}
function labelPlay(){
 q('#auto span').textContent=t()[playing?'pause':progress()>.998?'replay':'play'];
 q('#auto use').setAttribute('href',playing?'#pause':'#play');
}
function setStage(i){
 stage=i;
 const [a,b,c]=t().stages[i];
 q('h1 span').textContent=a;q('h1 strong').textContent=b;q('#subtitle').textContent=c;
 q('.counter b').textContent='0'+(i+1);
 all('.track button').forEach((el,n)=>{
  el.classList.toggle('on',i===n);el.classList.toggle('past',i>n);
  el.setAttribute('aria-current',i===n?'step':'false');
 });
 if(!reduced.matches)q('.words').animate([{opacity:.32,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
 labelPlay();
}
function update(){
 const p=progress(),i=nearest(p);
 const x=stages.findIndex(v=>v>=p),units=x<=0?0:x-1+(p-stages[x-1])/(stages[x]-stages[x-1]);
 const pos=(reduced.matches&&!playing)?stages[i]:p;
 const lift=Math.min(1,2.1*Math.min(pos,1-pos));
 frame(Math.round(80*lift));
 if(i!==stage)setStage(i);
 if(!playing&&i===5)labelPlay();
 q('.track').style.setProperty('--progress',units*20+'%');
 q('.light').style.filter='hue-rotate('+(-30*Math.sin(pos*2*Math.PI))+'deg)';
 q('.product').style.setProperty('--shadow',1-lift*.56);
 const hidden=p>.034;
 if(hidden!==q('#pins').inert){q('#pins').inert=hidden;q('#pins').classList.toggle('off',hidden)}
 let active=scrollY<30?'home':'parts';
 if(q('#estimate').getBoundingClientRect().top<innerHeight*.48)active='estimate';
 if(q('#styles').getBoundingClientRect().top<innerHeight*.45)active='styles';
 if(q('#about').getBoundingClientRect().top<innerHeight*.47||scrollY+innerHeight>=document.documentElement.scrollHeight-4)active='about';
 if(active!==lastActive){
  lastActive=active;all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active));
  q('header').classList.toggle('scrolled',['estimate','styles','about'].includes(active));
 }
}
function stop(){
 cancelAnimationFrame(task);task=0;playing=false;labelPlay();
}
function goTo(to,auto=false){
 stop();playing=auto;labelPlay();
 const from=scrollY,delta=extent()*to-from;
 const duration=auto?Math.max(2300,19000*Math.abs(delta)/extent()):reduced.matches?0:Math.min(1450,450+Math.abs(delta)/2.3);
 const start=performance.now();
 function step(now){
  const u=duration?clamp((now-start)/duration):1;
  window.scrollTo({top:from+delta*(auto?u:u*u*(3-2*u)),behavior:'instant'});
  if(u<1)task=requestAnimationFrame(step);
  else{update();stop()}
 }
 task=requestAnimationFrame(step);
}
function toggleMenu(on){
 q('header').classList.toggle('open',on);q('#burger').setAttribute('aria-expanded',on);
}
function translate(){
 const rtl=lang==='fa';
 document.documentElement.lang=lang;
 document.documentElement.dir=q('nav').dir=rtl?'rtl':'ltr';
 document.title=t().title;
 all('[data-text]').forEach(n=>n.textContent=t()[n.dataset.text]);
 q('#lang span').textContent=rtl?'EN':'فا';
 q('#lang').setAttribute('aria-label',t().language);
 q('#burger').setAttribute('aria-label',t().menu);
 q('#copyNumber').setAttribute('aria-label',t().copy);
 q('#contact small').textContent='';
 q('canvas').setAttribute('aria-label',t().alt);
 all('.track button').forEach((el,i)=>{
  el.querySelector('span').textContent=t().track[i];el.setAttribute('aria-label',t().labels[i]);
 });
 all('#pins button').forEach(btn=>{btn.querySelector('span').textContent=t().labels[btn.dataset.stop]});
 setSlide(slide);stage=-1;update();document.dispatchEvent(new Event("languagechange"));
}
stages.forEach((v,i)=>{
 const el=document.createElement('button');el.append(document.createElement('span'));el.dataset.stop=i;q('.track').append(el);
});
all('#pins button').forEach(el=>el.append(document.createElement('span')));
all('[data-stop]').forEach(el=>el.onclick=()=>goTo(stages[el.dataset.stop]));
q('#lang').onclick=()=>{lang=lang==='fa'?'en':'fa';try{localStorage.setItem('hiwindoor-lang',lang)}catch{}toggleMenu(false);translate()};
q('#burger').onclick=()=>toggleMenu(!q('header').classList.contains('open'));
all('a').forEach(a=>a.addEventListener('click',e=>{
 stop();toggleMenu(false);
 if(a.hash==='#parts'||a.hash==='#home'){e.preventDefault();goTo(a.hash==='#home'?0:.32)}
}));
q('#auto').onclick=()=>{
 if(playing)return stop();
 if(progress()>.998)window.scrollTo({top:0,behavior:'instant'});
 goTo(1,true);
};
q('#next').onclick=()=>stage===5?q('#estimate').scrollIntoView():goTo(stages[stage+1]);
all('.tabs button').forEach((el,k)=>el.onclick=()=>setSlide(k));
let resetCopy;
q('#copyNumber').onclick=async()=>{
 const status=q('#contact small');
 try{await navigator.clipboard.writeText('09125233007');status.textContent=t().copied}
 catch{const range=document.createRange();range.selectNodeContents(q('#contact div a'));getSelection().removeAllRanges();getSelection().addRange(range);status.textContent='0912 523 3007'}
 clearTimeout(resetCopy);resetCopy=setTimeout(()=>status.textContent='',2600);
};
addEventListener('keydown',e=>{
 if(e.key==='Escape')toggleMenu(false);
 if(['Escape','ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))stop();
});
for(const event of ['wheel','touchstart','pointerdown'])addEventListener(event,e=>{
 if((event==='wheel'||!e.target.closest('#auto'))&&task)stop();
 if(!e.target.closest('header'))toggleMenu(false);
},{passive:true});
let busy=false;
function refresh(){if(!busy){busy=true;requestAnimationFrame(()=>{busy=false;update()})}}
addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
translate();
const bundle=document.createElement('script');bundle.src='assembly.js';bundle.async=true;document.head.append(bundle);
