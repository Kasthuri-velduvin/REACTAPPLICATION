import React, { useEffect,useState } from 'react'
import style from'../First/Kas.module.css'

const Prim = () => {
    const[num,setNum]=useState(0);
    const[tog,setTog]=useState(false)
    useEffect(() => {//creation
       console.log("Initialisation Succesfull");
    }, [])
    useEffect(() => {//update
        if(num>0){
        console.log("Value Updated Successful")
        }
    }, [num])
    
    //useEffect(() => {
      //return () => {
     // }
    //}, ["Remove Successfully"])
    
  return (
    <body className={style.kasthuri}>
    <div>
        <h1>{num}</h1>
        {/*<input type="text" placeholder="enter"/>*/}
        <button onClick={()=>{setNum(num+1)}} >BUTTON</button>
        <button onClick={()=>setTog(!tog)}>{tog? "ON":"OFF"}</button>
      
    </div>
    </body>
  )
}

export default Prim
