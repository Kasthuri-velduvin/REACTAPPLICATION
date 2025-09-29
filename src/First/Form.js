import React,{useState}from 'react'
import '../First/Ex.css';

const Form = () => {
  //const user=useInput("")
  //const password=useInput("")

    const[name,setName]=useState()
      const[pass,setPass]=useState()
      const handleSubmit=()=>(
        alert(`Name:${name}
            PassWord:${pass}`)
      )
  return (
    <body id='kasthuri'>
    <form onSubmit={handleSubmit}>
        <div >
            <label htmlFor='name'>username: </label><br></br>
            <input type="text" placeholder="enter username" value={name} 
onChange={(e)=>setName(e.target.value)}/><br></br>
<label htmlFor='pass'>Password: </label><br></br>
<input type="text" placeholder="Enter password" value={pass} 
onChange={(e)=>setPass(e.target.value)}/><br></br><br></br>
<button type="submit">Submit</button>
        </div>
    </form>
    </body>
  )
}

export default Form
//important question
