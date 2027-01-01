import { useEffect, useState } from 'react';
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
const NAMES={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
const fmt=d=>d.toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'});
export default function TodayPanel(){
 const[now,setNow]=useState(new Date());
 const[dl,setDl]=useState('');const[adhanOn,setAdhanOn]=useState(localStorage.getItem('uns.adhan')==='1');
 const cities=[['القاهرة',30.0444,31.2357],['الجيزة',30.0131,31.2089],['الإسكندرية',31.2001,29.9187],['المنصورة',31.0409,31.3785],['طنطا',30.7865,31.0004],['زفتى',30.7148,31.2439],['أسيوط',27.1809,31.1837],['الأقصر',25.6872,32.6396],['أسوان',24.0889,32.8998],['الرياض',24.7136,46.6753],['مكة',21.4225,39.8262],['المدينة',24.5247,39.5692],['جدة',21.4858,39.1925],['دبي',25.2048,55.2708]];const[coords,setCoords]=useState(()=>{try{const v=JSON.parse(localStorage.getItem('uns.city'));return v?{lat:v.lat,lng:v.lon??v.lng,label:v.label}:{lat:30.0444,lng:31.2357,label:'القاهرة'}}catch{return{lat:30.0444,lng:31.2357,label:'القاهرة'}}});
 useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{if(!adhanOn)return;const c=new Coordinates(coords.lat,coords.lng);const tt=new PrayerTimes(c,new Date(),(coords.label==='مكة'||coords.label==='المدينة'||coords.label==='جدة'?CalculationMethod.UmmAlQura():coords.label==='الرياض'?CalculationMethod.SaudiArabia?.()||CalculationMethod.UmmAlQura():coords.label==='دبي'?CalculationMethod.Dubai():CalculationMethod.Egyptian()));const timers=Object.keys(NAMES).filter(k=>k!=='sunrise').map(k=>{const ms=tt[k]-Date.now();return ms>0?setTimeout(()=>{new Audio('https://www.ashefaa.com/ruqia/Azan/7.mp3').play().catch(()=>{});if('Notification' in window&&Notification.permission==='granted')new Notification('حان وقت صلاة '+NAMES[k]);},ms):null});return()=>timers.forEach(x=>x&&clearTimeout(x))},[adhanOn,coords]);
 useEffect(()=>{navigator.geolocation?.getCurrentPosition(p=>setCoords({lat:p.coords.latitude,lng:p.coords.longitude,label:'موقعك'}),()=>{})},[]);
 const c=new Coordinates(coords.lat,coords.lng);
 const times=new PrayerTimes(c,now,(coords.label==='مكة'||coords.label==='المدينة'||coords.label==='جدة'?CalculationMethod.UmmAlQura():coords.label==='الرياض'?CalculationMethod.SaudiArabia?.()||CalculationMethod.UmmAlQura():coords.label==='دبي'?CalculationMethod.Dubai():CalculationMethod.Egyptian()));
 const next=times.nextPrayer(now);
 const nextTime=next==='none'?new PrayerTimes(c,new Date(now.getTime()+864e5),(coords.label==='مكة'||coords.label==='المدينة'||coords.label==='جدة'?CalculationMethod.UmmAlQura():coords.label==='الرياض'?CalculationMethod.SaudiArabia?.()||CalculationMethod.UmmAlQura():coords.label==='دبي'?CalculationMethod.Dubai():CalculationMethod.Egyptian())).fajr:times.timeForPrayer(next);
 const diff=Math.max(0,nextTime-now);
 const cd=`${Math.floor(diff/36e5)}:${String(Math.floor(diff/6e4)%60).padStart(2,'0')}:${String(Math.floor(diff/1e3)%60).padStart(2,'0')}`;
 const days=Math.ceil((new Date('2027-02-08T00:00:00+02:00')-now)/864e5);
 return <section dir="rtl" style={{background:'linear-gradient(135deg,#0b3d2e,#071a31)',color:'#f5ecd7',border:'1px solid #c9a227',borderRadius:20,padding:20,margin:'14px 0',textAlign:'center'}}>
  <div style={{opacity:.85}}>اليوم · {coords.label} · الصلاة القادمة</div>
  <div style={{fontSize:38,fontWeight:800}}>{NAMES[next]||'الفجر'} · {fmt(nextTime)}</div>
  <div dir="ltr" style={{fontSize:30,color:'#e8c766',fontWeight:700}}>{cd}</div>
  <div style={{display:'flex',flexWrap:'wrap',gap:8,justifyContent:'center',marginTop:12}}>
   {Object.keys(NAMES).map(k=><span key={k} style={{background:'#ffffff14',padding:'6px 10px',borderRadius:999}}>{NAMES[k]} {fmt(times[k])}</span>)}
  </div>
  <button onClick={async()=>{const v=!adhanOn;setAdhanOn(v);localStorage.setItem('uns.adhan',v?'1':'0');if(v&&'Notification' in window)await Notification.requestPermission();}} style={{marginTop:14,background:adhanOn?'#1d7a4f':'#c9a227',border:0,borderRadius:999,padding:'10px 22px',fontWeight:800,cursor:'pointer'}}>{adhanOn?'الأذان مفعّل 🔊 اضغط للإيقاف':'فعّل أذان محمد رفعت والإشعار عند كل صلاة'}</button>
  <button onClick={async()=>{setDl('جاري التنزيل...');try{const cache=await caches.open('zad-quran-pages-v1');let done=0;for(let i=1;i<=604;i+=20){await Promise.all(Array.from({length:Math.min(20,605-i)},(_,j)=>cache.add(`https://quran.ksu.edu.sa/png_big/${i+j}.png`).catch(()=>{})));done+=20;setDl(`نزل ${Math.min(done,604)} من 604 صفحة`)}const c2=await caches.open('uns-local-tafsir-v1');await Promise.all(['data/tafsir-muyassar.json','data/tafsir-wajiz.json','quran-text.json','data.json','quiz.json'].map(u=>c2.add(u).catch(()=>{})));const reg=await navigator.serviceWorker?.getRegistration();setDl(reg?.active?'تمام ✅ المصحف والتفسير جاهزين من غير نت':'نزلت الملفات، حدّث الصفحة مرة عشان الأوفلاين يشتغل')}catch(e){setDl('حصلت مشكلة، جرب على واي فاي')}}} style={{marginTop:10,background:'#c9a227',border:0,borderRadius:999,padding:'10px 22px',fontWeight:800,cursor:'pointer'}}>نزّل المصحف والتفسير للعمل من غير نت</button>
  {dl&&<div style={{marginTop:8}}>{dl}</div>}
  <div style={{marginTop:12}}><label>المدينة: </label><select value={coords.label} onChange={e=>{const c=cities.find(x=>x[0]===e.target.value);const v={lat:c[1],lng:c[2],label:c[0]};setCoords(v);localStorage.setItem('uns.city',JSON.stringify(v))}} style={{borderRadius:999,padding:'8px 14px'}}>{cities.map(c=><option key={c[0]}>{c[0]}</option>)}</select> <button onClick={()=>navigator.geolocation?.getCurrentPosition(p=>{const v={lat:p.coords.latitude,lng:p.coords.longitude,label:'موقعك'};setCoords(v);localStorage.setItem('uns.city',JSON.stringify(v))})} style={{borderRadius:999,padding:'8px 14px',cursor:'pointer'}}>📍 موقعي</button></div>
  <div style={{marginTop:8,opacity:.9}}>طريقة الحساب: الهيئة المصرية العامة للمساحة · القبلة: {Math.round((Math.atan2(Math.sin((39.8262-coords.lng)*Math.PI/180),Math.cos(coords.lat*Math.PI/180)*Math.tan(21.4225*Math.PI/180)-Math.sin(coords.lat*Math.PI/180)*Math.cos((39.8262-coords.lng)*Math.PI/180))*180/Math.PI+360)%360)}° من الشمال 🧭</div>
  <div style={{marginTop:12}}>رمضان باقي <b style={{color:'#e8c766'}}>{days} يوم</b> · الإفطار {fmt(times.maghrib)} · السحور/الفجر {fmt(times.fajr)}</div>
 </section>;
}
