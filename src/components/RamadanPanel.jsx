import { useMemo, useState } from 'react';
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
const items=['ورد الختمة اليومي (20 صفحة)','صلاة التراويح','قيام الليل','صدقة اليوم','أذكار الصباح والمساء','سؤال اليوم','إفطار صائم / مساعدة حد'];
const fmt=d=>d.toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'});
export default function RamadanPanel(){
 const[done,setDone]=useState(()=>JSON.parse(localStorage.getItem('uns.ramadan')||'{}'));
 const[showImsakiya,setShowImsakiya]=useState(false);
 const toggle=i=>{const n={...done,[i]:!done[i]};setDone(n);localStorage.setItem('uns.ramadan',JSON.stringify(n))};
 const pct=Math.round(items.filter((_,i)=>done[i]).length/items.length*100);
 const days=Math.ceil((new Date('2027-02-08T00:00:00+02:00')-Date.now())/864e5);
 const imsakiya=useMemo(()=>{const c=new Coordinates(30.0444,31.2357);return Array.from({length:30},(_,i)=>{const d=new Date(2027,1,8+i);const t=new PrayerTimes(c,d,CalculationMethod.Egyptian());return{day:i+1,date:d.toLocaleDateString('ar-EG',{day:'numeric',month:'long'}),fajr:fmt(t.fajr),maghrib:fmt(t.maghrib)}})},[]);
 return <section dir="rtl" style={{background:'linear-gradient(135deg,#0b3d2e,#071a31)',color:'#f5ecd7',border:'1px solid #c9a227',borderRadius:20,padding:22,margin:'14px 0'}}>
  <h2 style={{textAlign:'center'}}>🌙 رمضان يجمعنا</h2>
  <p style={{textAlign:'center'}}>باقي {days} يوم على رمضان · إنجاز اليوم {pct}%</p>
  <div style={{height:10,background:'#ffffff22',borderRadius:99}}><div style={{height:'100%',width:pct+'%',background:'#e8c766',borderRadius:99}}/></div>
  {items.map((x,i)=><label key={x} style={{display:'flex',gap:10,padding:'12px 4px',borderBottom:'1px solid #ffffff18',cursor:'pointer'}}><input type="checkbox" checked={!!done[i]} onChange={()=>toggle(i)}/>{x}</label>)}
  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:10,marginTop:16}}>
   <div style={{background:'#ffffff12',borderRadius:14,padding:14}}><b>خطة الختمة</b><p>20 صفحة يوميًا = ختمة في 30 يوم. 40 صفحة = ختمتين.</p></div>
   <div style={{background:'#ffffff12',borderRadius:14,padding:14}}><b>سؤال اليوم</b><p>سؤال واحد بعد الإفطار، وشهادة إتمام آخر الشهر.</p></div>
   <div style={{background:'#ffffff12',borderRadius:14,padding:14}}><b>تحدي العائلة</b><p>فريق صغير ونقاط على الورد والتراويح والصدقة.</p></div>
   <div style={{background:'#ffffff12',borderRadius:14,padding:14}}><b>العشر الأواخر</b><p>وضع خاص لليالي الوتر وليلة القدر.</p></div>
  </div>
  <button onClick={()=>setShowImsakiya(!showImsakiya)} style={{marginTop:16,background:'#c9a227',border:0,borderRadius:999,padding:'10px 22px',fontWeight:800,cursor:'pointer'}}>{showImsakiya?'إخفاء الإمساكية':'عرض إمساكية رمضان 2027'}</button>
  {showImsakiya&&<div style={{marginTop:14,maxHeight:420,overflow:'auto'}}><table style={{width:'100%',borderCollapse:'collapse',textAlign:'center'}}><thead><tr><th>اليوم</th><th>التاريخ</th><th>الفجر/السحور</th><th>المغرب/الإفطار</th></tr></thead><tbody>{imsakiya.map(r=><tr key={r.day} style={{borderTop:'1px solid #ffffff18'}}><td>{r.day} رمضان</td><td>{r.date}</td><td>{r.fajr}</td><td>{r.maghrib}</td></tr>)}</tbody></table><p style={{opacity:.8,fontSize:13}}>مواقيت القاهرة بالحساب المصري، وتتأكد مع رؤية الهلال.</p></div>}
 </section>;
}
