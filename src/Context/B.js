import React,{useState} from 'react'

const A = () => {
    const[input,setInput]=useState("");
    const[update,setUpdate]=useState([]);
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(input!==" "){
    setUpdate([...update,input])
    setInput(" ");
    console.log(update)
}
        
    }
    const Remove=(value)=>{
   setUpdate(update.filter((item)=>item!==value))
    }
  return (
    <>
    <div>
        <form onSubmit={handleSubmit}>
        <input type="text" placeholder='enter' value={input}
          onChange={(e)=>setInput(e.target.value)}/>
        <button type='submit'>ADD</button>
        </form>
    </div>
    <div>
        <ol>
            {
                update.map((value,index)=>(
                   <li key={index}>{value}
                   <button onClick={()=>Remove(value)}>Remove</button></li>
                ))
            }
        </ol>
    </div>
    </>
  )
}

export default A
