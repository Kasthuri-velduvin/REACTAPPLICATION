import React, { Component } from 'react'

export class Dom extends Component {
    constructor(){
        super();
        this.state={
            count:0 //intialised here
        }
    }
    componentDidMount(){
        console.log("React Component Initialised");
    }
    componentDidUpdate(){
        console.log(`state Value updated`)
    }
  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>
        <button onClick={()=>this.setState({count:this.state.count+1})}>INCREMENT</button>
      </div>
    )
  }
}

export default Dom
