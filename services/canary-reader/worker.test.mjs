import test from "node:test";
import assert from "node:assert/strict";
import {generateKeyPairSync, verify} from "node:crypto";
import worker from "./worker.mjs";
const {privateKey,publicKey}=generateKeyPairSync("rsa",{modulusLength:2048});
const env={APP_ID:"123",INSTALLATION_ID:"456",READER_ROLE:"agentproof",
  APP_PRIVATE_KEY:privateKey.export({format:"pem",type:"pkcs8"})};
const url="https://agentproof.internal/repos/AyobamiH/agentproof-release-canary";
const get=(e,path=url)=>worker.fetch(new Request(path),e);
function setup(t){
  let issued=0;
  const permissions={contents:"read",metadata:"read"};
  const info={id:456,app_id:123,app_slug:"agentproof-canary-reader",suspended_at:null,
    account:{id:47716486},repository_selection:"selected",permissions};
  const grant={permissions,repositories:[{id:1423718326,full_name:"AyobamiH/agentproof-release-canary",private:false}]};
  const mock=t.mock.method(globalThis,"fetch",async (target,options)=>{
    assert.equal(options.redirect,"manual");
    assert.equal(options.cache,"no-store");
    if(target.startsWith("https://api.github.com/app/installations/456")){
      const [a,b,c]=options.headers.authorization.slice(7).split(".");
      assert.ok(verify("RSA-SHA256",Buffer.from(a+"."+b),publicKey,Buffer.from(c,"base64url")));
      if(options.method==="GET")return Response.json(info);
      assert.equal(target,"https://api.github.com/app/installations/456/access_tokens");
      assert.deepEqual(JSON.parse(options.body),{repository_ids:[1423718326],permissions:{contents:"read"}});
      issued++;
      return Response.json({token:"ghs_"+"g".repeat(36),expires_at:new Date(Date.now()+3600000).toISOString(),...grant},{status:201});
    }
    assert.equal(options.method,"GET");
    assert.equal(target,url.replace("agentproof.internal","api.github.com"));
    assert.equal(options.headers.authorization,"Bearer ghs_"+"g".repeat(36));
    return new Response("{}",{status:403,headers:{"x-ratelimit-remaining":"0","set-cookie":"private"}});
  });
  return {info,grant,mock,count:()=>issued};
}
test("concurrent reads and renewal keep provider quota signals private and bounded",async t=>{
  const m=setup(t),e={...env},now=Date.now();
  const clock=t.mock.method(Date,"now",()=>now);
  const results=await Promise.all([get(e),get(e)]);
  assert.equal(m.count(),1);
  for(const r of results){
    assert.equal(r.status,403);
    assert.equal(r.headers.get("x-ratelimit-remaining"),"0");
    assert.equal(r.headers.get("set-cookie"),null);
    assert.equal(await r.text(),"");
  }
  clock.mock.mockImplementation(()=>now+3550000);
  assert.equal((await get(e)).status,403);
  assert.equal(m.count(),2);
});
test("wrong role, target, query and method cannot request tokens",async t=>{
  const m=setup(t);
  for(const path of [url+"/issues",url+"?token=x",url.replace("agentproof.internal","opstruth.internal")])
    assert.equal((await get({...env},path)).status,503);
  assert.equal((await worker.fetch(new Request(url,{method:"POST"}),env)).status,503);
  assert.equal(m.mock.mock.callCount(),0);
});
test("excess permissions, other App, expired or foreign grants fail closed",async t=>{
  const m=setup(t);
  m.info.permissions.contents="write";
  assert.equal((await get({...env})).status,503);
  m.info.permissions.contents="read";
  assert.equal((await get({...env,READER_ROLE:"opstruth"},url.replace("agentproof.internal","opstruth.internal"))).status,503);
  assert.equal(m.count(),0);
  m.grant.expires_at=new Date(0).toISOString();
  assert.equal((await get({...env})).status,503);
  delete m.grant.expires_at;
  m.grant.repositories[0].id++;
  assert.equal((await get({...env})).status,503);
});
