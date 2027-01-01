import { useState } from 'react';
const items=['ورد الختمة اليومي','صلاة التراويح','قيام الليل','صدقة اليوم','أذكار الصباح والمساء','سؤال اليوم'];
export default function RamadanPanel(){
 const[done,setDone]=useState(()=>JSON.parse(localStorage.getItem('uns.ramadan')||'{}'));
 const toggle=i=>{const n={...done,[i]:!done[i]};setDone(n);localStorage.setItem('uns.ramadan',JSON.stringify(n))};
 const pct=Math.round(items.filter((_,i)=>done[i]).length/items.length*100);
 const days=Math.ceil((new Date('2027-02-08T00:00:00+02:00')-Date.now())/864e5);
 return <section dir="rtl" style={{background:'linear-gradient(135deg,#0b3d2e,#071a31)',color:'#f5ecd7',border:'1px solid #c9a227',borderRadius:20,padding:22,margin:'14px 0'}}>
  <h2 style={{textAlign:'center'}}>🌙 رمضان يجمعنا</h2>
  <p style={{textAlign:'center'}}>باقي {days} يوم على رمضان · إنجاز اليوم {pct}%</p>
  <div style={{height:10,background:'#ffffff22',borderRadius:99}}><div style={{height:'100%',width:pct+'%',background:'#e8c766',borderRadius:99}}/></div>
  {items.map((x,i)=><label key={x} style={{display:'flex',gap:10,padding:'12px 4px',borderBottom:'1px solid #ffffff18',cursor:'pointer'}}><input type="checkbox" checked={!!done[i]} onChange={()=>toggle(i)}/>{x}</label>)}
  <p style={{opacity:.85}}>هنا هتتجمع الإمساكية وورد الختمة والمسابقة اليومية وتحدي العائلة قبل رمضان.</p>
 </section>;
}
