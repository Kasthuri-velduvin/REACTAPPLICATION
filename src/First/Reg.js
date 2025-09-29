import React,{useState} from 'react'

const Reg = () => {
    const[mail,setMail]=useState("");
    const[pass,setPass]=useState("");
    const[merror,setMerror]=useState("");
    const[perror,setPerror]=useState("");
    const emailcheck = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const[message,setMessage]=useState("")
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(!mail && !pass){
            setMessage("please fill the form")
        }
        else if(!emailcheck.test(mail)){
            setMerror("Email ID invalid")
        }
        else if(pass.length<=6){
            setPerror("Pasword must conatain minimum 6 characters")
        }
        else{
            setMessage(" ")
            setMerror(" ")
            setPerror(" ")
            alert(`Registered Successfully: ${mail} and ${pass}`);
        }
    }

  return (
    <>
    <body style={{backgroundColor:"aqua"}}>
    <center><form onSubmit={handleSubmit}>
    <div style={{backgroundColor:"beige"}}>
        <label>UserName: </label> <br></br>
        <input type="text" placeholder="Enter your Name" value={mail} 
             onChange={(e)=>setMail(e.target.value)}/>
             {merror && <p style={{color :"red"}}>{merror}</p>}<br></br>
        <label>Password: </label><br></br>
        <input type="text" placeholder="Enter your Password" value={pass} 
             onChange={(e)=>setPass(e.target.value)}/>
         {perror && <p style={{color  :"red"}}>{perror}</p>}<br></br>

         {message &&<p style={{color :"blue"}}>{message}</p>}
         <button type='submit'>Submit</button>

    </div>
    </form></center>
    </body>
    </>
  )
}

export default Reg
