import React, { Component } from 'react';
class Even extends Component {
    constructor(props){
        super(props);
        this.state={
            val:""
        };
    }
    val=(event)=>{
            const value=event.target.value;
            if(value==="")
                this.setState({
                     val:""
            });
            else if(Number(value)%2===0)
                this.setState({
                      val:"even"
            });
            else
                this.setState({
                      val:"odd"
            });
    }
  render() {
    return (
      <div>
        <textarea row="4" onChange={this.val}></textarea>
        <p>{this.state.val}</p>
      </div>
    )
  }
}
export default Even;