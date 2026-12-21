const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const COMMUNITY_POLLS=[
  {id:'broth',question:'Which hot pot broth would you choose?',options:['Ginger-scallion','Tomato and ginger','Mushroom','Mala chili','Seafood']},
  {id:'sauce',question:'Which dipping sauce sounds best?',options:['Garlic and soy','Sesame and scallion','Black vinegar and ginger','Chili oil','Peanut and sesame']},
  {id:'seasonal',question:'What should be on the next seasonal menu?',options:['Winter seafood feast','Golden dumpling basket','Roast duck tasting','Mushroom noodle special','Fruit and sesame desserts']},
  {id:'table',question:'How would you celebrate at Forbidden Bite?',options:['Family hot pot','Chef’s tasting menu','Dim sum brunch','Celebration banquet','A quick noodle lunch']}
];
async function communityPolls(db){
  const rows=await db.prepare('SELECT poll_id,choice,COUNT(*) AS votes FROM poll_votes GROUP BY poll_id,choice').all();
  return COMMUNITY_POLLS.map(p=>({...p,options:p.options.map((label,index)=>({label,choice:index,votes:Number((rows.results||[]).find(r=>r.poll_id===p.id&&r.choice===index)?.votes||0)}))}));
}
const allowedOrigins=new Set(['https://www.lwyz.org','https://lwyz.org']);
const responseHeaders={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'};
function json(data,status=200,origin=''){
  const headers={...responseHeaders,'Content-Type':'application/json; charset=utf-8','Vary':'Origin'};
  if(allowedOrigins.has(origin))headers['Access-Control-Allow-Origin']=origin;
  return new Response(JSON.stringify(data),{status,headers});
}
function html(body,status=200){
  return new Response(body,{status,headers:{...responseHeaders,'Content-Type':'text/html; charset=utf-8',
    'Content-Security-Policy':"default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}});
}
function owner(request,env){
  const id=request.headers.get('oai-authenticated-user-id');
  const email=request.headers.get('oai-authenticated-user-email');
  return Boolean(id&&email&&env.OWNER_EMAIL&&email.toLowerCase()===env.OWNER_EMAIL.trim().toLowerCase());
}
async function body(request){
  if(!(request.headers.get('content-type')||'').toLowerCase().startsWith('application/json'))throw new Error('Invalid content type');
  if(Number(request.headers.get('content-length')||0)>16384)throw new Error('Request too large');
  const text=await request.text();if(new TextEncoder().encode(text).length>16384)throw new Error('Request too large');
  return JSON.parse(text);
}
async function rateAllowed(request,env){
  if(!env.RATE_SECRET)return false;
  const hour=Math.floor(Date.now()/3600000);
  const ip=request.headers.get('CF-Connecting-IP')||'unknown';
  const data=new TextEncoder().encode(env.RATE_SECRET+'|'+hour+'|'+ip);
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('');
  const row=await env.DB.prepare('INSERT INTO rate_limits (key,bucket,count) VALUES (?,?,1) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count').bind(hash,hour).first();
  await env.DB.prepare('DELETE FROM rate_limits WHERE bucket < ?').bind(hour-24).run();
  return row&&row.count<=90;
}
function validateOrder(data){
  if(!data||!UUID.test(data.id||'')||!Array.isArray(data.items)||data.items.length<1||data.items.length>40)return null;
  const items=[];
  for(const item of data.items){
    if(!item||typeof item.name!=='string'||!item.name.trim()||item.name.length>220||!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>20||typeof item.price!=='number'||!Number.isFinite(item.price)||item.price<0||item.price>1000)return null;
    const notes=typeof item.notes==='string'?item.notes.trim():'';
    if(notes.length>700)return null;
    items.push({name:item.name.trim(),quantity:item.quantity,price:Math.round(item.price*100)/100,...(notes?{notes}:{})});
  }
  const total=Math.round(items.reduce((sum,item)=>sum+item.price*item.quantity,0)*100)/100;
  if(total>20000)return null;
  return {id:data.id,items,total,fulfillment:data.fulfillment==='Delivery'?'Delivery':'Pickup'};
}
async function pollResults(db){
  const result=await db.prepare('SELECT dish, COUNT(*) AS votes FROM votes GROUP BY dish ORDER BY votes DESC, dish ASC').all();
  return result.results||[];
}
export default {async fetch(request,env){
  const url=new URL(request.url),origin=request.headers.get('Origin')||'',path=url.pathname;
  const allowed=allowedOrigins.has(origin)||origin===url.origin;
  if(request.method==='OPTIONS'){
    if(!allowed)return json({error:'Origin not allowed'},403);
    return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600','Vary':'Origin'}});
  }
  if(path==='/')return html(LANDING_HTML);
  if(path==='/owner'&&request.method==='GET'){
    if(owner(request,env))return html(OWNER_HTML);
    const signed=Boolean(request.headers.get('oai-authenticated-user-id'));
    return html(signed?'<h1>Access denied</h1><p>This account is not authorized to view orders.</p><a href="/signout-with-chatgpt?return_to=%2Fowner">Sign out</a>':
      '<h1>Forbidden Bite owner dashboard</h1><p>Sign in with your authorized ChatGPT account to view orders and recommendations.</p><a href="/signin-with-chatgpt?return_to=%2Fowner">Sign in with ChatGPT</a>',signed?403:200);
  }
  if(path.startsWith('/api/')){
    if(origin&&!allowed)return json({error:'Origin not allowed'},403);
    if(path==='/api/owner'&&request.method==='GET'){
      if(!owner(request,env))return json({error:'Owner sign-in required'},401,origin);
      try{
        const orders=await env.DB.prepare('SELECT id,created_at,items,total,fulfillment FROM orders ORDER BY created_at DESC LIMIT 100').all();
        const votes=await pollResults(env.DB);
        const notes=await env.DB.prepare("SELECT dish,note,updated_at FROM votes WHERE note <> '' ORDER BY updated_at DESC LIMIT 100").all();
        return json({orders:(orders.results||[]).map(row=>({...row,items:JSON.parse(row.items)})),votes,notes:notes.results||[],polls:await communityPolls(env.DB)},200,origin);
      }catch{return json({error:'Dashboard temporarily unavailable'},503,origin)}
    }
    if(path==='/api/polls'&&request.method==='GET'){
      try{return json({polls:await communityPolls(env.DB)},200,origin)}
      catch{return json({error:'Polls temporarily unavailable'},503,origin)}
    }
    if(path==='/api/polls/vote'&&request.method==='POST'){
      if(!allowed||!origin)return json({error:'Origin not allowed'},403,origin);
      let data;try{data=await body(request)}catch{return json({error:'Invalid submission'},400,origin)}
      const poll=COMMUNITY_POLLS.find(p=>p.id===data?.pollId);
      if(!poll||!UUID.test(data?.clientId||'')||!Number.isInteger(data.choice)||data.choice<0||data.choice>=poll.options.length)return json({error:'Invalid vote'},400,origin);
      try{
        if(!await rateAllowed(request,env))return json({error:'Too many submissions. Try again later.'},429,origin);
        await env.DB.prepare('INSERT INTO poll_votes (poll_id,client_id,choice,updated_at) VALUES (?,?,?,?) ON CONFLICT(poll_id,client_id) DO UPDATE SET choice=excluded.choice,updated_at=excluded.updated_at').bind(poll.id,data.clientId,data.choice,new Date().toISOString()).run();
        return json({ok:true,polls:await communityPolls(env.DB)},200,origin);
      }catch{return json({error:'Vote could not be saved. Please retry.'},503,origin)}
    }
    if(path==='/api/poll'&&request.method==='GET'){
      try{return json({options:CATALOG,votes:await pollResults(env.DB)},200,origin)}
      catch{return json({error:'Poll temporarily unavailable'},503,origin)}
    }
    if((path==='/api/orders'||path==='/api/votes')&&request.method==='POST'){
      if(!allowed||!origin)return json({error:'Origin not allowed'},403,origin);
      let data;try{data=await body(request)}catch{return json({error:'Invalid submission'},400,origin)}
      if(path==='/api/orders'){
        const order=validateOrder(data);if(!order)return json({error:'Invalid order summary'},400,origin);
        try{
          if(!await rateAllowed(request,env))return json({error:'Too many submissions. Try again later.'},429,origin);
          await env.DB.prepare('INSERT OR IGNORE INTO orders (id,created_at,items,total,fulfillment) VALUES (?,?,?,?,?)').bind(order.id,new Date().toISOString(),JSON.stringify(order.items),order.total,order.fulfillment).run();
          return json({ok:true,id:order.id},201,origin);
        }catch{return json({error:'Order could not be saved. Please retry.'},503,origin)}
      }
      const dish=typeof data?.dish==='string'?data.dish:'';
      const note=typeof data?.note==='string'?data.note.trim():'';
      if(!UUID.test(data?.clientId||'')||!CATALOG.some(item=>item.name===dish)||note.length>240)return json({error:'Invalid vote'},400,origin);
      try{
        if(!await rateAllowed(request,env))return json({error:'Too many submissions. Try again later.'},429,origin);
        await env.DB.prepare('INSERT INTO votes (client_id,dish,note,updated_at) VALUES (?,?,?,?) ON CONFLICT(client_id) DO UPDATE SET dish=excluded.dish,note=excluded.note,updated_at=excluded.updated_at').bind(data.clientId,dish,note,new Date().toISOString()).run();
        return json({ok:true,votes:await pollResults(env.DB)},200,origin);
      }catch{return json({error:'Vote could not be saved. Please retry.'},503,origin)}
    }
    return json({error:'Not found'},404,origin);
  }
  return html('<h1>Page not found</h1><a href="/">Home</a>',404);
}};
