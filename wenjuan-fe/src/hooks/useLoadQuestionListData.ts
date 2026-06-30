import { useRequest } from 'ahooks'
import { getQuestionListService } from '../services/question'
import { useSearchParams } from 'react-router-dom'
import { LIST_SEARCH_PARAM_KEY, LIST_PAGE_PARAM_KEY, LIST_PAGE_SIZE_PARAM_KEY, LIST_PAGE_SIZE } from '../constant'


type OptionType = {
    isStar: boolean
    isDeleted: boolean
    //page
    //pageSize
}

function useLoadQuestionListData(opt: Partial<OptionType> = {}) {
    const { isStar, isDeleted } = opt
    const [searchParams] = useSearchParams()

    const { data, loading, error, refresh } = useRequest(async () => {
        const keyword = searchParams.get(LIST_SEARCH_PARAM_KEY) || ''
        const page = parseInt(searchParams.get(LIST_PAGE_PARAM_KEY) || '') || 1
        const pageSize = parseInt(searchParams.get(LIST_PAGE_SIZE_PARAM_KEY) || '') || LIST_PAGE_SIZE

        const params: Record<string, string | number | boolean> = { keyword, page, pageSize }
        if (typeof isStar === 'boolean') params.isStar = isStar
        if (typeof isDeleted === 'boolean') params.isDeleted = isDeleted

        const data = await getQuestionListService(params)
        return data
    }, {
        refreshDeps: [searchParams, isStar, isDeleted],
    })
    return { data, loading, error, refresh }
}
export default useLoadQuestionListData