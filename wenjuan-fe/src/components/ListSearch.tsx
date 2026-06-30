import React,{FC,useState,ChangeEvent, useEffect} from 'react'
import {Input} from 'antd'
import { useNavigate,useLocation,useSearchParams} from 'react-router-dom'
import { LIST_SEARCH_PARAM_KEY } from '../constant'

const {Search} = Input

const ListSearch: FC = () => {
    const nav = useNavigate()
    const {pathname} = useLocation()
    const [value,setValue] = useState('')

    function handleChange(e: ChangeEvent<HTMLInputElement>){
        setValue(e.target.value)
    }

    //获取url参数并设置到input中
    const [searchParams] = useSearchParams()
    useEffect(()=>{
        const currentVal = searchParams.get(LIST_SEARCH_PARAM_KEY) || ''
        setValue(currentVal)
    },[searchParams])

    function onSearch(value: string) {
        nav({
            pathname,
            search: value ? `${LIST_SEARCH_PARAM_KEY}=${encodeURIComponent(value)}` : '',
        })
    }

    return(
       <Search
         placeholder="请输入关键字"
         allowClear
         value={value}
         onChange={handleChange}
         onSearch={onSearch}
         style={{ width: '260px' }}
       />
    )
}

export default ListSearch