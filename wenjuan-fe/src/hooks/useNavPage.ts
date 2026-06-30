import { useEffect } from 'react'
import { useNavigate,useLocation } from 'react-router-dom'
import { LOGIN_PATHNAME, MANAGE_INDEX_PATHNAME } from '../router'
import useGetUserInfo from './useGetUserInfo'
import { isLoginOrRegister, isNoNeedUserInfo } from '../router'

function useNavPage(waitingUserData: boolean){
    const nav = useNavigate()
    const {username} = useGetUserInfo()
    const {pathname} = useLocation()
    useEffect(() => {
        if (waitingUserData) {
            return
        }
        //已经登录
        if(username) {
            if(isLoginOrRegister(pathname)) {
                nav(MANAGE_INDEX_PATHNAME)
            }
            return
        }

        //未登录
        if(!username) {
            if(isNoNeedUserInfo(pathname)) {
                return
            }
            nav(LOGIN_PATHNAME)
        }
    }, [waitingUserData, username, pathname])
}

export default useNavPage