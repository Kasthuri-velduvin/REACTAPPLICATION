import React,{useState} from 'react'

const Ask = () => {
    const[name,setName]=useState("");
        const[pass,setPass]=useState("");
        const[message,setMessage]=useState("");
        const mail="KatKas@gmail.com";
         const password="292005Kas";
    const handleError=(e)=>{
        e.preventDefault()
        setMessage("Loading")
         if(mail===(name) && password===(pass)){
            setTimeout(()=>{
                setMessage("Login Success");
            },3000)
            alert(`Welcome`)
         }
        else{
            setTimeout(()=>{
                setMessage("Login Failed");
            },3000)
           alert(`sorry`)
         }        
    }
  return (
    <div>
        <form onSubmit={handleError}>
            <label>username: </label><br></br>
            <input type="text" placeholder="enter name" value={name}onChange={(e)=>setName(e.target.value)}/><br></br>
            <label>passWord: </label><br></br>
            <input type="text"placeholder="enter password" value={pass}onChange={(e)=>setPass(e.target.value)}/><br></br>
         <button type='submit'>SUBMIT</button>
         {message && <p style={{color:"red"}}>{message}</p>}
        </form>
      
    </div>
  )
}

export default Ask
