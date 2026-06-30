const Mock = require('mockjs')
const Random = Mock.Random
const getQuestionList = require('./data/getQuestionList')
const { url } = require('koa-router')

module.exports = [
    {
        //获取单个问卷信息
        url: '/api/question/:id',
        method: 'get',
        response() {
            return {
                errno: 0,
                data: {
                    id: Random.id(),
                    title: Random.ctitle(),
                },
            }
        }
    }, {
        //创建问卷
        url: '/api/question',
        method: 'post',
        response() {
            return {
                errno: 0,
                data: {
                    id: Random.id(),
                },
            }
        }
    },{
        //获取(查询)问卷列表
        url: '/api/question',
        method: 'get',
        response(ctx) {
            const { query = {} } = ctx
            const filterStar = query.isStar === 'true'
            const filterDeleted = query.isDeleted === 'true'
            const pageSize = parseInt(query.pageSize) || 10

            const list = getQuestionList({
                len: pageSize,
                isDeleted: filterDeleted,
                ...(filterStar ? { isStar: true } : {}),
            })

            return {
                errno: 0,
                data: {
                    list,
                    total: 100,
                },
            }
        }
    },{
        //更新问卷（标星等）
        url: '/api/question/:id',
        method: 'patch',
        response() {
            return {
                errno: 0,
                data: null,
            }
        }
    },{
        //复制问卷
        url: '/api/question/duplicate/:id',
        method: 'post',
        response() {
            return {
                errno: 0,
                data: {
                    id: Random.id(),
                }
            }
        }

    },{
        //批量彻底删除
        url:'/api/question',
        method:'delete',
        response(){
            return{
                errno:0
            }
        }
    }
]