import React,{useRef} from 'react'

const Uncon = () => {
    const InputRef=useRef(null);
    const PassRef=useRef(null);
    const handlesubmit=()=>{
        alert(`${InputRef.current.value} and ${PassRef.current.value}`)
    }
      return (
        <form onSubmit={handlesubmit}>
    <div>
      
        <label htmlFor='name'>username: </label>
            <input type="text" ref={InputRef} id='email' placeholder="enter username"></input>
        <label htmlFor='Pass'>Password: </label>
             <input type="text" ref={PassRef} id='pass' placeholder="enter password"></input>
             <button type="submit">SUBMIT</button>
      
    </div>
    </form>
  )
}

export default Uncon
