import { useEffect, useMemo, useState } from 'react';
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
const items=['ورد الختمة اليومي (20 صفحة)','صلاة التراويح','قيام الليل','صدقة اليوم','أذكار الصباح والمساء','سؤال اليوم','إفطار صائم / مساعدة حد'];
const fmt=d=>d.toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'});
export default function RamadanPanel(){
 const[done,setDone]=useState(()=>JSON.parse(localStorage.getItem('uns.ramadan')||'{}'));
 const[showImsakiya,setShowImsakiya]=useState(false);
 const[familyOpen,setFamilyOpen]=useState(false);const[pages,setPages]=useState(20);const[family,setFamily]=useState(()=>JSON.parse(localStorage.getItem('uns.family')||'[]'));const[name,setName]=useState('');
 const[quiz,setQuiz]=useState(null);const[qi,setQi]=useState(0);const[score,setScore]=useState(0);const[picked,setPicked]=useState(null);
 useEffect(()=>{fetch('quiz.json').then(r=>r.json()).then(setQuiz).catch(()=>{})},[]);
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
   <div style={{background:'#ffffff12',borderRadius:14,padding:14}}><b>خطة الختمة</b><p>هتقرأ كام صفحة في اليوم؟</p><input type="number" min="1" max="604" value={pages} onChange={e=>setPages(Number(e.target.value)||0)} style={{width:90,padding:8,borderRadius:10,textAlign:'center'}}/><p>{pages>0?`في 30 يوم هتقرأ ${pages*30} صفحة = ${(pages*30/604).toFixed(1)} ختمة. ${pages>=61?'ده أكتر من 3 ختمات 🏆':pages>=41?'قربت من ختمتين وكمل للثالثة 💪':pages>=21?'ختمة وكمل في الثانية 🌙':'كمل وهتوصل لختمة كاملة'}`:''}</p></div>
   <div style={{background:'#ffffff12',borderRadius:14,padding:14}}><b>أسئلة دينية</b><p>اختبر معلوماتك سؤال ورا سؤال.</p><button onClick={()=>{setQi(0);setScore(0);setPicked(null);document.querySelector('#quiz-box')?.scrollIntoView({behavior:'smooth'})}} style={{background:'#c9a227',border:0,borderRadius:999,padding:'8px 18px',fontWeight:800,cursor:'pointer'}}>ابدأ الأسئلة</button></div>
   <div style={{background:'#ffffff12',borderRadius:14,padding:14}}><b>تحدي العائلة</b><p>فريق ونقاط وترتيب.</p><button onClick={()=>setFamilyOpen(true)} style={{background:'#c9a227',border:0,borderRadius:999,padding:'8px 18px',fontWeight:800,cursor:'pointer'}}>افتح تحدي العائلة</button>{familyOpen&&<div onClick={()=>setFamilyOpen(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.7)',zIndex:9999,display:'grid',placeItems:'center',padding:16}}><div onClick={e=>e.stopPropagation()} style={{background:'#0b3d2e',border:'1px solid #c9a227',borderRadius:20,padding:22,maxWidth:480,width:'100%',maxHeight:'85vh',overflow:'auto'}}><div style={{display:'flex',justifyContent:'space-between'}}><b>تحدي العائلة</b><button onClick={()=>setFamilyOpen(false)} style={{cursor:'pointer'}}>✕</button></div><p>ضيف أسماء العائلة وكل واحد ياخد نقاط على مهامه، والترتيب يظهر هنا. المزامنة بين الأجهزة هتكون على قاعدة البيانات.</p><input value={name} onChange={e=>setName(e.target.value)} placeholder="اسم المشارك" style={{padding:8,borderRadius:10,width:'65%'}}/> <button onClick={()=>{if(!name.trim())return;const n=[...family,{name:name.trim(),score:0}];setFamily(n);localStorage.setItem('uns.family',JSON.stringify(n));setName('')}} style={{background:'#c9a227',border:0,borderRadius:999,padding:'8px 14px',fontWeight:800,cursor:'pointer'}}>ضيف</button>{[...family].sort((a,b)=>b.score-a.score).map((m,i)=><div key={i} style={{display:'flex',justifyContent:'space-between',padding:'6px 0'}}><span>{i+1}. {m.name}</span><span>{m.score} نقطة <button onClick={()=>{const n=family.map(x=>x.name===m.name?{...x,score:x.score+10}:x);setFamily(n);localStorage.setItem('uns.family',JSON.stringify(n))}} style={{cursor:'pointer'}}>+10</button></span></div>)}</div></div>}</div>
   <div style={{background:'#ffffff12',borderRadius:14,padding:14}}><b>العشر الأواخر</b><p>وضع خاص لليالي الوتر وليلة القدر.</p></div>
  </div>
  {quiz&&quiz[qi]&&<div id="quiz-box" style={{background:'#ffffff12',borderRadius:16,padding:18,marginTop:16}}>
   <b>سؤال {qi+1} من {quiz.length} · نقاطك {score}</b>
   <p style={{fontSize:20}}>{quiz[qi].q}</p>
   {quiz[qi].choices.map((c,i)=><button key={c} disabled={picked!==null} onClick={()=>{setPicked(i);if(i===quiz[qi].answer)setScore(score+1)}} style={{display:'block',width:'100%',margin:'8px 0',padding:12,borderRadius:12,border:'1px solid #c9a227',background:picked===null?'transparent':i===quiz[qi].answer?'#1d7a4f':i===picked?'#8b2e2e':'transparent',color:'#f5ecd7',cursor:'pointer'}}>{c}</button>)}
   {picked!==null&&<button onClick={()=>{setPicked(null);setQi(qi+1)}} style={{background:'#c9a227',border:0,borderRadius:999,padding:'8px 20px',fontWeight:800,cursor:'pointer'}}>{qi+1<quiz.length?'السؤال التالي':'إنهاء'}</button>}
  </div>}
  {quiz&&qi>=quiz.length&&<p style={{textAlign:'center',fontSize:20}}>خلصت 🎉 نتيجتك {score} من {quiz.length}</p>}
  <button onClick={()=>setShowImsakiya(!showImsakiya)} style={{marginTop:16,background:'#c9a227',border:0,borderRadius:999,padding:'10px 22px',fontWeight:800,cursor:'pointer'}}>{showImsakiya?'إخفاء الإمساكية':'عرض إمساكية رمضان 2027'}</button>
  {showImsakiya&&<div style={{marginTop:14,maxHeight:420,overflow:'auto'}}><table style={{width:'100%',borderCollapse:'collapse',textAlign:'center'}}><thead><tr><th>اليوم</th><th>التاريخ</th><th>الفجر/السحور</th><th>المغرب/الإفطار</th></tr></thead><tbody>{imsakiya.map(r=><tr key={r.day} style={{borderTop:'1px solid #ffffff18'}}><td>{r.day} رمضان</td><td>{r.date}</td><td>{r.fajr}</td><td>{r.maghrib}</td></tr>)}</tbody></table><p style={{opacity:.8,fontSize:13}}>مواقيت القاهرة بالحساب المصري، وتتأكد مع رؤية الهلال.</p></div>}
 </section>;
}
