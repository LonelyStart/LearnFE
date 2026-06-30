import React, { FC, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Space, Typography,Form,Input,Button,Checkbox,message} from 'antd'
import { UserOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { MANAGE_INDEX_PATHNAME, REGISTER_PATHNAME } from '../router'
import styles from './Login.module.scss'
import { useRequest } from 'ahooks'
import { loginService } from '../services/user'
import { setToken } from '../utils/user-token'

const { Title } = Typography
const USERNAME_KEY = 'USERNAME'
const PASSWORD_KEY = 'PASSWORD'

function rememberUser(username: string, password: string){
    localStorage.setItem(USERNAME_KEY, username)
    localStorage.setItem(PASSWORD_KEY, password)
}

function deleteUserFromStorage(){
    localStorage.removeItem(USERNAME_KEY)
    localStorage.removeItem(PASSWORD_KEY)
}

function getUserFromStorage(){
    return {
        username: localStorage.getItem(USERNAME_KEY),
        password: localStorage.getItem(PASSWORD_KEY)
    }
}

const Login: FC = () => {
    const nav = useNavigate()
const [form] = Form.useForm()//第三方hook

useEffect(()=>{
    const {username, password} = getUserFromStorage()
    form.setFieldsValue({username, password})
},[])

const {run} = useRequest(async (username: string, password: string) => {
    const data = await loginService(username, password)
    return data
},{
    manual: true,
    onSuccess(result) {
        const {token} = result
        setToken(token)//存储token
        message.success('登录成功')
        nav(MANAGE_INDEX_PATHNAME)
    }
})

    function onFinish(values: { username: string; password: string; remember?: boolean }) {
        const { username, password, remember } = values

        run(username, password)

        if (remember) {
            rememberUser(username, password)
        } else {
            deleteUserFromStorage()
        }
    }

    return (
        <div className={styles.container}>
            <div>
                <Space>
                    <Title level={2}><UserOutlined /> </Title>
                    <Title level={2}> 登录</Title>
                </Space>
            </div>
            <div>
                <Form labelCol={{ span: 6 }} wrapperCol={{ span: 16 }} initialValues={{ remember: true }} onFinish={onFinish} form={form}>
                    <Form.Item label="用户名" 
                    name="username" 
                    rules={[{ required: true, message: '请输入用户名' },
                        { type: 'string', min: 5, max: 20, message: '用户名长度为5-20位' },
                        { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名只能包含字母、数字、下划线' }
                        ]}>
                        <Input />
                    </Form.Item>
                    <Form.Item label="密码" name="password" rules={[{ required: true, message: '请输入密码' }]}>
                        <Input.Password />
                    </Form.Item>
                    <Form.Item name="remember" valuePropName="checked" wrapperCol={{ offset: 6, span: 16 }}>
                        <Checkbox>记住我</Checkbox>
                    </Form.Item>

                    <Form.Item wrapperCol={{ offset: 6, span: 16 }} style={{ textAlign: 'center' }}>
                        <Space>
                            <Button type="primary" htmlType="submit">登录</Button>
                            <Link to={REGISTER_PATHNAME}>注册新用户</Link>
                        </Space>
                    </Form.Item>
                </Form>
            </div>
        </div>
    )
}

export default Login