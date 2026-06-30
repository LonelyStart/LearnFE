import ajax, { ResDataType } from './ajax'

type SearchOption = {
    keyword: string
    isStar: boolean
    isDeleted: boolean
    page: number
    pageSize: number
}

//获取单个问卷信息
export async function getQuestionService(id:string): Promise<ResDataType> {
    const url = `/api/question/${id}`
    const data = await ajax.get(url) as ResDataType
    return data
}

//创建问卷
export async function createQuestionService(): Promise<ResDataType> {
    const url = `/api/question`
    const data = await ajax.post(url) as ResDataType
    return data
}

//获取(查询)问卷列表
export async function getQuestionListService(opt: Partial<SearchOption> = {}): Promise<ResDataType> {
    const url = `/api/question`
    const data = await ajax.get(url, { params: opt }) as ResDataType
    return data
}

//更新问卷
export async function updateQuestionService(id: string, opt: Partial<SearchOption>): Promise<ResDataType> {
    const url = `/api/question/${id}`
    const data = await ajax.patch(url, opt) as ResDataType
    return data
}

//复制问卷
export async function duplicateQuestionService(id: string): Promise<ResDataType> {
    const url = `/api/question/duplicate/${id}`
    const data = await ajax.post(url) as ResDataType
    return data
}

//批量彻底删除
export async function deleteQuestionService(ids: string[]): Promise<ResDataType> {
    const url = `/api/question`
    const data = await ajax.delete(url, { data: { ids } }) as ResDataType
    return data
}
