import React,{useState} from 'react'

const Useinput = (name=" ") => {
    const[custom,setCustom]=useState(name);
    const handleChange=(e)=>{
        setCustom(e.target.custom);
    }
    const Reset=()=>{
        setCustom(name);
    }
  return (
    <div>
        data
        handleChange
        Reset
      
    </div>
  )
}

export default Useinput
