import React,{FC,useState} from 'react';

const Demo: FC=() =>{
    const [userInfo,setUserInfo] = useState({name:'张三',age:18})
    const [list,setList] = useState(['x','y'])

    function updateUserInfo(){
        setUserInfo({...userInfo,age:20})
    }

    function updateList(){
        // setList([...list(,'z'])
        setList(list.concat('z'))
    }
    return(
      <div>
        <h2>state 不可变数据</h2>
        <div>{JSON.stringify(userInfo)}</div>
        <button onClick={updateUserInfo}>更新用户信息</button>
        <div>{JSON.stringify(list)}</div>
        <button onClick={updateList}>更新列表</button>
      </div>
    )
  }

  export default Demo;