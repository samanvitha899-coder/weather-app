import React, { Component } from 'react';
class Type extends Component {
    constructor(props){
        super(props);
        this.state={
            count:0
        };
        this.character=this.character.bind(this);
    }
    character=(event)=>{
        this.setState({
             count:event.target.value.length
        });
    };
  render() {
    return (
      <div>
        <p>characters:{this.state.count}</p>
        <textarea rows="10" onChange={this.character}></textarea>
      </div>
    )
  }
}

export default Type;