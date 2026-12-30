// Vercel Function: cuenta eventos del 29 dic 2026 al 31 ene 2027. Usa KV_REST_API_URL/KV_REST_API_TOKEN (o UPSTASH_REDIS_REST_*).
const OK=["open","cookie","wa","copy"];const MAP={wa_gift:"wa",wa_fortune:"wa"};
export default async function handler(req,res){
  if(req.method!=="POST")return res.status(405).end();
  let b=req.body; if(typeof b==="string"){try{b=JSON.parse(b)}catch(e){b={}}}
  const now=new Date(); const ok=(now>=new Date("2026-12-29T00:00:00Z")&&now<new Date("2027-02-01T00:00:00Z")); if(!ok)return res.status(204).end();
  const e0=String(b&&b.e||""),e=MAP[e0]||e0; if(!OK.includes(e))return res.status(204).end();
  const src=String(b&&b.src||"direct").toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,24)||"direct";
  const u=process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL,t=process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN; if(!u||!t)return res.status(204).end();
  const h={Authorization:"Bearer "+t};
  await fetch(u+"/hincrby/ft:"+e+"/total/1",{headers:h});
  if(e==="open")await fetch(u+"/hincrby/ft:open/"+src+"/1",{headers:h});
  res.status(204).end();
}
