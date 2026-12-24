'use client';
import {useEffect,useRef,useState} from 'react';
declare global{interface Window{turnstile?:{render:(e:HTMLElement,o:object)=>string;reset:(id:string)=>void;remove:(id:string)=>void}}}
const n=['name','company','email','phone','subject','message'];
export default function Form({l,lang,siteKey}:{l:string[],lang:string,siteKey:string}){const [s,set]=useState('');
 const box=useRef<HTMLDivElement>(null),id=useRef('');
 useEffect(()=>{if(!siteKey)return;
  const draw=()=>{if(window.turnstile&&box.current&&!id.current)id.current=window.turnstile.render(box.current,{sitekey:siteKey,language:lang})};
  let el=document.getElementById('ts') as HTMLScriptElement|null;
  if(!el){el=document.createElement('script');el.id='ts';el.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';document.head.appendChild(el)}
  el.addEventListener('load',draw);draw();
  return()=>{el.removeEventListener('load',draw);if(id.current)window.turnstile?.remove(id.current);id.current=''}},[siteKey,lang]);
 return <form onSubmit={async e=>{e.preventDefault();const f=e.currentTarget;set('…');
  try{const r=await fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
  if(r.ok){f.reset();set(l[8])}else set(l[9])}catch{set(l[9])}
  if(id.current)window.turnstile?.reset(id.current)}}>
 {n.map((k,i)=><label key={k}>{l[i]}{k==='message'?<textarea name={k} rows={6} required maxLength={4000}/>:<input name={k} type={k==='email'?'email':k==='phone'?'tel':'text'} required={k!=='phone'&&k!=='company'} maxLength={200}/>}</label>)}
 <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
 <label className="check"><input type="checkbox" name="consent" required/>{l[6]}</label>
 <div ref={box}/>
 <button className="btn" disabled={s==='…'}>{l[7]}</button><p role="status">{s}</p></form>}
