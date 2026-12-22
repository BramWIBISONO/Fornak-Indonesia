import {sitePath} from '../../content/sitePath';
import { tr, useLocale } from '../language';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { innOpinions } from './innIndex';

type Body = {slug:string; language?:string; blocks:{type:'p'|'heading'|'li'|'quote';text:string}[]};
export function InnReader({slug,navigate}:{slug:string;navigate:(path:string)=>void}) {
  const locale=useLocale();
  // Terjemahan opini dibuat mesin dan bisa keliru, jadi naskah asli selalu tampil lebih dulu.
  const [original,setOriginal]=useState(true);
  const language=original?'id':locale;
  const article=innOpinions.find(a=>a.slug===slug);
  const [body,setBody]=useState<Body|null>(null);
  const [failed,setFailed]=useState(false);
  const [attempt,retry]=useState(0);
  const heading=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{
    if(!article)return;
    const controller=new AbortController();
    setBody(null);setFailed(false);
    fetch(sitePath('/assets/opini/')+(language==='id'?'':language+'/')+article.slug+'.json',{signal:controller.signal}).then(async response=>{
      if(!response.ok)throw Error('Unavailable');
      const data:Body=await response.json();
      if((data.language??'id')!==language||data.slug!==article.slug||!data.blocks?.length)throw Error('Invalid article');
      if(!controller.signal.aborted)setBody(data);
    }).catch(()=>{if(!controller.signal.aborted)setFailed(true)});
    return ()=>controller.abort();
  },[article,attempt,language]);
  if(!article)return null;
  const others=[...innOpinions].sort((a,b)=>Number(b.author===article.author)-Number(a.author===article.author)||b.date.localeCompare(a.date)).filter(a=>a.slug!==article.slug).slice(0,3);
  return <article className="inn-reader"><header><a href={sitePath("/jurnal#indeks-opini")} onClick={e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate('/jurnal');requestAnimationFrame(()=>document.getElementById('indeks-opini')?.scrollIntoView());}}><ArrowLeft size={16}/> {tr("Arsip opini")}</a>
    <p className="folio-label">{tr("Opini · INN Indonesia")}</p><h1 lang={language} ref={heading}>{original?article.title:tr(article.title)}</h1>{original&&locale!=='id'&&<p className="inn-translated-title">{tr(article.title)}</p>}<p>{article.author} · <time dateTime={article.date}>{new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'long'}).format(new Date(article.date+'T12:00:00'))}</time> · {article.minutes} {tr("menit baca")}</p>{locale!=='id'&&<div className="inn-language-note"><p>{tr(original?'Naskah ini ditulis dalam bahasa Indonesia.':'Terjemahan ini dibuat mesin dan bisa keliru. Rujuk naskah asli sebelum mengutip.')}</p><button type="button" className="original-toggle" onClick={()=>setOriginal(!original)}>{tr(original?'Baca terjemahan otomatis':'Naskah asli')}</button></div>}</header>
    {failed?<p role="alert">{tr("Naskah belum termuat.")} <button onClick={()=>retry(x=>x+1)}>{tr("Coba lagi")}</button></p>:!body||(body.language??'id')!==language?<p role="status">{tr("Memuat naskah…")}</p>:<div className="inn-prose" lang={language}>{body.blocks.map((block,i)=>block.type==='heading'?<h2 key={i}>{block.text}</h2>:block.type==='quote'?<blockquote key={i}>{block.text}</blockquote>:<p key={i}>{block.type==='li'?'• ':''}{block.text}</p>)}</div>}
    <footer><p>{tr("Diterbitkan pertama kali oleh INN Indonesia. Ditampilkan di FORNAK dengan izin terbit ulang.")}</p><a href={'https://innindonesia.com/'+article.slug} target="_blank" rel="noreferrer">{tr("Lihat sumber asli")} <ExternalLink size={14}/></a>
      <nav className="jr-next" aria-label={tr("Baca juga")}><p>{tr("Baca juga")}</p>{others.map(a=><a key={a.slug} href={sitePath('/jurnal/opini/'+a.slug)} onClick={e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate('/jurnal/opini/'+a.slug)}}>{tr(a.title)}<span>{a.author} · {a.minutes} {tr("menit baca")}</span></a>)}</nav></footer>
  </article>;
}
