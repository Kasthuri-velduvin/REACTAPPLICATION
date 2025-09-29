import React,{useState} from 'react'

const Flaw = () => {
    const[user,setUser]=useState(" ");
    const[error,setError]=useState(" ");
        
        const handleSubmit=(e)=>{
            e.preventDefault()
            if(!user){
                setError("UserName is required");
            }
            else{
                setError(" ")
                console.log(user);
            }
        }
  return (
    <form onSubmit={handleSubmit}>
        <div>
      <label>UserName: </label>
      <input type="text" placeholder="Enter The name: " value={user}
      onChange={(e)=>setUser(e.target.value)}></input>
      {error && <p style={{color :"red"}}>{error}</p>}
      <button type="submit">SUBMIT</button>
      </div>
</form>
  )
}

export default Flaw
