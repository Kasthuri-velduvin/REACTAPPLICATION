import React,{useState}from 'react'

const Otp = () => {
    const[data,setdata]=useState("")
    //const handleotp=()=>{
       // clearTimeout()
        //alert(`OTP verified`)
   // }
    //setTimeout(()=>{
        //alert(`OTP expired`)
   // },8000)
  return (
    <div>
<input type="text" placeholder='enter the name' 
onBlur={()=>{console.log("This is not Focus input")}}
onFocus={()=>{console.log("Focus the input")}} 
value={data} 
onChange={(e)=>setdata(e.target.value)}></input> 
<p>{data}</p> 
{/*<button onClick={handleotp}>submit</button>   */} 
    </div>
  )
}

export default Otp
