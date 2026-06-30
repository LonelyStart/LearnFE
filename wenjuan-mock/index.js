const Koa = require('koa')
const Router = require('koa-router')
const mockList = require('./mock')

const app = new Koa()
const router = new Router()

app.use(async (ctx, next) => {
    try {
        await next()
    } catch (err) {
        ctx.status = 500
        ctx.body = { errno: 1, msg: err.message }
        console.error(err)
    }
})

async function getRes(fn,ctx) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const res = fn(ctx)
            resolve(res)
        }, 1000)
    })
}
//注册mock路由
mockList.forEach(item => {
    const {url,method,response} = item
    router[method](url, async (ctx) => {
        const res = await getRes(response,ctx)//模拟网络请求的加载状态1s
        ctx.body = res
    })
})

app.use(router.routes())
app.listen(3001, () => {
    console.log('mock server running at http://localhost:3001')
})