function change(items, {product, delta}) {
  if (!product?._id || !Number.isFinite(product.price) || product.price < 0 ||
      ![1,-1].includes(delta)) return items;
  const found = items.find(row=>row._id === product._id);
  if (found && delta === 1 && found.qty >= 99) return items;
  if (!found) return delta === 1 ? [...items,{...product,qty:1}] : items;
  return items.map(row=>row === found ? {...row,qty:row.qty+delta} : row)
    .filter(row=>row.qty>0);
}

function subtotal(items) {
  return items.reduce((sum,row)=>sum + Math.round(row.price*100)*row.qty,0)/100;
}
module.exports = {change,subtotal};
