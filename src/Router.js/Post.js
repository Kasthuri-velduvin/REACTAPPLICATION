import React,{useState} from 'react'
    import axios from 'axios'
const Post = () => {
    const [inp,setInp] = useState("")
    const [arr,setArr] = useState([])
  const  handleget = () =>{
 axios.get("https://jsonplaceholder.typicode.com/users").then((result)=>{
    // console.log(result.data)
    setArr([...result.data])

    // console.log(result.data[0].name)
 }).catch((failed)=>{
console.log(failed)
 })
  }
  
  const handlepost = () =>{
axios.post("https://jsonplaceholder.typicode.com/users").then((result)=>{
    setArr([...arr,{name:inp,email:`${inp}@gmail.com`}])
    setInp("")
    }).catch((failed)=>{
console.log(failed)
  })}

  return (
    <div>
        <button onClick={handleget}>GET</button>
        <input  type='text' value = {inp} onChange={(e)=>setInp(e.target.value)}/>
        <button onClick={handlepost}>POST</button>
          <button onClick={handlepost}>POST</button>
        <div  style={{display:'flex',justifyContent:'space-around'}}>
     <ul type='square'>

{
    arr.map((value,index)=>(
<li key={index}>{value.name}</li>
    ))
}
        </ul>
         <ul type='square'>
{
    arr.map((value,index)=>(
<li key={index}>{value.email}</li>
    ))
}
        </ul>
        </div>
        
    </div>
  )
}

export default Post