import React, { FC } from 'react'
import { useState } from 'react'
import {produce} from 'immer'

const ImmerDemo: FC = () => {
    const [userInfo,setUserInfo] = useState({name:'张三',age:18})
    const [list,setList] = useState(['x','y'])

    function changAge(){
        setUserInfo(
            produce(draft=>{
                draft.age = 20
                draft.name = '李四'
            })
        )
    }
    
    function updateList(){
        // setList([...list(,'z'])
        // setList(list.concat('z'))
        setList(
            produce(draft=>{
                draft.push('z')
            })
        )
    }

    return(
      <div>
        <h2>state 不可变数据</h2>
        {/* <div>{JSON.stringify(userInfo)}</div>
        <button onClick={changAge}>更新用户信息</button> */}
        <div>{JSON.stringify(list)}</div>
        <button onClick={updateList}>更新列表</button>
      </div>
    )
}

export default ImmerDemo