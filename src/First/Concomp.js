import React,{useState} from 'react'

const Concomp = () => {
    const[user,setUser]=useState(" ");
    
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(!user){
            console.log("UserName is required");
        }
        else{
            console.log(user)
        }
        //alert(`Name:${user}`)
        //console.log(user)//comes in console
    }
  return (
    
    <form onSubmit={handleSubmit}>
        <div>
      <label>UserName: </label>
      <input type="text" placeholder="Enter The name: " value={user}
      onChange={(e)=>setUser(e.target.value)}></input>
      <button type="submit">SUBMIT</button>
      </div>
</form>
  )
}

export default Concomp
