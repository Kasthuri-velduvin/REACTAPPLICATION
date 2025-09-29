import React,{useState} from 'react'
import Countercontext from './Countercontext'
import Theme from './Theme'
const Provide = () => {
    const[col,setCol]=useState(false)
    
    const handleCol=()=>{
        setCol(!col);
    }
  return (
    <Countercontext.Provider value={{col,handleCol}}>
    <Theme/>
    </Countercontext.Provider>
  )
}

export default Provide
