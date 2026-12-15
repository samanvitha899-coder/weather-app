import React, { Component } from 'react';
class Count2 extends Component {
    constructor(props) {
        super(props)
        this.state = {
            count: 0
        }
    }
    increment(){
        this.setState({count:this.state.count+1})
    }
    decrement(){
        this.setState({count:this.state.count-1})
    }
    reset(){
        this.setState({count:0})
    }
  render() {
    return (
      <div>count:{this.state.count}<br></br>
      <button onClick={this.increment.bind(this)}>increment</button><br></br>
      <button onClick={this.decrement.bind(this)}>decrement</button><br></br>
      <button onClick={this.reset.bind(this)}>reset</button>
      </div>
    )
  }
}
export default Count2;