
const CFG=window.PANDIT_CONFIG;
const H={'apikey':CFG.ANON_KEY,'Accept':'application/json'};
async function api(path, opts={}){
  const headers={...H,...(opts.headers||{})};
  const r=await fetch(CFG.SUPABASE_URL+'/rest/v1/'+path,{...opts,headers});
  if(!r.ok) throw new Error(await r.text());
  if(r.status===204)return null;
  const t=await r.text();return t?JSON.parse(t):null;
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
