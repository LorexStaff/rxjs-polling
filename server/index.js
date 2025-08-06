import Koa from "koa";
import Router from "koa-router";
import koaStatic from "koa-static";
import path from "path";
import { fileURLToPath } from "url";
import { generateMessages } from "./messages.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = new Koa();
const router = new Router();
const PORT = process.env.PORT || 3000;

app.use(async (ctx, next) => {
  ctx.set("Access-Control-Allow-Origin", "*");
  ctx.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  ctx.set("Access-Control-Allow-Headers", "Content-Type, X-Requested-With");
  if (ctx.method === "OPTIONS") {
    ctx.status = 204;
    return;
  }
  await next();
});

app.use(koaStatic(path.join(__dirname, "../dist")));

router.get("/messages/unread", async (ctx) => {
  try {
    if (Math.random() < 0.2) {
      ctx.status = 500;
      ctx.body = { error: "Server error" };
      return;
    }

    const messages = generateMessages();
    ctx.body = {
      status: "ok",
      timestamp: Math.floor(Date.now() / 1000),
      messages: messages,
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = { error: err.message };
  }
});

app.use(router.routes());

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
