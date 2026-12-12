import { lessons, xp } from "../../../lib/lessons";
export const dynamic="force-dynamic";
async function query(sql:string,params:(string|number)[]=[]){
 const db=(globalThis as typeof globalThis & {groveDB?:D1Database}).groveDB;
 if(db)return (await db.prepare(sql).bind(...params).all()).results;
 const {CF_ACCOUNT_ID,CF_DATABASE_ID,CF_D1_TOKEN}=process.env;
 if(!CF_ACCOUNT_ID||!CF_DATABASE_ID||!CF_D1_TOKEN)throw Error("Database unavailable");
 const r=await fetch(`https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/d1/database/${CF_DATABASE_ID}/query`,{method:"POST",headers:{Authorization:"Bearer "+CF_D1_TOKEN,"Content-Type":"application/json"},body:JSON.stringify({sql,params}),cache:"no-store"});
 const data=await r.json() as { success:boolean; result:{results:Record<string,unknown>[]}[] };if(!r.ok||!data.success)throw Error("Database unavailable");return data.result[0].results;
}
function response(obj:unknown,status=200){return Response.json(obj,{status,headers:{"Cache-Control":"no-store"}})}
async function profile(req:Request){
 const key=req.headers.get("authorization")?.replace(/^Bearer /,"");
 if(!key||!/^ag_[a-f0-9]{48}$/.test(key))return null;
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(key))),b=>b.toString(16).padStart(2,"0")).join("");
 return {hash,row:(await query("SELECT name FROM profiles WHERE id=?",[hash]))[0]};
}
export async function GET(req:Request){try{
 if(new URL(req.url).searchParams.has("leaders"))return response(await query("SELECT p.name, SUM(c.xp) AS score, COUNT(*) AS count FROM profiles p JOIN progress c ON p.id=c.profile GROUP BY p.id ORDER BY score DESC, MAX(c.time), p.created LIMIT 100"));
 const p=await profile(req);if(!p?.row)return response({error:"Profile key was not recognized."},401);
 return response({name:p.row.name,progress:await query("SELECT lesson,time FROM progress WHERE profile=?",[p.hash])});
}catch{return response({error:"The database is unavailable. Please try again."},503)}}
export async function POST(req:Request){try{
 const body=await req.json() as {action?:string;name?:string;lesson:number;answer?:number};const p=await profile(req);if(!p)return response({error:"Enter a valid profile key."},401);
 if(body.action==="create"){
 const name=String(body.name??"").trim();if(name.length<2||name.length>24)return response({error:"Use a name between 2 and 24 characters."},400);
 await query("INSERT INTO profiles (id,name,created) VALUES (?,?,?) ON CONFLICT(id) DO NOTHING",[p.hash,name,Date.now()]);
 return response({name:p.row?.name??name});}
 if(!p.row)return response({error:"Profile not found."},401);
 const i=body.lesson;if(!Number.isInteger(i)||!lessons[i]||body.answer!==lessons[i].answer)return response({error:"Check the lesson answer and try again."},400);
 await query("INSERT INTO progress (profile,lesson,xp,time) VALUES (?,?,?,?) ON CONFLICT(profile,lesson) DO NOTHING",[p.hash,i,xp(i),Date.now()]);
 return response({ok:true});
}catch{return response({error:"Could not save your progress. Please try again."},503)}}
