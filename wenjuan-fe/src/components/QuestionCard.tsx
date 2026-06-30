import React, { FC, useState } from 'react'
import styles from './QuestionCard.module.scss' //scss模块化
import { Button, Space, Divider, Tag, Popconfirm, Modal, message } from 'antd'
import { EditOutlined, LineChartOutlined, StarOutlined, CopyOutlined, DeleteOutlined, ExclamationCircleOutlined } from '@ant-design/icons'
import { useNavigate, Link } from 'react-router-dom'
import { useRequest } from 'ahooks'
import { updateQuestionService, duplicateQuestionService } from '../services/question'

const { confirm } = Modal

type PropsType = {
    _id: string
    title: string
    isPublished: boolean
    isStar: boolean
    answerCount: number
    createdAt: string
}

const QuestionCard: FC<PropsType> = (props) => {
    const { _id, title, isPublished, isStar, answerCount, createdAt } = props
    const nav = useNavigate()

    //修改标星
    const [isStarState, setIsStarState] = useState(isStar)
    const { loading:changeStarLoading, run: changeStar } = useRequest(async () =>await updateQuestionService(_id, { isStar: !isStarState }), {
        manual: true,
        onSuccess() {
            setIsStarState(!isStarState)
            message.success('已更新')
        }
    })

    // function duplicate() {
    //     message.success('复制成功')
    // }

    const { loading:duplicateLoading, run: duplicate } = useRequest(
        async () =>{
            const data = await duplicateQuestionService(_id)
            return data
        }, 
        {
        manual: true,
        onSuccess(result) {
            message.success('复制成功')
            nav(`/question/edit/${result.id}`)
        }
    })

    const [isDeletedState, setIsDeletedState] = useState(false)
    const {loading:deleteLoading,run: deleteQuestion} = useRequest(async () => {
        const data = await updateQuestionService(_id, { isDeleted: true })
        return data
    },{
        manual: true,
        onSuccess() {
            message.success('删除成功')
            setIsDeletedState(true)
        }
    })



    function del() {
        confirm({
            title: '确定删除该问卷？',
            icon: <ExclamationCircleOutlined />,
            onOk: deleteQuestion
        })
    }

    //已经删除的问卷不在渲染卡片
    if (isDeletedState) return null

    return (
        <>
            <div className={styles.container}>
                <div className={styles.title}>
                    <div className={styles.left}>
                        <Link to={isPublished ? `/question/stat/${_id}` : `/question/edit/${_id}`}>
                            <Space>
                                {isStarState && <StarOutlined style={{ color: '#faad14' }} />}
                                {title}
                            </Space>
                        </Link>
                    </div>
                    <div className={styles.right}>
                        <Space>
                            {isPublished ? <Tag color="processing">已发布</Tag> : <Tag>未发布</Tag>}
                            <span className={styles.answerCount}>答卷：{answerCount}</span>
                            <span className={styles.createdAt}>{createdAt}</span>
                        </Space>
                    </div>
                </div>
                <Divider style={{ marginTop: '12px' }} />
                <div className={styles['button-container']}>
                    <div className={styles.left}>
                        <Space>
                            <Button icon={<EditOutlined />} type="text" size="small" onClick={() => nav(`/question/edit/${_id}`)}>编辑问卷</Button>
                            <Button icon={<LineChartOutlined />} type="text" size="small" onClick={() => nav(`/question/stat/${_id}`)} disabled={!isPublished}>数据统计</Button>

                        </Space>
                    </div>
                    <div className={styles.right}>
                        <Space>
                            <Button icon={<StarOutlined />} type="text" size="small" onClick={changeStar} disabled={changeStarLoading}>{isStarState ? '取消标星' : '标星'}</Button>
                            <Popconfirm title="确定复制该问卷？" okText="复制" cancelText="取消" onConfirm={duplicate}>
                                <Button icon={<CopyOutlined />} type="text" size="small" disabled={duplicateLoading}>复制</Button>
                            </Popconfirm>
                            <Button icon={<DeleteOutlined />} type="text" size="small" onClick={del} disabled={deleteLoading}>删除</Button>
                        </Space>
                    </div>
                </div>
            </div>
        </>
    )
}

export default QuestionCard