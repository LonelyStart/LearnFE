import axios from 'axios'
import { message } from 'antd'
import { getToken } from '../utils/user-token'
import { data } from 'react-router-dom'

const instance = axios.create({
    timeout: 10*1000,
})
//request拦截：每次请求都带上token
instance.interceptors.request.use(config => {
    config.headers.Authorization = `Bearer ${getToken()}`
    return config
}, error => {
    return Promise.reject(error)
})

//response拦截：统一处理errno和msg
instance.interceptors.response.use(res => {
    const resData = (res.data || {}) as ResType
    const {errno,data,msg} = resData

    if(errno !== 0){
        if(msg)
            {
                message.error(msg)
            }
            throw new Error(msg)
        }
        return data as any
    })

export default instance

export type ResType = {
    errno: number
    data?: ResDataType
    msg?: string
}

export type ResDataType = {
    [key: string]: any
}