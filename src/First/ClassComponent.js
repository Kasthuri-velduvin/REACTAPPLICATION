import React,{Component} from 'react'
//CLASS BASED COUNT INCREMENT:
export class ClassComponent extends Component {

    constructor(){
        super();
        this.state={
            count:0
            
        }
    }
    handleIncrement=()=>{
        this.setState({count:this.state.count+1});
    }
    handleDecrement=()=>{
        this.setState({count:this.state.count-1});
    }
  render() {
    return (
      <div>
<h1>This is the count's value: {this.state.count}</h1>
    <button onClick={this.handleIncrement} >INCREMENT</button>
    <h1>
        This is the count's value in decrement: {this.state.count}
    </h1>
    <button onClick={this.handleDecrement}>DECREMENT</button>
      </div>
    )
  }
}

export default ClassComponent
