const test = require("node:test");
const assert = require("node:assert/strict");
const {change,subtotal} = require("./src/cart");
test("merge items, remove at zero and total cents",()=>{
  const product={_id:"1",price:0.1};
  const add=items=>change(items,{product,delta:1});
  const items=add(add([]));
  assert.equal(items.length,1);
  assert.equal(items[0].qty,2);
  assert.equal(subtotal(add(items)),0.3);
  const remove=items=>change(items,{product,delta:-1});
  assert.deepEqual(remove(remove(items)),[]);
  assert.equal(remove(items)[0].qty,1);
  assert.deepEqual(change([],{product:{_id:"1",price:-1},delta:1}),[]);
});
