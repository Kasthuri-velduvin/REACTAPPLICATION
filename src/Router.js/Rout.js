import React,{useReducer} from 'react'
const reducer=(state,action)=>{
    switch(action.type){
    case "Increment":
    return state+1;
    case "Decrement":
        return state-1;
    case "Reset":
        return 0;
    default:
        return state;
    }
    
}
const Rout = () => {
    const[state,dispatch]=useReducer(reducer,0);

  return (
    <div>
        <h1>{state}</h1>
      <button type="button" onClick={()=>dispatch({type:"Increment"})}>Increment</button>
      <button type="button"onClick={()=>dispatch({type:"Decrement"})}>Decrement</button>
      <button type="button"onClick={()=>dispatch({type:"Reset"})}>Reset</button>
    </div>
  )
}
export default Rout
