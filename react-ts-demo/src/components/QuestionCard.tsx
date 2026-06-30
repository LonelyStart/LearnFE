import React, { FC } from 'react'
import classNames from 'classnames'
// import './QuestionCard.css'
import styles from './QuestionCard.module.scss'

type PropsType = {
  id: string
  title: string
  isPublished: boolean
  deleteQuestion?: (id: string) => void
  publishQuestion?: (id: string) => void
}

const QuestionCard: FC<PropsType> = props => {
  const { id, title, isPublished, deleteQuestion, publishQuestion } = props

//   const itemClassName = isPublished ? 'list-item published' : 'list-item'

// const itemClassName = classNames({
//     'list-item': true,
//     published: isPublished
// })

const listItemClass=styles['list-item']
const publishedClass=styles.published
const itemClassName=classNames({
    [listItemClass]:true,
    [publishedClass]:isPublished
})

  function publish(id: string) {
    publishQuestion && publishQuestion(id)
  }

  function del(id: string) {
    deleteQuestion && deleteQuestion(id)
  }

  return (
    <div className={itemClassName}>
      <strong>{title}</strong>
      &nbsp;
      {isPublished ? <span className={styles['published-span']}>已发布</span> : <span>未发布</span>}
      &nbsp;
      <button
        onClick={() => {
          publish(id)
        }}
      >
        发布问卷
      </button>
      &nbsp;
      <button
        onClick={() => {
          del(id)
        }}
      >
        删除问卷
      </button>
    </div>
  )
}

export default QuestionCard
