import React, { Component } from 'react';
class Show extends Component {
    constructor(props){
        super(props);
        this.state={
            message:""
        }
    }
    show=()=>{
        this.setState({
            message:"hello react"
        });
    };
    hide=()=>{
        this.setState({
            message:""
        });
    };
  render() {
    return (
      <div>
        <p>{this.state.message}</p>
        <button onClick={this.show}>show</button>
        <button onClick={this.hide}>hide</button>
      </div>
    )
  }
}
export default Show;