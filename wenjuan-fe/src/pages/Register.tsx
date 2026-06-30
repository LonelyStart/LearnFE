import React, { FC } from 'react'
import { Typography, Space, Form, Input, Button, message } from 'antd'
import { UserAddOutlined } from '@ant-design/icons'
import { Link, useNavigate } from 'react-router-dom'
import { LOGIN_PATHNAME } from '../router'
import { useRequest } from 'ahooks'
import { registerService } from '../services/user'
import styles from './Register.module.scss'

const { Title } = Typography

const Register: FC = () => {
    const nav = useNavigate()
const {run} = useRequest(async (values: any) => {
    const {username, password, confirmPassword, nickname} = values
    await registerService(username, password, nickname)
},{
    manual: true,
    onSuccess() {
        message.success('注册成功')
        nav(LOGIN_PATHNAME)
    }
})

    function onFinish(values: any) {
        run(values)
    }

    return (
        <div className={styles.container}>
            <div>
                <Space>
                    <Title level={2}><UserAddOutlined /> </Title>
                    <Title level={2}> 注册新用户</Title>
                </Space>

            </div>
            <div>
                <Form
                    labelCol={{ span: 6 }}
                    wrapperCol={{ span: 16 }}
                    onFinish={onFinish}
                >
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
                    <Form.Item label="确认密码"
                        name="confirmPassword"
                        dependencies={['password']}//监听password的变化
                        rules={[{ required: true, message: '请输入密码' },
                        ({ getFieldValue }) => ({
                            validator(_, value) {
                                if (!value || getFieldValue('password') === value) {
                                    return Promise.resolve()
                                }
                                return Promise.reject(new Error('两次密码不一致'))
                            }
                        })
                        ]}>
                        <Input.Password />
                    </Form.Item>
                    <Form.Item label="昵称" name="nickname">
                        <Input />
                    </Form.Item>
                    <Form.Item labelCol={{ span: 0 }} wrapperCol={{ span: 24 }} style={{ textAlign: 'center' }}>
                        <Space>
                            <Button type="primary" htmlType="submit">注册</Button>
                            <Link to={LOGIN_PATHNAME}>已有账户，登录</Link>
                        </Space>
                    </Form.Item>
                </Form>
            </div>
        </div>
    )
}

export default Register