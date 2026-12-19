import React,{useEffect,useRef,useState} from 'react';
import {Capacitor,registerPlugin} from '@capacitor/core';
type Reading={available:boolean;heading?:number;accuracy?:number;tilt?:number};
const NativeCompass=registerPlugin<{start(o:{lat:number;lon:number}):Promise<void>;stop():Promise<void>;reading():Promise<Reading>}>('NurCompass');
const norm=(n:number)=>((n%360)+360)%360;
export const qiblaDelta=(bearing:number,heading:number)=>norm(bearing-heading+180)-180;
export function LiveQibla({city,lat,lon,bearing,distance,lang,onLocation}:{city:string;lat:number;lon:number;bearing:number;distance:number;lang:string;onLocation:()=>void}){
 const tr=lang==='tr',tx=(a:string,b:string)=>tr?a:b;
 const [heading,setHeading]=useState<number|null>(null),[active,setActive]=useState(false),[message,setMessage]=useState(''),[magnetic,setMagnetic]=useState(false),[lowAccuracy,setLowAccuracy]=useState(false),[tilted,setTilted]=useState(false);
 const cleanup=useRef<()=>void>(()=>{}),generation=useRef(0),last=useRef(0);
 const reset=()=>{generation.current++;cleanup.current();cleanup.current=()=>{};};
 useEffect(()=>()=>reset(),[lat,lon]);
 const start=async()=>{
  reset();const g=generation.current;setActive(true);setHeading(null);setMessage('');setMagnetic(false);setLowAccuracy(false);setTilted(false);last.current=0;
  const current=()=>generation.current===g;
  const timer=window.setInterval(()=>{if(current()&&Date.now()-last.current>3000){setHeading(null);setMessage(tx('Sensör verisi yok. Kuzey referanslı sabit yön gösteriliyor.','No compass reading. Showing north-referenced bearing.'));}},1000);
  cleanup.current=()=>window.clearInterval(timer);
  try{
   if(Capacitor.getPlatform()==='android'&&Capacitor.isPluginAvailable('NurCompass')){
    await NativeCompass.start({lat,lon});if(!current()){void NativeCompass.stop();return;}
    let pending=false;
    const poll=window.setInterval(async()=>{if(pending||!current())return;pending=true;try{const r=await NativeCompass.reading();if(current()&&r.available&&Number.isFinite(r.heading)){last.current=Date.now();setHeading(norm(r.heading!));setLowAccuracy((r.accuracy??0)<2);setTilted((r.tilt??0)>35);setMessage('');}}catch{}finally{pending=false;}},150);
    cleanup.current=()=>{window.clearInterval(timer);window.clearInterval(poll);void NativeCompass.stop().catch(()=>{});};return;
   }
   const ctor=window.DeviceOrientationEvent as typeof DeviceOrientationEvent & {requestPermission?:()=>Promise<string>};
   if(!ctor)throw Error('unsupported');
   if(ctor.requestPermission&&await ctor.requestPermission()!=='granted')throw Error('denied');
   if(!current())return;
   const handler=(ev:Event)=>{
    if(!current())return;
    const e=ev as DeviceOrientationEvent&{webkitCompassHeading?:number;webkitCompassAccuracy?:number};
    let h:number|null=null,m=false;
    if(typeof e.webkitCompassHeading==='number'&&e.webkitCompassHeading>=0&&(e.webkitCompassAccuracy??0)>=0){h=e.webkitCompassHeading;m=true;}
    else if(e.absolute&&typeof e.alpha==='number') {h=360-e.alpha;m=true;}
    if(h===null||!Number.isFinite(h))return;
    // Browser compass reference is not guaranteed true north; never claim exact alignment.
    const screenAngle=screen.orientation?.angle??0;
    last.current=Date.now();setHeading(norm(h+screenAngle));setMagnetic(m);setLowAccuracy((e.webkitCompassAccuracy??0)>15);setTilted(Math.max(Math.abs(e.beta??0),Math.abs(e.gamma??0))>35);setMessage('');
   };
   window.addEventListener('deviceorientationabsolute',handler);window.addEventListener('deviceorientation',handler);
   cleanup.current=()=>{window.clearInterval(timer);window.removeEventListener('deviceorientationabsolute',handler);window.removeEventListener('deviceorientation',handler);};
  }catch{if(current()){reset();setActive(false);setMessage(tx('Pusula sensörü veya izni bulunamadı. Sabit yönü kullanın.','Compass unavailable or permission denied. Use the fixed bearing.'));}}
 };
 useEffect(()=>{setHeading(null);setActive(false);setMessage('');},[lat,lon]);
 const delta=qiblaDelta(bearing,heading??0),trusted=heading!==null&&!magnetic&&!lowAccuracy&&!tilted,aligned=trusted&&Math.abs(delta)<=4;
 const qiblaLogoSrc=`${import.meta.env.BASE_URL}icon-192.png`;
 return <section className="t-card rounded-3xl p-4 sm:p-6 border text-center space-y-4 nur-live-qibla">
  <h3 className="text-xl font-black" style={{color:'var(--nur-clock-ink)'}}>{tx('Kıble Pusulası','Qibla compass')} · {city}</h3>
  <div className="rounded-2xl p-3" style={{background:'var(--hero-bg)',color:'var(--nur-menu-gold)'}}>
   <svg viewBox="0 0 280 280" className="w-full max-w-[290px] mx-auto" aria-label={tx('Kıble yönü','Qibla direction')}>
    <defs>
     <clipPath id="nur-qibla-logo-clip"><circle cx="140" cy="27" r="14"/></clipPath>
    </defs>
    <circle cx="140" cy="140" r="113" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="140" cy="140" r="92" stroke="currentColor" opacity=".25" fill="none"/>
    <g transform={'rotate('+(-(heading??0))+' 140 140)'}>{Array.from({length:36},(_,i)=><path key={i} d={'M140 27V'+(i%3===0?41:34)} transform={'rotate('+i*10+' 140 140)'} stroke="currentColor" strokeWidth={i%3===0?2:1}/>)}</g>
    {(tr?['K','D','G','B']:['N','E','S','W']).map((s,i)=>{const r=(i*90-(heading??0))*Math.PI/180;return <text key={s} x={140+78*Math.sin(r)} y={145-78*Math.cos(r)} fill="currentColor" fontSize="14" fontWeight="800" textAnchor="middle">{s}</text>})}
    <path d="M132 7 140 17 148 7" stroke="currentColor" fill="none" strokeWidth="2.5" opacity=".7"/>
    <g data-qibla-needle transform={'rotate('+delta+' 140 140)'}>
     <path d="M140 49 156 148 140 137 124 148Z" fill={aligned?'#22C55E':'currentColor'}/>
     <path d="M140 228 156 148 140 161 124 148Z" fill="#818A91"/>
     <circle cx="140" cy="27" r="18" fill={aligned?'rgba(34,197,94,0.28)':'rgba(228,196,119,0.22)'}/>
     <circle cx="140" cy="27" r="15.5" fill="#0B1F17" stroke={aligned?'#22C55E':'currentColor'} strokeWidth="2.2"/>
     <image href={qiblaLogoSrc} x="126" y="13" width="28" height="28" clipPath="url(#nur-qibla-logo-clip)" preserveAspectRatio="xMidYMid slice" transform={'rotate('+(-delta)+' 140 27)'}/>
    </g>
    <circle cx="140" cy="140" r="6" fill={aligned?'#22C55E':'currentColor'}/>
   </svg>
   <div className="font-black text-lg" role="status">{heading===null?tx('Sabit yön · gerçek kuzeye göre','Fixed bearing · true north'):trusted&&Math.abs(delta)<=4?tx('Kıbleye dönüldü','Facing Qibla'):tx('Yaklaşık yön: ','Approximate direction: ')+Math.round(Math.abs(delta))+'° '+(delta>=0?tx('sağa','right'):tx('sola','left'))}</div>
   <div className="font-black text-3xl">{bearing.toFixed(1)}°</div><p className="text-xs">{tx('Kâbe mesafesi','Distance to Kaaba')}: {Math.round(distance).toLocaleString()} km</p>
  </div>
  <button type="button" data-compass-start onClick={active?()=>{reset();setActive(false);setHeading(null);setMessage('');}:start} className="t-accent-btn rounded-xl px-4 py-3 font-bold w-full">{active?tx('Pusulayı durdur','Stop compass'):tx('Canlı pusulayı başlat','Start live compass')}</button>
  {message&&<p className="text-sm" role="status">{message}</p>}
  {magnetic&&<p className="text-xs">{tx('Tarayıcı pusulası yaklaşık yön verir; manyetik kuzey farkı doğrulanmadı.','Browser compass is approximate; magnetic north correction is unverified.')}</p>}
  {(lowAccuracy||tilted)&&heading!==null&&<p className="text-sm font-bold">{tx('Telefonu düz tutun, metal eşyalardan uzaklaşın ve sekiz çizerek kalibre edin.','Hold the phone flat, away from metal, and calibrate with a figure-eight motion.')}</p>}
  <p className="text-xs">{tx('Doğru konumu seçin. Telefonu düz tutun. Sensör yoksa sabit açı gösterilir.','Choose your actual location. Hold the phone flat. Without a sensor, a fixed bearing is shown.')}</p>
  <button type="button" onClick={onLocation} className="t-card rounded-xl border px-3 py-2 font-bold text-sm">{tx('GPS ile konumumu güncelle','Update GPS location')}</button>
 </section>
}
