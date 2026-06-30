import React, { FC, useEffect, useState } from 'react'
import QuestionCard from './components/QuestionCard'
import {produce} from 'immer'

const List2: FC = () => {
useEffect(()=>{
    console.log('加载Ajax网络请求')
    return ()=>{
        console.log('组件销毁')
    }
},[])

  const [questionList, setQuestionList] = useState([
    { id: 'q1', title: '问卷1', isPublished: false },
    { id: 'q2', title: '问卷2', isPublished: true },
    { id: 'q3', title: '问卷3', isPublished: false },
    { id: 'q4', title: '问卷4', isPublished: true },
  ])

  function add() {
    const r = Math.random().toString().slice(-3)
    // setQuestionList(
    //   questionList.concat({//新增使用concat()
    //     id: 'q' + r,
    //     title: '问卷' + r,
    //     isPublished: false,
    //   })
    // )
    setQuestionList(//immer的方式
      produce(draft=>{
        draft.push({
          id: 'q' + r,
          title: '问卷' + r,
          isPublished: false,
        })
      })
    )
  }

//   function deleteQuestion(id: string) {
//     setQuestionList(questionList.filter(q => q.id !== id))//删除使用filter()
//   }
function deleteQuestion(id: string) {
    setQuestionList(
      produce(draft => {
        const index = draft.findIndex(q => q.id === id)
        if (index !== -1) draft.splice(index, 1)
      })
    )
  }

//   function publishQuestion(id: string) {
//     setQuestionList(
//       questionList.map(q => (q.id === id ? { ...q, isPublished: true } : q))//修改使用map()
//     )
//   }
function publishQuestion(id: string) {
    setQuestionList(
      produce(draft => {
        const question = draft.find(q => q.id === id)
        if (question) question.isPublished = true
      })
    )
  }

  return (
    <div>
      <h1>问卷列表2</h1>
      <div>
        {questionList.map(question => {
          const { id, title, isPublished } = question
          return (
            <QuestionCard
              key={id}
              id={id}
              title={title}
              isPublished={isPublished}
              deleteQuestion={deleteQuestion}
              publishQuestion={publishQuestion}
            />
          )
        })}
      </div>
      <div>
        <button onClick={add}>新增问卷</button>
      </div>
    </div>
  )
}

export default List2
