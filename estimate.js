(()=>{
'use strict';
const $=s=>document.querySelector(s), form=$('#estimate'), calc=HWPrice.calculate;
const content={
 fa:{
 kicker:'های‌ویندور  /  UPVC',heading:'محاسبه آنلاین قیمت',sample:'قیمت‌های آزمایشی · برای قیمت قطعی تماس بگیرید',
 window:'پنجره',door:'در',width:'عرض (سانتی‌متر)',height:'ارتفاع (سانتی‌متر)',qty:'تعداد',opening:'نوع بازشو',fixed:'ثابت',hinged:'لولایی',sliding:'کشویی',layout:'تقسیم‌بندی و لنگه‌ها',finish:'رنگ پروفیل',white:'سفید',anthracite:'ذغالی',wood:'طرح چوب',profile:'سری پروفیل',standard:'استاندارد',plus:'پلاس',glass:'نوع شیشه',double:'دوجداره',triple:'سه‌جداره',frosted:'دوجداره مات',install:'هزینه نصب را هم حساب کن',
 unit:'قیمت واحد',detail:'ریز هزینه‌های هر واحد',amount:'جمع نمونه',frame:'پروفیل و گالوانیزه',glazing:'شیشه',hardware:'یراق‌آلات',installation:'نصب',add:'افزودن به لیست برآورد',save:'ذخیره تغییرات',cancel:'انصراف',disclaimer:'مبلغ صرفاً نمونه است. امکان ساخت و قیمت نهایی پس از بررسی ابعاد و جزئیات مشخص می‌شود.',yourList:'لیست برآورد شما',grand:'مجموع نمونه',print:'چاپ یا ذخیره PDF',copy:'کپی برآورد',final:'استعلام قیمت قطعی',copied:'برآورد کپی شد.',tomans:'تومان',cm:'سانتی‌متر',sqm:'مترمربع',edit:'ویرایش',remove:'حذف',invalid:'ابعاد را بین ۳۰ و ۶۰۰ سانتی‌متر و تعداد را به‌صورت عدد صحیح بین ۱ تا ۹۹ وارد کنید.',diagram:'طرح شماتیک',panels:['یک لنگه','دو لنگه','سه لنگه','چهار لنگه'],moving:['همه ثابت','یک بازشو','دو بازشو'],without:'بدون نصب'
 },
 en:{
 kicker:'HIWINDOOR / UPVC',heading:'Price calculator',sample:'Sample prices only · Call for a confirmed quote',
 window:'Window',door:'Door',width:'Width (cm)',height:'Height (cm)',qty:'Qty',opening:'Opening style',fixed:'Fixed',hinged:'Hinged',sliding:'Sliding',layout:'Panels and openings',finish:'Frame finish',white:'White',anthracite:'Charcoal',wood:'Woodgrain',profile:'Profile series',standard:'Standard',plus:'Plus',glass:'Glass',double:'Double',triple:'Triple',frosted:'Frosted double',install:'Include installation',
 unit:'Unit price',detail:'Unit price breakdown',amount:'Sample total',frame:'Profile and steel',glazing:'Glass',hardware:'Hardware',installation:'Installation',add:'Add to estimate',save:'Save changes',cancel:'Cancel',disclaimer:'Illustrative prices only. Dimensions and specifications need review before production and final pricing.',yourList:'Your estimate',grand:'Sample subtotal',print:'Print or save PDF',copy:'Copy estimate',final:'Get a firm quote',copied:'Estimate copied.',tomans:'tomans',cm:'cm',sqm:'m²',edit:'Edit',remove:'Remove',invalid:'Enter dimensions from 30 to 600 cm and a whole quantity from 1 to 99.',diagram:'Schematic preview',panels:['1 panel','2 panels','3 panels','4 panels'],moving:['all fixed','1 opening','2 openings'],without:'No installation'
 }};
const t=()=>content[document.documentElement.lang],num=(v,d=2)=>Number(v).toLocaleString(document.documentElement.lang==='fa'?'fa-IR':'en-US',{maximumFractionDigits:d}),money=n=>num(n,0)+' '+t().tomans;
const initial={kind:'window',width:140,height:120,qty:1,opening:'hinged',leaves:2,operable:1,finish:'white',glass:'double',profile:'standard',install:false};
let obj={...initial},items=[],editing=-1;
try{items=JSON.parse(sessionStorage.getItem('hw-list')||'[]').filter(x=>calc(x)).map(x=>Object.fromEntries(Object.keys(initial).map(k=>[k,x[k]])))}catch{}
const clr={white:'#ffffff',anthracite:'#344256',wood:'#ac6b38'};
const pict={window:'M3 3h26v21H3ZM16 3v21M12 12v4',door:'M8 1h16v25H8ZM12 13v2',fixed:'M2 3h28v21H2ZM11 15l6-7m-2 10 5-6',hinged:'M2 3h28v21H2ZM3 4l21 9L3 23M26 11v4',sliding:'M2 3h28v21H2ZM15 3v21m3-21v21M11 11v5'};
const label=o=>t().panels[o.leaves-1]+' · '+t().moving[o.operable];
const title=o=>t()[o.kind]+' '+t()[o.opening]+' · '+label(o);
const describe=o=>[num(o.width,5)+' × '+num(o.height,5)+' '+t().cm,t()[o.profile],t()[o.finish],t()[o.glass],o.install?t().installation:t().without,t().qty+' '+num(o.qty)].join(' · ');
const read=value=>{
 const v=value.trim().replace(/[۰-۹٠-٩]/g,a=>a.charCodeAt(0)%16).replace(/[,٫]/g,'.');
 return /^\d+(\.\d+)?$/.test(v)?Number(v):NaN;
};
function layouts(){
 let values=[];
 for(let n=obj.opening==='sliding'?2:1;n<=4;n++){
  if(obj.opening==='fixed')values.push([n,0]);
  else {values.push([n,1]);if(n>=2)values.push([n,2])}
 }
 $('#layout').replaceChildren(...values.map(([leaves,operable])=>new Option(label({leaves,operable}),[leaves,operable].join('-'))));
 $('#layout').value=obj.leaves+'-'+obj.operable;
}
function choices(key,values){
 const el=$('#'+key);
 el.replaceChildren(...values.map(v=>{
  const btn=document.createElement('button');btn.type='button';
  btn.setAttribute('aria-pressed',obj[key]===v);
  btn.innerHTML=(pict[v]?'<svg aria-hidden="true" viewBox="0 0 32 28"><path d="'+pict[v]+'"/></svg>':'<i style="--color:'+clr[v]+'"></i>')+t()[v];
  btn.onclick=()=>{
   if(obj[key]===v)return;
   obj[key]=v;
   if(key==='kind'){
    if(v==='door'){if(obj.opening==='fixed')obj.opening='hinged';obj.leaves=obj.opening==='sliding'?2:1;obj.operable=1}
    else if(obj.opening==='hinged')obj.leaves=2;
    if(v==='door'&&obj.width===140&&obj.height===120){$('#width').value=90;$('#height').value=210}
    if(v==='window'&&obj.width===90&&obj.height===210){$('#width').value=140;$('#height').value=120}
   }
   if(key==='opening'){
    obj.leaves=v==='sliding'?2:(obj.kind==='window'&&v==='hinged'?2:1);
    obj.operable=v==='fixed'?0:1;
   }
   render();el.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  };
  return btn
 }));
}
function draw(){
 const {width:w,height:h,leaves:n,operable:m,opening,finish,glass}=obj;
 const scale=Math.min(284/w,151/h),W=w*scale,H=h*scale,F=Math.min(7,W/n/6,H/7),L=W/n;
 let svg='<svg role="img" aria-label="'+t().diagram+'" viewBox="0 0 370 208"><defs><linearGradient id="glassPaint" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#b6def5"/><stop offset="0.5" stop-color="#f8fcff"/><stop offset="1" stop-color="#91c5ea"/></linearGradient></defs><g transform="translate('+(178-W/2)+' '+(90-H/2)+')">';
 const rect=(x,y,a,b,color,s='#7493aa')=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" fill="'+color+'" stroke="'+s+'" stroke-width=".8"/>';
 svg+=rect(0,0,W,H,clr[finish]);
 for(let j=0;j<n;j++){
  const open=m===2?(n===3?j!==1:(j===n/2-1||j===n/2)):m===1&&j===Math.floor(n/2);
  const x=j*L+F,y=F,a=L-2*F,b=H-2*F;
  if(open)svg+=rect(x-F*.42,F*.58,a+.84*F,b+.84*F,clr[finish]);
  svg+=rect(x,y,a,b,glass==='frosted'?'#d8e6e9':'url(#glassPaint)');
  if(open){
   const left=j<n/2,handle=left?x+a:x;
   if(opening==='hinged')svg+='<path d="M'+(left?x:x+a)+' '+y+' L'+handle+' '+H/2+' L'+(left?x:x+a)+' '+(H-y)+'" stroke="#477795" stroke-width="1" stroke-dasharray="4 3" fill="none"/>';
   else svg+=rect(x,y+b-2,a,2,'#7595ab');
   svg+=rect(handle-1.6,H/2-5,3.2,10,'#183656','#183656');
  }
 }
 svg+='<path stroke="#5d7a93" stroke-width="1" fill="none" d="M0 '+(H+9)+'v6m0-3h'+W+'m0 3v-6 M'+(W+9)+' 0h6m-3 0v'+H+'m3 0h-6"/><g text-anchor="middle" fill="#204766" font-size="13"><text x="'+W/2+'" y="'+(H+30)+'">'+num(w)+'</text><text transform="translate('+(W+28)+' '+H/2+') rotate(-90)">'+num(h)+'</text></g></g></svg>';
 $('#drawing').innerHTML=svg;
}
function refresh(){
 let ok=true;
 for(const k of ['width','height','qty']){
  const input=$('#'+k),v=read(input.value);
  const valid=k==='qty'?v>=1&&v<=99&&Number.isInteger(v):v>=30&&v<=600;
  input.setAttribute('aria-invalid',!valid);ok=ok&&valid;obj[k]=v;
 }
 const result=calc(obj);
 $('#qtyError').textContent=ok?'':t().invalid;
 $('#addLine').disabled=!result;
 $('#unit').textContent=result?money(result.unit):'—';
 $('#amount').textContent=$('.mobileTotal b').textContent=result?money(result.total):'—';
 $('#breakdown').innerHTML=result?['frame','glazing','hardware','installation'].map(k=>'<div class="cost"><span>'+t()[k]+'</span><span>'+money(result[k])+'</span></div>').join(''):'—';
 $('#spec').textContent=result?title(obj)+' · '+num(result.area)+' '+t().sqm:'';
 if(result)draw();else $('#drawing').textContent='—';
}
function list(){
 $('#quote').hidden=!items.length;
 $('#items').innerHTML=items.map((o,i)=>'<div class="itemRow"><div><b>'+title(o)+'</b><p>'+describe(o)+'</p></div><b>'+money(calc(o).total)+'</b><div class="rowActions"><button data-edit="'+i+'">'+t().edit+'</button><button data-remove="'+i+'">'+t().remove+'</button></div></div>').join('');
 $('#grand').textContent=money(items.reduce((sum,o)=>sum+calc(o).total,0));
 $('#status').textContent='';
 try{sessionStorage.setItem('hw-list',JSON.stringify(items))}catch{}
}
function render(){
 form.querySelectorAll('[data-c]').forEach(n=>n.textContent=t()[n.dataset.c]);
 choices('kind',['window','door']);
 choices('opening',obj.kind==='window'?['fixed','hinged','sliding']:['hinged','sliding']);
 choices('finish',['white','anthracite','wood']);
 layouts();
 for(const [key,vals] of Object.entries({profile:['standard','plus'],glass:['double','triple','frosted']})){
  $('#'+key).replaceChildren(...vals.map(v=>new Option(t()[v],v)));$('#'+key).value=obj[key]
 }
 $('#install').checked=obj.install;$('#cancel').hidden=editing<0;
 $('#addLine').textContent=editing<0?t().add:t().save;
 refresh();list();
}
function edit(i){
 editing=i;obj={...items[i]};for(const k of ['width','height','qty'])$('#'+k).value=obj[k];
 render();form.scrollIntoView();
}
$('#items').onclick=e=>{
 const {edit:i,remove:k}=e.target.dataset;
 if(i!=null)edit(+i);
 if(k!=null){items.splice(+k,1);if(editing==k)editing=-1;else if(editing>k)editing--;render()}
};
$('#addLine').onclick=()=>{
 if(!calc(obj))return;
 if(editing<0)items.push({...obj});else items[editing]={...obj};
 editing=-1;render();$('#quote').scrollIntoView({block:'nearest'});
};
$('#cancel').onclick=()=>{editing=-1;render()};
$('#print').onclick=()=>window.print();
$('#copy').onclick=async()=>{
 const data=['HIWINDOOR · 0912 523 3007',t().sample,...items.map(o=>title(o)+' · '+describe(o)+' · '+money(calc(o).total)),t().grand+'  '+$('#grand').textContent].join('\n');
 try{await navigator.clipboard.writeText(data);$('#status').textContent=t().copied}catch{$('#status').textContent=data}
};
for(const name of ['width','height','qty'])$('#'+name).oninput=refresh;
for(const name of ['glass','profile','install'])$('#'+name).onchange=e=>{obj[name]=name==='install'?e.target.checked:e.target.value;refresh()};
$('#layout').onchange=e=>{[obj.leaves,obj.operable]=e.target.value.split('-').map(Number);refresh()};
function mobile(){
 const y=$('#options').getBoundingClientRect();
 form.classList.toggle('live',y.top<innerHeight*.65&&y.bottom>innerHeight*.26);
}
addEventListener('scroll',mobile,{passive:true});addEventListener('resize',mobile);
document.addEventListener('languagechange',render);
render();mobile();
})();
