import React,{useState} from 'react'
import Countercontext from './Countercontext';
import Display from './Display';
import Increment from './Increment';
import Theme from './Theme'

const Provider = () => {
const [count,setCount]=useState(0);
const personname="Kasthurivelduvin";
const[col,setCol]=useState(false);

const handleIncrement=()=>{
    setCount(count+1);
}
const handleColor=()=>{
    setCol(!col)
    
}

  return (
   <Countercontext.Provider value={{count,handleIncrement,personname,col,handleColor}}>
<Display/>
<Increment/>
<Theme/>
   </Countercontext.Provider>
)
}

export default Provider
