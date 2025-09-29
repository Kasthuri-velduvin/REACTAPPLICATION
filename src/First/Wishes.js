import React from 'react'

//const Wishes = () => {
  //return (
    //<div>
      
    //</div>
  //)
//}

//export default Wishes

const Wishes=()=>{
    return(
        //<div>Wishes</div>
        <><h1><i>Kasthuri Velduvin</i></h1></>
    )
}
export default Wishes
const fs=require("fs");
const input=fs.readFileSync(0,"utf-8").trim().split("\n");
const name=input[0];
const mark=input[1];
