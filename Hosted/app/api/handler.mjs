import {operate} from "./store.mjs";

const response=(value,status=200)=>Response.json(value,{status,headers:{
  'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'
}});
export async function handle(req,db,identity,bootstrapEmail){
  if (req.headers.get('x-office')!=='review'||req.headers.get('sec-fetch-site')==='cross-site')
    return response({error:'Use this site to submit the form.'},403);
  if (Number(req.headers.get('content-length'))>750000) return response({error:'Submission too large.'},413);
  let data;
  try {
    const raw=await req.text();
    if(raw.length>750000)return response({error:'Submission too large.'},413);
    data=JSON.parse(raw);if(raw.length>125000&&!(identity?.userId&&data?.action==='write'&&data.upload))return response({error:'Submission too large.'},413);
    if(!data||typeof data.action!=='string')throw new Error();
  }catch{return response({error:'Invalid form.'},400)}
  try{
    const u=identity?.userId&&identity?.email?identity:null;
    let bucket;
    if(['submit','count','join','subscription'].includes(data.action)){
      // Use only the platform connection header. Never save the network address.
      const source=u?.userId||req.headers.get('cf-connecting-ip')||'anonymous';
      const key=new TextEncoder().encode([bootstrapEmail||'',Math.floor(Date.now()/60000),source].join('/'));
      bucket=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',key)).slice(0,16),n=>n.toString(16).padStart(2,'0')).join('');
    }
    return response(await operate(db,u,data,{bootstrapEmail,bucket,privateStudio:new URL(req.url).origin==='https://kunwar-surya-private-studio.joviallorikeet2.chatgpt.site'}));
  } catch(e){
    return e instanceof Response?response({error:await e.text()},e.status):response({error:'Could not finish. Please try again.'},500);
  }
}
