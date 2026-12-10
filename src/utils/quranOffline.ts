import { QURAN_SURAHS_114, type QuranPageAyahItem } from '../data/quranSurahMeta';
import { QURAN_TRANSLATION_EDITIONS } from '../data/uiI18n';
import type { LanguageCode } from '../data/translations';

type SourceAyah={number:number;numberInSurah:number;text:string;page:number;juz:number};
type SourceSurah={number:number;name:string;ayahs:SourceAyah[]};
type Corpus={version:1;edition:string;downloadedAt:string;verses:QuranPageAyahItem[]};
const DB='nur-quran-offline-v1';
const STORE='corpora';
const BASE='https://api.alquran.cloud/v1/quran/';
const BASMALA='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const memory=new Map<string,Corpus>();
function openDB():Promise<IDBDatabase>{
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB,1);
    req.onupgradeneeded=()=>req.result.createObjectStore(STORE);
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
}
function editionFor(lang:LanguageCode){return (QURAN_TRANSLATION_EDITIONS[lang]||QURAN_TRANSLATION_EDITIONS.tr).id;}
export async function readOfflineQuran(lang:LanguageCode):Promise<Corpus|null>{
  const key=editionFor(lang);
  const cached=memory.get(key);
  if(cached)return cached;
  try{
    const db=await openDB();
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction(STORE,'readonly'),req=tx.objectStore(STORE).get(key);
      req.onsuccess=()=>{
        const v=req.result as Corpus|undefined;
        if(v?.version===1&&v.edition===key&&Array.isArray(v.verses)&&v.verses.length===6236){memory.set(key,v);resolve(v);}
        else resolve(null);
      };
      req.onerror=()=>reject(req.error);
      tx.oncomplete=()=>db.close();tx.onabort=()=>db.close();
    });
  }catch{return null;}
}
export async function deleteOfflineQuran(lang:LanguageCode):Promise<void>{
  const key=editionFor(lang),db=await openDB();
  return await new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(key);
    tx.oncomplete=()=>{db.close();memory.delete(key);resolve();};
    tx.onabort=tx.onerror=()=>{db.close();reject(tx.error);};
  });
}
async function fetchEdition(id:string,signal:AbortSignal):Promise<SourceSurah[]>{
  const response=await fetch(BASE+encodeURIComponent(id),{signal,cache:'no-store'});
  if(!response.ok)throw Error('Edition download failed');
  const body=await response.json();
  if(body.code!==200||body.data?.edition?.identifier!==id||!Array.isArray(body.data?.surahs))throw Error('Unexpected edition');
  return body.data.surahs;
}
export function validateAndMerge(ar:SourceSurah[],meal:SourceSurah[],trans:SourceSurah[]):QuranPageAyahItem[]{
  if([ar,meal,trans].some(x=>x.length!==114))throw Error('Expected 114 surahs');
  const verses:QuranPageAyahItem[]=[];
  let global=0;
  for(let s=0;s<114;s++){
    const a=ar[s],m=meal[s],t=trans[s],meta=QURAN_SURAHS_114.find(x=>x.number===s+1);
    if(!meta||[a,m,t].some(x=>x.number!==s+1||!Array.isArray(x.ayahs))||a.ayahs.length!==m.ayahs.length||a.ayahs.length!==t.ayahs.length)throw Error('Surah mismatch');
    if(a.ayahs.length!==meta.ayahCount)throw Error('Surah verse count mismatch');
    for(let i=0;i<a.ayahs.length;i++){
      global++;
      const x=a.ayahs[i],y=m.ayahs[i],z=t.ayahs[i];
      if([x,y,z].some(v=>v.number!==global||v.numberInSurah!==i+1||typeof v.text!=='string'||!v.text.trim()))throw Error('Ayah identity mismatch');
      if(!Number.isInteger(x.page)||x.page<1||x.page>604||!Number.isInteger(x.juz)||x.juz<1||x.juz>30)throw Error('Invalid page or juz');
      let arabic=x.text.replace(/^\uFEFF/,'').trim();
      if(s!==0&&s!==8&&i===0&&arabic.startsWith(BASMALA))arabic=arabic.slice(BASMALA.length).trim();
      if(!arabic)throw Error('Empty Arabic ayah');
      verses.push({surahNumber:s+1,surahNameTr:meta.turkishName,surahNameAr:meta.arabicName,numberInSurah:i+1,arabic,translationTr:y.text.trim(),transliteration:z.text.trim(),juz:x.juz,page:x.page});
    }
  }
  if(verses.length!==6236||new Set(verses.map(v=>v.page)).size!==604)throw Error('Corpus incomplete');
  return verses;
}
export async function downloadOfflineQuran(lang:LanguageCode,signal:AbortSignal,progress:(step:number)=>void){
  const key=editionFor(lang);
  const ar=await fetchEdition('quran-uthmani',signal);progress(1);
  const meal=await fetchEdition(key,signal);progress(2);
  const trans=await fetchEdition('tr.transliteration',signal);progress(3);
  const verses=validateAndMerge(ar,meal,trans);
  if(signal.aborted)throw new DOMException('Cancelled','AbortError');
  const value:Corpus={version:1,edition:key,downloadedAt:new Date().toISOString(),verses};
  const db=await openDB();
  await new Promise<void>((resolve,reject)=>{
    const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(value,key);
    tx.oncomplete=()=>{db.close();resolve();};
    tx.onabort=tx.onerror=()=>{db.close();reject(tx.error);};
  });
  memory.set(key,value);progress(4);return value;
}
export async function offlineQuranPage(page:number,lang:LanguageCode){
  return (await readOfflineQuran(lang))?.verses.filter(v=>v.page===page)||null;
}
export async function offlineQuranSurah(surah:number,lang:LanguageCode){
  return (await readOfflineQuran(lang))?.verses.filter(v=>v.surahNumber===surah)||null;
}
