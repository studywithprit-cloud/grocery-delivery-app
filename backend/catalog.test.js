const test = require("node:test");
const assert = require("node:assert/strict");
const createApp = require("./server");

test("catalog search, pagination, and product details",async t=>{
  const server = createApp(require("./sample.json")).listen(0,"127.0.0.1");
  await require("node:events").once(server,"listening");
  t.after(()=>server.close());
  const get = suffix=>fetch("http://127.0.0.1:"+server.address().port+"/api/products"+suffix);
  const [item] = await (await get("?q=APPLE")).json();
  assert.equal(item.name,"Apples");
  assert.equal((await (await get("/"+item._id)).json()).price,120);
  assert.deepEqual(await (await get("?q=.*")).json(),[]);
  assert.equal((await (await get("?offset=1&limit=1")).json())[0].name,"Bananas");
  for (const path of ["/bad","?offset=-1","?limit=101"]) assert.equal((await get(path)).status,400);
  assert.equal((await get("/"+"a".repeat(24))).status,404);
});
