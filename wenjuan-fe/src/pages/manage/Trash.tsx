import React, { FC, useState } from 'react'
import { Typography, Empty, Table, Tag, Space, Button,Modal,message,Spin} from 'antd'
import { useTitle,useRequest } from 'ahooks'
import { ExclamationCircleOutlined } from '@ant-design/icons'
import ListSearch from '../../components/ListSearch'
import ListPage from '../../components/ListPage'
import useLoadQuestionListData from '../../hooks/useLoadQuestionListData'
import styles from './common.module.scss'
import { updateQuestionService, deleteQuestionService } from '../../services/question'

const { Title } = Typography
const { confirm } = Modal



const tableColumns = [
    {
        title: '标题',
        dataIndex: 'title',
        key: 'title',
    },
    {
        title: '是否发布',
        dataIndex: 'isPublished',
        key: 'isPublished',
        render: (isPublished: boolean) => {
            return isPublished ? <Tag color="processing">已发布</Tag> : <Tag>未发布</Tag>
        }
    },
    {
        title: '答卷',
        dataIndex: 'answerCount',
        key: 'answerCount',
    },
    {
        title: '创建时间',
        dataIndex: 'createdAt',
        key: 'createdAt',
    },
]

const Trash: FC = () => {
    useTitle('小慕问卷-回收站')
    const { data = {}, loading, refresh } = useLoadQuestionListData({ isDeleted: true })
    const { list = [], total = 0 } = data || {}

    //恢复选中的id
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    //恢复
    const {run: recover} = useRequest(async () => {
        for await (const id of selectedIds) {
            await updateQuestionService(id, { isDeleted: false })
        }
    },{
        manual: true,
        debounceWait: 500,//防抖500ms
        onSuccess() {
            message.success('恢复成功')
            refresh()
            setSelectedIds([])
        }
    })

//删除
const {run: deleteQuestion} = useRequest(async () => {
    const data = await deleteQuestionService(selectedIds)
    return data
},{
    manual: true,
    onSuccess() {
        message.success('删除成功')
        refresh()
        setSelectedIds([])
    }
})
    function del() {
        confirm({
            title: '确定彻底删除该问卷？',
            icon: <ExclamationCircleOutlined />,
            content: '删除后将无法找回',
            onOk: deleteQuestion
        })
    }
    const TableElem =//把jsx片段定义成一个变量
        <>
            <div><Space style={{marginBottom: '16px'}}>
                <Button type='primary' disabled={selectedIds.length === 0} onClick={recover}>
                    恢复
                </Button>
                <Button danger disabled={selectedIds.length === 0} onClick={del}>
                    彻底删除
                </Button>
            </Space> </div>
            <Table
                dataSource={list}
                columns={tableColumns}
                pagination={false}
                rowKey={(q: any) => q._id}
                rowSelection={{
                    type: 'checkbox',
                    onChange: selectdRowKeys => setSelectedIds(selectdRowKeys as string[]),
                }} />

        </>

    return (
        <>
            <div className={styles.header}>
                <div className={styles.left}><Title level={3}>回收站</Title></div>
                <div className={styles.right}><ListSearch /></div>
            </div>
            <div className={styles.content}>
                {loading && (
                    <div style={{ textAlign: 'center' }}>
                        <Spin />
                    </div>
                )}
                {!loading && list.length === 0 && <Empty description="暂无数据" />}
                {!loading && list.length > 0 && TableElem}
            </div>
            <div className={styles.footer}>
                <ListPage total={total} />
            </div>
        </>
    );
};

export default Trash;