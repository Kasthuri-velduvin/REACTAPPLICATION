import React, { Component } from 'react'
//you can update a state variable in parent class using inheritance concept and print it in browser using object literal concept
export class Kas extends Component {
    constructor(data){
        super(data);
        this.data={
            count:100 //intialised here
        }
    }
  render() {
    return (
      <div>
        <h1><b>Anusuya Velduvin</b></h1>
        <h2>{this.data.count}</h2>{/*called here*/}
      </div>
    )
  }
}

export default Kas
