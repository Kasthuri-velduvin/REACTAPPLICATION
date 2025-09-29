import React,{useState} from 'react'

const Count = () => {
   const[state,setState]=useState(0);
    const[name,setName]=useState("kas")
    const[on,setOn]=useState(false)
    const changeName=()=>{
       setName("kasthuriVelduvin")
    }
    const handleIncrement=()=>{
       setState(state+1)
    }
      return (
    <div style={{backgroundColor:"beige",textAlign:"center"}}>
      <h1>
        {state}<br></br>
        <button onClick={handleIncrement}>Increment</button>
      </h1>
      <h1>
        {name}<br></br>
        <button onClick={changeName}>changename</button>
      </h1>
      <h1>
        {on}<br></br>
        <button onClick={()=>setOn((!on)? "ON":"OFF")}>Switch</button>
      </h1>
    </div>
  )
}

export default Count
