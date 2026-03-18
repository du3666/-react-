const Koa = require("koa");
const Router = require("koa-router");
const mockList = require("./mock/index");

const app = new Koa();
const router = new Router();

async function getRes(fn, ctx) {
  const res = await new Promise((resolve) => {
    setTimeout(() => {
      resolve(fn(ctx));
    }, 1000);
  });
  return res;
}

// 遍历mockList，注册路由
mockList.forEach((item) => {
  const { url, method, response } = item;
  router[method](url, async (ctx, next) => {
    const res = await getRes(response, ctx);
    ctx.body = res;
  });
});
// 注册路由
app.use(router.routes());
// 启动服务
app.listen(3001, () => {
  console.log("Mock server is running on port 3001");
});
