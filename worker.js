// Piximp Faction War API — Cloudflare Worker + KV (free tier)
// Bind KV namespace as WAR. Routes: GET /api/totals, POST /api/submit
const SALT='piximp-rogue-seal-v1';
function seal(o){let h=0;const s=[o.name,o.atk,o.def,o.spd,o.type,o.id,o.exp,SALT].join('|');
 for(let i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return (h>>>0).toString(36)}
export default{async fetch(req,env){
 const url=new URL(req.url),cors={'Access-Control-Allow-Origin':'*'};
 if(url.pathname==='/api/totals'){
  const g=+(await env.WAR.get('Guardians')||0),r=+(await env.WAR.get('Rogue')||0);
  return Response.json({Guardians:g,Rogue:r},{headers:cors})}
 if(url.pathname==='/api/submit'&&req.method==='POST'){
  try{const war=JSON.parse(atob((await req.text()).trim()));
   const check={name:war.faction,atk:war.wins,def:war.losses,spd:war.gen,type:war.title,id:war.day,exp:0};
   if(seal(check)!==war.sig)return new Response('Forged code rejected.',{status:400,headers:cors});
   const key='used:'+war.faction+':'+war.day+':'+war.wins+':'+war.losses;
   if(await env.WAR.get(key))return new Response('Code already counted.',{status:409,headers:cors});
   await env.WAR.put(key,'1');
   const cur=+(await env.WAR.get(war.faction)||0);
   await env.WAR.put(war.faction,String(cur+Math.max(0,war.wins)));
   return new Response('Counted for the '+war.faction+'!',{headers:cors});
  }catch(e){return new Response('Bad code.',{status:400,headers:cors})}}
 return new Response('Piximp War API',{headers:cors})}};
