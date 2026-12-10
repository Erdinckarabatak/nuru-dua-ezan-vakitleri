import React,{useEffect,useRef,useState} from 'react';
import { Download,CheckCircle2,WifiOff } from 'lucide-react';
import type {LanguageCode} from '../data/translations';
import { QURAN_TRANSLATION_EDITIONS } from '../data/uiI18n';
import { readOfflineQuran,downloadOfflineQuran,deleteOfflineQuran } from '../utils/quranOffline';

export function OfflineQuranControls({lang}:{lang:LanguageCode}){
  const tr=lang==='tr';
  const edition=QURAN_TRANSLATION_EDITIONS[lang]||QURAN_TRANSLATION_EDITIONS.tr;
  const [ready,setReady]=useState(false);
  const [online,setOnline]=useState(navigator.onLine);
  const [busy,setBusy]=useState(false);
  const [step,setStep]=useState(0);
  const [note,setNote]=useState('');
  const ctrl=useRef<AbortController|null>(null);
  useEffect(()=>{
    let alive=true;
    setReady(false);setBusy(false);setNote('');setStep(0);
    void readOfflineQuran(lang).then(v=>{if(alive)setReady(!!v);});
    const net=()=>setOnline(navigator.onLine);
    window.addEventListener('online',net);window.addEventListener('offline',net);
    return()=>{alive=false;ctrl.current?.abort();window.removeEventListener('online',net);window.removeEventListener('offline',net);};
  },[lang]);
  async function download(){
    const c=new AbortController();ctrl.current=c;setBusy(true);setNote('');setStep(0);
    const timeout=window.setTimeout(()=>c.abort(),120000);
    try{
      await downloadOfflineQuran(lang,c.signal,n=>{if(!c.signal.aborted)setStep(n);});
      if(!c.signal.aborted){setReady(true);setNote(tr?'604 sayfa ve 114 sure cihaza kaydedildi.':'604 pages and 114 surahs saved on this device.');}
    }catch{
      if(ctrl.current===c)setNote(c.signal.aborted?(tr?'İndirme durduruldu.':'Download stopped.'):(tr?'İndirme tamamlanamadı. İnterneti ve seçili meal kaynağını kontrol edin.':'Download incomplete. Check the internet and selected translation source.'));
    }finally{window.clearTimeout(timeout);if(ctrl.current===c){ctrl.current=null;setBusy(false);}}
  }
  async function remove(){
    if(!window.confirm(tr?'İndirilen Kur’an metni silinsin mi? Yer işaretleri korunur.':'Remove downloaded Quran text? Bookmarks will remain.'))return;
    try{await deleteOfflineQuran(lang);setReady(false);setNote('');}catch{setNote(tr?'Silinemedi.':'Could not remove download.');}
  }
  return <div className="t-card border rounded-2xl p-4 space-y-2">
    <div className="flex items-center gap-2 font-bold text-sm">{ready?<CheckCircle2 className="w-5 h-5 text-emerald-600"/>:<WifiOff className="w-5 h-5"/>}{tr?'İnternetsiz Kur’an':'Offline Quran'}</div>
    <p className="text-xs opacity-80">{tr?'604 sayfa, Arapça metin, seçili meal ve Türkçe okunuş. Sesli tilavet ayrıca internet gerektirir.':'604 pages, Arabic text, selected translation and Turkish transliteration. Streaming recitations need internet.'}</p>
    <p className="text-[11px] opacity-75">{edition.label} · AlQuran Cloud</p>
    {busy?<><div role="progressbar" aria-valuemin={0} aria-valuemax={4} aria-valuenow={step} className="h-2 bg-current/10 rounded-full overflow-hidden"><div className="h-full bg-emerald-600" style={{width:(step*25)+'%'}}/></div><div className="flex items-center justify-between text-xs"><span>{tr?'İndiriliyor ve doğrulanıyor':'Downloading and validating'} · {step}/4</span><button type="button" onClick={()=>ctrl.current?.abort()} className="border rounded-lg px-3 py-2">{tr?'İptal':'Cancel'}</button></div></>:
      ready?<div className="flex flex-wrap items-center justify-between gap-2 text-xs"><span className="font-bold text-emerald-600">{tr?'✓ İnternetsiz okumaya hazır':'✓ Ready for offline reading'}</span><button type="button" onClick={remove} className="border rounded-lg px-3 py-2">{tr?'İndirilen metni kaldır':'Remove download'}</button></div>:
      <button type="button" disabled={!online} onClick={download} className="inline-flex items-center gap-2 bg-emerald-700 text-white rounded-xl px-4 py-3 text-xs font-bold disabled:opacity-50"><Download className="w-4 h-4"/>{tr?'Kur’an’ın tamamını indir':'Download complete Quran'}</button>}
    {!online&&!ready&&<p className="text-xs opacity-75">{tr?'İndirme için internet bağlantısı gerekir.':'Connect to the internet to download.'}</p>}
    {note&&<p role="status" className="text-xs font-semibold">{note}</p>}
  </div>;
}
