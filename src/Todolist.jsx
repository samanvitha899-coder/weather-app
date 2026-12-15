import React, { Component } from "react";

class TodoList extends Component {
  constructor() {
    super();

    this.state = {
      task: "",
      tasks: []
    };
  }

  handleChange = (e) => {
    this.setState({
      task: e.target.value
    });
  };

  addTask = () => {
    if (this.state.task.trim() === "") {
      return;
    }

    const newTask = {
      text: this.state.task,
      completed: false
    };

    this.setState({
      tasks: [...this.state.tasks, newTask],
      task: ""
    });
  };

  deleteTask = (index) => {
    const newTasks = this.state.tasks.filter(
      (_, i) => i !== index
    );

    this.setState({
      tasks: newTasks
    });
  };

  toggleTask = (index) => {
    const newTasks = this.state.tasks.map((task, i) => {
      if (i === index) {
        return {
          ...task,
          completed: !task.completed
        };
      }

      return task;
    });

    this.setState({
      tasks: newTasks
    });
  };

  render() {
    return (
      <div>
        <h1>Todo List</h1>

        <input
          type="text"
          placeholder="Enter task"
          value={this.state.task}
          onChange={this.handleChange}
        />

        <button onClick={this.addTask}>
          Add
        </button>

        <ul>
          {this.state.tasks.map((task, index) => (
            <li key={index}>
              
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => this.toggleTask(index)}
              />

              <span
                style={{
                  textDecoration: task.completed
                    ? "line-through"
                    : "none"
                }}
              >
                {task.text}
              </span>

              <button
                onClick={() => this.deleteTask(index)}
              >
                Delete
              </button>

            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default TodoList;