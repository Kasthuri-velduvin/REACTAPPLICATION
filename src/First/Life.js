import React from 'react'

const Life = () => {
    const text="Heloo kasthuri";
    const Speak=()=>{
        const voice=new SpeechSynthesisUtterance(text);
        //SpeechSynthesisUtterance(voice)
        window.speechSynthesis.speak(voice);
        
    }
  return (
    <div>
      <button onClick={Speak}>SPEAK</button>
    </div>
  )
}

export default Life
