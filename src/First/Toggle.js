import React, {useState} from 'react'
//controlled component
const Toggle=()=>{
    const[toggle,setToggle]=useState(false);

    return (
      <div>
        <button onClick={()=>setToggle(!toggle)}>{toggle? "ON":"OFF"}</button>
        {toggle && <LifeCycle/>}
      </div>
    )
  
}
export default Toggle
