import React,{FC} from 'react'
import {Button,message} from 'antd'
import {Link,useNavigate} from 'react-router-dom'
import { LOGIN_PATHNAME } from '../router'
import {useRequest} from 'ahooks'
import {getUserInfoService} from '../services/user'
import {UserOutlined} from '@ant-design/icons'
import {useDispatch} from 'react-redux'
import {logoutReducer} from '../store/userReducer'
import {removeToken} from '../utils/user-token'
import useGetUserInfo from '../hooks/useGetUserInfo'


const UserInfo: FC = () => {
    const nav = useNavigate()
    const dispatch = useDispatch()
    //对于已经登陆的用户，显示什么
    // const {data} = useRequest(getUserInfoService)
    // const {username, nickname} = data || {}
    const {username, nickname} = useGetUserInfo()

    function logout(){
        dispatch(logoutReducer())//清空了redux的user数据
        removeToken()
        message.success('退出成功')
        nav(LOGIN_PATHNAME)
    }

    const userInfo = (
        <>
        <span>
            <UserOutlined />
            {nickname}
        </span>
        <Button type="link" onClick={logout}>退出</Button>
        </>
    )

    const login = (
        <Link to={LOGIN_PATHNAME}>登录</Link>
    )
        

    return(
        <>
            {username ? userInfo : login}
        </>
    )
}

export default UserInfo