import React,{useRef,useState} from 'react'

const Timer = () => {
    const[second,setSecond]=useState(0);
    const[mil,setMil]=useState(0)
    const[hou,setHou]=useState(0);

    const InputRef=useRef(null);
    const startTime=()=>{
    InputRef.current=setInterval(()=>{
        setSecond((current)=>current+1);
    },1000);
    InputRef.current=setInterval(()=>{
        setMil((current)=>current+1);
    },60000);
    InputRef.current=setInterval(()=>{
        setHou((current)=>current+1);
    },36000000);
    }
    const stopTime=()=>{
        console.log("........");
       clearInterval(InputRef.current);
       clearInterval(InputRef.current);clearInterval(InputRef.current);

     
    }
    const resetTime=()=>{
        setSecond(0);


    }


  return (
    <><style>
        {`
        .container{
        background-color:aqua;
        text-align:center;
        padding:10px;

        }

        `}
    </style>
    <div className="container">
        <h1>{mil}:{hou}:{second}<br></br></h1>
        <button onClick={startTime}>START TIME</button><br></br>
        <button onClick={stopTime}>STOP TIME</button><br></br>
        <button onClick={resetTime}>RESET TIME</button><br></br>
      
    </div>
    </>
  )
}

export default Timer
