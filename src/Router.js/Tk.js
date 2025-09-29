import React,{useReducer} from 'react'
const reducer=(state,action)=>{
    switch(action.type){
        case "Sun":
            return "SUNDAY";
        case "Mon":
            return "MONDAY";
        case "tue":
            return "TUESDAY";
        case "Wed":
            return "WEDNESDAY";
        case "Thu":
            return "THURSDAY";
        case "Fri":
            return "FRIDAY";
        case "Sat":
            return "SATURDAY";
        default:
        return state;

    
    }
}

const Tk = () => {
    const[state,dispatch]=useReducer(reducer,"day")
  return (
    <div style={{textAlign: 'center'}}>
        {state}<br></br>
        <button onClick={()=>dispatch({type:"Sun"})}>SUNDAY</button><br></br>
        <button onClick={()=>dispatch({type:"Mon"})}>MONDAY</button><br></br>
        <button onClick={()=>dispatch({type:"tue"})}>TUESDAY</button><br></br>
        <button onClick={()=>dispatch({type:"Wed"})}>WEDNESDAY</button><br></br>
        <button onClick={()=>dispatch({type:"Thu"})}>THURSDAY</button><br></br>
        <button onClick={()=>dispatch({type:"Fri"})}>FRIDAY</button><br></br>
        <button onClick={()=>dispatch({type:"Sat"})}>SATURDAY</button><br></br>
    </div>
  )
}

export default Tk
