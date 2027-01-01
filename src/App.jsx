import { useEffect, useState } from 'react'
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan'
import './App.css'
const NAMES={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'}
const fmt=d=>d.toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'})
function useHash(){const[h,setH]=useState(location.hash||'#/today');useEffect(()=>{const f=()=>setH(location.hash||'#/today');addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);return h}
export default function App(){
 const route=useHash();const[now,setNow]=useState(new Date());const[coords,setCoords]=useState({lat:30.0444,lng:31.2357,label:'القاهرة'})
 const streak=+localStorage.getItem('anas-streak')||0;const[wird,setWird]=useState(()=>+localStorage.getItem('anas-wird')||0)
 useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t)},[])
 useEffect(()=>{navigator.geolocation?.getCurrentPosition(p=>setCoords({lat:p.coords.latitude,lng:p.coords.longitude,label:'موقعك'}),()=>{})},[])
 const c=new Coordinates(coords.lat,coords.lng);const times=new PrayerTimes(c,now,CalculationMethod.Egyptian());const next=times.nextPrayer(now)
 const nextTime=next==='none'?new PrayerTimes(c,new Date(now.getTime()+864e5),CalculationMethod.Egyptian()).fajr:times.timeForPrayer(next)
 const diff=Math.max(0,nextTime-now);const cd=`${Math.floor(diff/36e5)}:${String(Math.floor(diff/6e4)%60).padStart(2,'0')}:${String(Math.floor(diff/1e3)%60).padStart(2,'0')}`
 const days=Math.ceil((new Date('2027-02-08T00:00:00+02:00')-now)/864e5)
 const done=()=>{const v=wird+1;setWird(v);localStorage.setItem('anas-wird',v)}
 const[page,setPage]=useState(()=>+localStorage.getItem('anas-page')||1);const[ayahs,setAyahs]=useState([])
 useEffect(()=>{if(route.startsWith('#/quran')&&!ayahs.length){fetch('/quran-text.json').catch(()=>fetch('https://zad-appp.vercel.app/quran-text.json')).then(r=>r.json()).then(d=>setAyahs(d.ayahs));fetch('/surahs.json').then(r=>r.json()).then(setSurahs)}},[route])
 const goPage=n=>{const v=Math.min(604,Math.max(1,n));setPage(v);localStorage.setItem('anas-page',v)}
 const[count,setCount]=useState(0);const[surahs,setSurahs]=useState([]);const[showIndex,setShowIndex]=useState(false);const[q,setQ]=useState('')
 return <div dir="rtl" className="app"><header><h1>أُنْس</h1><span>{coords.label}</span></header>
 {route.startsWith('#/quran')?<main><h2>المصحف · صفحة {page}</h2><button onClick={()=>setShowIndex(!showIndex)}>الفهرس</button>{showIndex&&<div className="index"><input placeholder="ابحث عن سورة" value={q} onChange={e=>setQ(e.target.value)}/>{surahs.map((n,i)=>({n,i})).filter(x=>x.n.includes(q)).map(x=><p key={x.i}><button onClick={()=>{const a=ayahs.find(v=>v[0]===x.i+1);if(a)goPage(a[2]);setShowIndex(false)}}>{x.i+1}. {x.n}</button></p>)}</div>}<div className="pager"><button onClick={()=>goPage(page-1)}>السابقة</button><button onClick={()=>goPage(page+1)}>التالية</button></div>{ayahs.length?ayahs.filter(a=>a[2]===page).map(a=><p className="ayah" key={a[0]+'-'+a[1]}>{a[3]} <small>﴿{a[1]}﴾</small></p>):<p>جاري تحميل المصحف المحلي…</p>}</main>
 :route.startsWith('#/adhkar')?<main><h2>الأذكار</h2><section className="card"><p className="ayah">سُبْحَانَ اللهِ وَبِحَمْدِهِ</p><strong>{count}</strong><br/><button onClick={()=>setCount(count+1)}>عدّ</button> <button onClick={()=>setCount(0)}>تصفير</button></section></main>
 :route.startsWith('#/challenges')?<main><h2>التحديات</h2><p>مسابقة رمضان اليومية قادمة، سؤال واحد وتصحيح على السيرفر.</p></main>
 :<main><section className="hero"><p>الصلاة القادمة</p><h2>{NAMES[next]||'الفجر'}</h2><p className="time">{fmt(nextTime)}</p><p className="count">{cd}</p></section>
 <section className="card"><strong>{streak}</strong> يوم ورا بعض</section>
 <section className="card"><h3>ورد اليوم</h3><p>أنجزت {wird} مرة</p><button onClick={done}>أكملت الورد</button></section>
 <section className="card"><h3>رمضان</h3><p>باقي {days} يوم على 8 فبراير</p><p>الإفطار {fmt(times.maghrib)} · الفجر {fmt(times.fajr)}</p></section>
 <section className="times">{Object.keys(NAMES).map(k=><div key={k}><span>{NAMES[k]}</span><b>{fmt(times[k])}</b></div>)}</section></main>}
 <nav><a href="#/today">اليوم</a><a href="#/quran">المصحف</a><a href="#/adhkar">الأذكار</a><a href="#/challenges">التحديات</a></nav></div>
}
