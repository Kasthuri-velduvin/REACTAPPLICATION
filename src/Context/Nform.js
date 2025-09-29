import React from 'react'
import Useinput from './Useinput'

const Nform = () => {
    const user=Useinput("")
  const password=Useinput("")
  const  handleSubmit=()=>{
        alert("reg is successful")
    }
  return (
    
    <div>
      <form onSubmit={handleSubmit}>
      <label htmlFor='user'>User</label>
      <input type='text' value={user.data} onChange={user.handleSubmit}/>
<label htmlFor='password'>Code</label>
<button type="submit">SUBMIT</button>
<input type='text' value={password.data} onChange={password.handleSubmit}/>
     </form>
      <button type="button" onClick={()=>{Useinput.user.Reset();Useinput.password.Reset()}}>Reset</button>
    </div>
    
  )
}

export default Nform
