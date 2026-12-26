const Product = require("../models/Product");

exports.getAllProducts = async (req,res) => {
  const {q="",limit="40",offset="0"} = req.query;
  if (typeof q !== "string" || q.length > 80 || typeof limit !== "string" ||
      typeof offset !== "string" || !/^\d{1,3}$/.test(limit) || +limit < 1 ||
      +limit > 100 || !/^\d{1,6}$/.test(offset)) {
    return res.status(400).json({message:"Invalid search or page range"});
  }
  const term = q.trim();
  try {
    const sample = req.app.locals.products;
    if (sample) return res.json(sample.filter(p=>p.name.toLowerCase().includes(term.toLowerCase()))
      .slice(+offset,+offset + +limit));
    const literal = term.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&");
    const rows = await Product.find(term ? {name:new RegExp(literal,"i")} : {})
      .sort({_id:1}).skip(+offset).limit(+limit).lean();
    res.json(rows);
  } catch {
    res.status(503).json({message:"Catalog unavailable"});
  }
};

exports.getProductById = async (req,res) => {
  const id = req.params.id.toLowerCase();
  if (!/^[a-f0-9]{24}$/.test(id)) return res.status(400).json({message:"Invalid product ID"});
  try {
    const sample = req.app.locals.products;
    const item = sample ? sample.find(p=>p._id===id) : await Product.findById(id).lean();
    if (!item) return res.status(404).json({message:"Product not found"});
    res.json(item);
  } catch {
    res.status(503).json({message:"Catalog unavailable"});
  }
};
