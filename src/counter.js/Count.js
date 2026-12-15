import React, { Component } from 'react'
class Count extends Component {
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
      <div>count:{this.state.count}
      <button onclick={this.increment.bind(this)}>increment</button>
      <button onclick={this.decrement.bind(this)}>decrement</button>
      <button onclick={this.reset.bind(this)}>reset</button>
      </div>
    )
  }
}
export default Count