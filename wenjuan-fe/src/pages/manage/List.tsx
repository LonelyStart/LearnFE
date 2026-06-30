import React, { FC, useState, useEffect,useRef,useMemo} from 'react'
import { Typography, Spin,Empty } from 'antd'
import { useTitle ,useDebounceFn,useRequest} from 'ahooks'
import { useSearchParams } from 'react-router-dom'
import { getQuestionListService } from '../../services/question'
import QuestionCard from '../../components/QuestionCard'
import ListSearch from '../../components/ListSearch'
import { LIST_PAGE_SIZE,LIST_SEARCH_PARAM_KEY } from '../../constant'
import styles from './common.module.scss'


const { Title } = Typography

const List: FC = () => {
    useTitle('小慕问卷-我的问卷')

const [started,setStarted] = useState(false)//是否已经开始加载了，防抖有延迟时间
    const [page, setPage] = useState(1)//List内部的数据，不在url中体现
    const [list, setList] = useState([])//全部的列表数据，上划加载更多，累计
    const [total, setTotal] = useState(0)
    const haveMoreData = list.length < total

    const [searchParams] = useSearchParams()//url参数虽然没有page和pageSize，但是有keyword
const keyword = searchParams.get(LIST_SEARCH_PARAM_KEY) || ''

//keyword变化时重置信息
useEffect(()=>{
    setStarted(false)
    setList([])
    setTotal(0)
    setPage(1)
},[keyword])

    //真正加载
    const {run:load,loading} = useRequest(async () => {
        const data = await getQuestionListService({page,pageSize:LIST_PAGE_SIZE,keyword:searchParams.get(LIST_SEARCH_PARAM_KEY) || ''})
        return data
    },{
        manual: true,
        onSuccess(result){
            const {list:l,total:t} = result
            setList(list.concat(l))
            setTotal(t)
            setPage(page + 1)
        }
    })

    //尝试触发加载
const containerRef = useRef<HTMLDivElement>(null)
    //1.触发加载的函数
    const {run: tryLoadMore} = useDebounceFn(()=>{
        const elem = containerRef.current
        if(elem == null) return
        const domRect = elem.getBoundingClientRect()
        if(domRect == null) return
        const {bottom} = domRect
        if(bottom <= document.documentElement.clientHeight){
            // console.log('到底部了')
            load()
            setStarted(true)
        }
    },{
        wait: 1000,
    })

    //2.当url参数变化时，触发加载
    useEffect(()=>{
        tryLoadMore()
    },[searchParams])

    //当页面滚动时，触发加载
    useEffect(()=>{
        if(haveMoreData){
            window.addEventListener('scroll',tryLoadMore)//考虑防抖
        }
        return ()=>{
            window.removeEventListener('scroll',tryLoadMore)//解绑事件，重要！
        }
    },[searchParams,haveMoreData])

    const LoadMoreContentElem = useMemo(() => {
        if(loading || !started) return <Spin />
        if(total === 0) return <Empty description="暂无数据" />
        if(!haveMoreData) return <div>没有更多了</div>
        return <div>加载中...</div>
    }, [loading, started, haveMoreData])
    
    return (
        <>
            <div className={styles.header}>
                <div className={styles.left}><Title level={3}>我的问卷</Title></div>
                <div className={styles.right}><ListSearch /></div>
            </div>
            <div className={styles.content}>
                
                {list.length > 0 && list.map((q: any) => {
                    const { _id, title, isPublished, isStar, answerCount, createdAt } = q
                    return <QuestionCard key={_id} _id={_id} title={title} isPublished={isPublished} isStar={isStar} answerCount={answerCount} createdAt={createdAt} />
                })}
            </div>
            <div className={styles.footer}>
                <div ref={containerRef}>
                    {LoadMoreContentElem}
                </div>
            </div>
        </>
    )
}

export default List