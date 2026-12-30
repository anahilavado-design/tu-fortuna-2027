// Solo para Ani: /api/stats?key=TU_ADMIN_KEY  (variable ADMIN_KEY en Vercel)
export default async function handler(req,res){ try{ return await main(req,res) }catch(e){ return res.status(500).json({error:"fallo",detalle:String(e&&e.message||e)}) } }
async function main(req,res){
  if(!process.env.ADMIN_KEY||req.query.key!==process.env.ADMIN_KEY)return res.status(401).json({error:"no"});
  if(!(process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL))return res.status(500).json({error:"falta la variable KV_REST_API_URL"});
  const u=process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL,t=process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN,h={Authorization:"Bearer "+t};
  const g=async k=>{const r=await (await fetch(u+"/hgetall/"+k,{headers:h})).json();const a=r.result||[],o={};for(let i=0;i<a.length;i+=2)o[a[i]]=+a[i+1];return o};
  const [open,cookie,wa,copy]=await Promise.all(["open","cookie","wa","copy"].map(e=>g("ft:"+e)));
  res.setHeader("Cache-Control","no-store");
  res.json({aperturas:open.total||0,galletas:cookie.total||0,whatsapp:wa.total||0,copiados:copy.total||0,porCanal:Object.fromEntries(Object.entries(open).filter(([k])=>k!=="total"))});
}
