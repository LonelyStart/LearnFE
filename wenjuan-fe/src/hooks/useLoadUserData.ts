import { useEffect, useState } from 'react'
import useGetUserInfo from './useGetUserInfo'
import { loginReducer } from '../store/userReducer'
import { useDispatch } from 'react-redux'
import { useRequest } from 'ahooks'
import { getUserInfoService } from '../services/user'

function useLoadUserData() {
    const [waitingUserData, setWaitingUserData] = useState(true)
    //Ajax加载用户信息
    const { run } = useRequest(getUserInfoService, {
        manual: true,
        onSuccess(result) {
            const { username, nickname } = result 
            dispatch(loginReducer({ username, nickname }))
        },
        onFinally() {
            setWaitingUserData(false)
        }
    })
    const dispatch = useDispatch()
    //判断当前redux store是否已经存在用户信息
    const { username } = useGetUserInfo()
    useEffect(() => {
        if (username) {
            setWaitingUserData(false)
            return
        }
        run()//如果redux store中没有用户信息，则进行加载
    }, [username])
    return { waitingUserData }
}

export default useLoadUserData