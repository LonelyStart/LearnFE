import React, { FC, useState, useEffect } from 'react'
import { Space, Typography } from 'antd'
import { FormOutlined } from '@ant-design/icons'
import styles from './Logo.module.scss'
import { Link } from 'react-router-dom'
import useGetUserInfo from '../hooks/useGetUserInfo'
import { MANAGE_INDEX_PATHNAME } from '../router'

const { Title } = Typography

const Logo: FC = () => {
    const {username} = useGetUserInfo()


const [pathname, setPathname] = useState('/')
useEffect(() => {
    if (username) {
        setPathname(MANAGE_INDEX_PATHNAME)
    }
}, [username])
    return (
        <div className={styles.container}>
            <Link to={pathname} className={styles.link}>
                <Space align="center" size="middle">
                    <FormOutlined className={styles.icon} />
                    <Title level={3} className={styles.title}>
                        小慕问卷
                    </Title>
                </Space>
            </Link>
        </div>
    )
}

export default Logo