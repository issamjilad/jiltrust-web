export async function POST(req:Request){
 const raw=await req.text(); if(raw.length>12000)return new Response(null,{status:413});
 let d:Record<string,string>; try{d=JSON.parse(raw)}catch{return new Response(null,{status:400})}
 if(d?.website)return Response.json({ok:true});
 const s=(k:string)=>typeof d?.[k]==='string'?d[k].trim():'';
 if(!s('name')||!s('subject')||!s('message')||!s('consent')||!/^\S+@\S+\.\S+$/.test(s('email')))return new Response(null,{status:400});
 const secret=process.env.TURNSTILE_SECRET_KEY; if(!secret)return new Response(null,{status:503});
 const token=s('cf-turnstile-response'); if(!token||token.length>2048)return new Response(null,{status:403});
 const v=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret,response:token,remoteip:req.headers.get('cf-connecting-ip')||''})})
  .then(r=>r.json() as Promise<{success?:boolean}>).catch(()=>null);
 if(!v?.success)return new Response(null,{status:403});
 const {RESEND_API_KEY:key,CONTACT_TO:to,CONTACT_FROM:from}=process.env; if(!key||!to||!from)return new Response(null,{status:503});
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'content-type':'application/json'},
  body:JSON.stringify({from,to,reply_to:s('email'),subject:`[Web] ${s('subject').replace(/[\r\n]/g,' ')}`,text:['name','company','email','phone','message'].map(k=>`${k}: ${s(k)}`).join('\n')})});
 return new Response(null,{status:r.ok?200:502})}
