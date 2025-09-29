import React,{useState} from 'react'

const Pra = () => {
    const[user,setUser]=useState("");
    const[error,setError]=useState("");
    const handleError=(e)=>{
        e.preventDefault()
        if(!user){
            
            setError("No username")
        }
        else{
            setError("");
            console.log(user);

        }
    }
      return (
        <form onSubmit={handleError}>
            <div>
      
            <label>
                USERNAME: 
            </label>
            <input type="text" placeholder="enterName" 
            onChange={(e)=>setUser(e.target.value)}/>
            {error && <p style={{color:'red'}}>{error}</p>}
            <button type='submit'>SUBMIT</button>
      
    </div>
    </form>
  )
}

export default Pra
