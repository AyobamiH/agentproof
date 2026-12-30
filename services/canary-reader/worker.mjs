import { createPrivateKey, sign } from "node:crypto";

const repository = "/repos/AyobamiH/agentproof-release-canary";
const paths = new Set([repository, repository + "/git/ref/tags/v0.0.0-rc.2026101801",
  repository + "/releases/416342082"]);
const origin = "https://api.github.com";
const encode = value => Buffer.from(JSON.stringify(value)).toString("base64url");
const requireValid = ok => { if (!ok) throw new Error("reader unavailable"); };
const grants = new WeakMap();

async function bounded(response, limit) {
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) return Buffer.concat(chunks);
      size += value.length;
      requireValid(size <= limit);
      chunks.push(value);
    }
  } finally { await reader.cancel().catch(() => {}); }
}

function github(path, auth, body) {
  return fetch(origin + path, {
    method: body ? "POST" : "GET", redirect: "manual", cache: "no-store",
    signal: AbortSignal.timeout(8000),
    headers: { authorization: "Bearer " + auth, accept: "application/vnd.github+json",
      "user-agent": "canary-metadata-reader", "content-type": "application/json" },
    body: body && JSON.stringify(body)
  });
}

async function issue(env) {
  const now = Math.floor(Date.now() / 1000);
  const key = createPrivateKey(env.APP_PRIVATE_KEY);
  requireValid(key.asymmetricKeyType === "rsa");
  const jwt = encode({alg:"RS256",typ:"JWT"}) + "." +
    encode({iss:env.APP_ID,iat:now-60,exp:now+300});
  const auth = jwt + "." + sign("RSA-SHA256", Buffer.from(jwt), key).toString("base64url");
  const endpoint = "/app/installations/" + env.INSTALLATION_ID;
  const info = await github(endpoint, auth);
  requireValid(info.status === 200);
  const installation = JSON.parse(await bounded(info, 65536));
  requireValid(String(installation.app_id) === env.APP_ID &&
    String(installation.id) === env.INSTALLATION_ID &&
    installation.account?.id === 47716486 && installation.repository_selection === "selected" &&
    installation.suspended_at === null && installation.app_slug === env.READER_ROLE + "-canary-reader" &&
    readOnly(installation.permissions));
  const response = await github(endpoint + "/access_tokens", auth,
    {repository_ids:[1423718326], permissions:{contents:"read"}});
  requireValid(response.status === 201);
  const data = JSON.parse(await bounded(response, 65536));
  const expiry = Date.parse(data.expires_at);
  const repo = data.repositories?.[0];
  requireValid(Array.isArray(data.repositories) && data.repositories.length === 1 &&
    repo.id === 1423718326 && repo.full_name === "AyobamiH/agentproof-release-canary" &&
    repo.private === false && readOnly(data.permissions) &&
    typeof data.token === "string" && /^ghs_[A-Za-z0-9._-]{20,4092}$/.test(data.token) &&
    expiry > Date.now()+60000 && expiry <= Date.now()+3660000);
  return {token:data.token, expiry};
}

function readOnly(p) {
  return p?.contents === "read" && p.metadata === "read" && Object.keys(p).length === 2;
}

async function currentGrant(env) {
  let pending = grants.get(env);
  if (pending) {
    const grant = await pending;
    if (grant.expiry > Date.now()+60000) return grant;
    if (grants.get(env) !== pending) return currentGrant(env);
  }
  pending = issue(env);
  grants.set(env, pending);
  try { return await pending; }
  catch (error) {
    if (grants.get(env) === pending) grants.delete(env);
    throw error;
  }
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      requireValid(request.method === "GET" && paths.has(url.pathname) &&
        ["agentproof","opstruth"].includes(env.READER_ROLE) &&
        request.url === "https://" + env.READER_ROLE + ".internal" + url.pathname &&
        /^[1-9]\d{0,14}$/.test(env.APP_ID) && /^[1-9]\d{0,14}$/.test(env.INSTALLATION_ID));
      const grant = await currentGrant(env);
      const result = await github(url.pathname, grant.token);
      if (result.status === 401) grants.delete(env);
      const headers = new Headers({"cache-control":"no-store"});
      for (const name of ["x-ratelimit-reset","x-ratelimit-remaining","retry-after"]) {
        const value = result.headers.get(name);
        if (/^\d{1,10}$/.test(value)) headers.set(name,value);
      }
      if (result.status !== 200) {
        await result.body?.cancel();
        return new Response(null,{status:[401,403,429].includes(result.status)?result.status:503,headers});
      }
      return new Response(await bounded(result,262144),{headers});
    } catch { return new Response(null,{status:503}); }
  }
};
