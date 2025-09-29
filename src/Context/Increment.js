import React,{useContext} from 'react'
import Countercontext from './Countercontext';
const Increment = () => {
  const {count} = useContext(Countercontext);
  const{handleIncrement}=useContext(Countercontext);
  return (
    <div>
    {count}
    <button onClick={handleIncrement}>Button</button>
    </div>
  )
}

export default Increment
