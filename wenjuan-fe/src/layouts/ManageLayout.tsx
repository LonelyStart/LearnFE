import React,{FC} from 'react'
import { Outlet, useNavigate,useLocation} from 'react-router-dom'
import styles from './ManageLayout.module.scss' //scss模块化
import {Button,Space,Divider,message} from 'antd'
import{PlusOutlined,BarsOutlined,StarOutlined,DeleteOutlined} from '@ant-design/icons'
import { useRequest } from 'ahooks'
import { createQuestionService } from '../services/question'


const ManageLayout: FC = () => {
    const nav = useNavigate()
    const {pathname} = useLocation()

    // const [loading, setLoading] = useState(false)
    // async function handleCreateQuestion() {
    //     setLoading(true)
    //     const data = await createQuestionService()
    //     const {id} = data||{}
    //     if(id){
    //         message.success('创建成功')
    //         nav(`/question/edit/${id}`)
    //     }else{
    //         message.error('创建失败')
    //     }
    //     setLoading(false)
    // }
    const {loading,error,run:handleCreateQuestion} = useRequest(createQuestionService,{
        manual: true,
        onSuccess(result) {
            nav(`/question/edit/${result.id}`)
            message.success('创建成功')
        },
    })

    return(
        <>
        <div className={styles.container}>
            <div className={styles.left}>
                <Space direction='vertical'>
                <Button type="primary" size='large' icon={<PlusOutlined />} onClick={handleCreateQuestion} disabled={loading}>
                创建问卷
                </Button>
                <Divider style={{borderTop: 'transparent'}} />
                <Button type={pathname.startsWith('/manage/list') ? 'default' : 'text'} size='large' icon={<BarsOutlined />} onClick={()=>nav('/manage/list')}>
                    我的问卷
                </Button>
                <Button type={pathname.startsWith('/manage/star') ? 'default' : 'text'} size='large' icon={<StarOutlined />} onClick={()=>nav('/manage/star')}>
                    星标问卷
                </Button>
                <Button type={pathname.startsWith('/manage/trash') ? 'default' : 'text'} size='large' icon={<DeleteOutlined />} onClick={()=>nav('/manage/trash')}>
                    回收站
                </Button>
                </Space>
            </div>
            <div className={styles.right}>
            <Outlet />
            </div>
        </div>
        </>
    )
}

export default ManageLayout