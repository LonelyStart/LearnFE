const Mock = require('mockjs')
const Random = Mock.Random

function getQuestionList(opt = {}) {
    const { len = 10, isDeleted = false, isStar: filterStar } = opt
    const list = []
    for (let i = 0; i < len; i++) {
        list.push({
            _id: Random.id(),
            title: Random.ctitle(),
            isPublished: Random.boolean(),
            // 每条问卷独立的标星状态；星标页筛选时再统一处理
            isStar: typeof filterStar === 'boolean' ? filterStar : Random.boolean(),
            answerCount: Random.natural(50, 100),
            createdAt: Random.datetime(),
            isDeleted,
        })
    }
    return list
}

module.exports = getQuestionList
