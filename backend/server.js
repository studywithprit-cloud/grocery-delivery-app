const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const routes = require("./src/routes/productRoutes");

function createApp(products) {
  const app = express();
  app.locals.products = products;
  app.use(cors({origin: process.env.FRONTEND_ORIGIN || "http://localhost:8081"}));
  app.use(express.json({limit:"16kb"}));
  app.use("/api/products", routes);
  return app;
}

async function start() {
  require("dotenv").config();
  const demo = process.argv.includes("--demo");
  if (!demo) {
    if (!process.env.MONGO_URI) throw new Error("missing database");
    await mongoose.connect(process.env.MONGO_URI);
  }
  const port = Number(process.env.PORT || 5000);
  const products = demo ? require("./sample.json") : null;
  createApp(products).listen(port,"127.0.0.1",()=>console.log("Catalog listening on port",port));
}
if (require.main === module) start().catch(()=>{
  console.error("Catalog startup failed. Check MONGO_URI or run node server.js --demo.");
  process.exitCode = 1;
});
module.exports = createApp;
