import express from "express";
import jsonServer from "json-server";
import auth from "json-server-auth";

const server = express();

/* -------------------- */
/* CORS */
/* -------------------- */
server.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  next();
});

/* -------------------- */
/* HEALTH CHECK */
/* -------------------- */
server.get("/health", (req, res) => {
  res.set("Cache-Control", "no-store");
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

/* -------------------- */
/* JSON SERVER */
/* -------------------- */
const router = jsonServer.router("./data/db.json");
server.db = router.db;

const middlewares = jsonServer.defaults();

const rules = auth.rewriter({
  products: 444,
  featured_products: 444,
  orders: 660,
  users: 600,
});

/* ORDER MATTERS */
server.use(middlewares);
server.use(rules);
server.use(auth);
server.use("/api", router);

/* -------------------- */
/* START SERVER (Render-safe) */
/* -------------------- */
const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
