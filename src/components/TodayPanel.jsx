import { useEffect, useState } from 'react';
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
const NAMES={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
const fmt=d=>d.toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'});
export default function TodayPanel(){
 const[now,setNow]=useState(new Date());
 const[coords,setCoords]=useState({lat:30.0444,lng:31.2357,label:'القاهرة'});
 useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{navigator.geolocation?.getCurrentPosition(p=>setCoords({lat:p.coords.latitude,lng:p.coords.longitude,label:'موقعك'}),()=>{})},[]);
 const c=new Coordinates(coords.lat,coords.lng);
 const times=new PrayerTimes(c,now,CalculationMethod.Egyptian());
 const next=times.nextPrayer(now);
 const nextTime=next==='none'?new PrayerTimes(c,new Date(now.getTime()+864e5),CalculationMethod.Egyptian()).fajr:times.timeForPrayer(next);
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
  <div style={{marginTop:12}}>رمضان باقي <b style={{color:'#e8c766'}}>{days} يوم</b> · الإفطار {fmt(times.maghrib)} · السحور/الفجر {fmt(times.fajr)}</div>
 </section>;
}
