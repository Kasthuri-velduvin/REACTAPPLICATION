import React from 'react'
//ternary operation:
const Dbe = () => {
    let age=16;
    let check=true;
  return (
    <div>
      <h1>
        {age>18? "eligible":"Not eligible"}
        {check && <p>This is true condition</p>}{/* as this is simple condition check no need of paranthesis */}

      </h1>
    </div>
  )
}

export default Dbe
