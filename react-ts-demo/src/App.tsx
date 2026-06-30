import React,{useState} from 'react';
import { ChangeEvent } from 'react'
import StateDemo from './StateDemo';
import StateDemo1 from './StateDemo1';
import List2 from './List2'
import ImmerDemo from './ImmerDemo'   
import StyledComponentDemo from './StyledComponentDemo'

function App() {
  const [text,setText] = useState<string>('hello')
  function handleChange(e: ChangeEvent<HTMLInputElement>){
    setText(e.target.value)
  }
  return(
    <>
    <h1>App Page</h1>
    <div>
      <input value={text} onChange={handleChange} />
      <button onClick={()=>console.log(text)}>打印</button>
      <button onClick={()=>setText('hello')}>重置</button>
    </div>
      {/* <StateDemo /> */}
      {/* <StateDemo1 /> */}
      {/* <List2 /> */}
      {/* <ImmerDemo /> */}
      {/* <StyledComponentDemo /> */}
    </>
  )
}

export default App;
