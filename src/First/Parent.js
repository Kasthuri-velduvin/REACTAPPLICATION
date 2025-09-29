import React from 'react'
import Child from './Child'

const Parent = () => {
   const handleParent=()=>{
alert(`this is Parent class`)
   }
   const handleChild=()=>{
    alert(`This is Child class`)
   }
  return (
    <div>
     <h1> This is Parent</h1> 
     <button onClick={handleParent}>Parent</button>
     <Child greet={handleChild} name="KasthuriVelduvin" age="20" mobile="2345"></Child>
    </div>

   
  )
}


export default Parent
