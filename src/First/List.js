import React from 'react'

const List = () => {
    const fruits=["Apple","Orange","Pineapple","Grapes"]
  return (
    <div>
      <ol type='A'>
        {
            fruits.map((value,index)=>(
               <li key={index}>{value}</li> 
            ))
        }
      </ol>
    </div>
  )
}

export default List
