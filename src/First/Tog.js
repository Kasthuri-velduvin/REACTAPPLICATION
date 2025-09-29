import React,{useState} from 'react'

const Tog = () => {
    const[toggle,setToggle]=useState(true);
  return (
    <div>
        <button onClick={()=>setToggle(!toggle)}>{toggle ? "show":"hide"}</button>
      {toggle && <count/>} 
    </div>
  )
}

export default Tog
