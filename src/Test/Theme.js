import React,{useContext} from 'react'
import Countercontext from './Countercontext'
const Theme = () => {
 const{col}=useContext(Countercontext);
 const{handleCol}=useContext(Countercontext);

  return (
    <body style={{
        backgroundColor:col? 'black':'pink',
        color:col? 'white':'black'
    }}>
        <h1>{col? "Dark Mode":"Light Mode"}</h1>
        <button onClick={handleCol}>ChangeMode{col? "Dark":"Light"}</button>

    </body>
  )
}

export default Theme
