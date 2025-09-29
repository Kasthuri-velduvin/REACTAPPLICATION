import React,{useContext} from 'react'
import Countercontext from './Countercontext';


const Display = () => {
    const{count}=useContext(Countercontext);
    const{personname}=useContext(Countercontext)
  return (
    <div>
      <h1>Display data</h1>
      <h1>{count}</h1>
      <h1>{personname}</h1>
    </div>
  )
}

export default Display
