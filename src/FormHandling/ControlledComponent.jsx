import React, { Component } from 'react';

export default class ControlledComponent extends Component {
  constructor() {
    super();
    this.state = {
      firstname: '',
      lastname: '',
      review: ''
    };
  }

  // changeFirstName = (e) => {
  //   this.setState({ firstname: e.target.value });
  // };

  // changeLastName = (e) => {
  //   this.setState({ lastname: e.target.value });
  // };

  // changeReview = (e) => {
  //   this.setState({ review: e.target.value });
  // };

  handleInput = (e) =>{
    const {name , value} = e.target
    this.setState(
      {
      [name] : value,
    }
    )
  }
  handleSubmit = (e) => {
    e.preventDefault();  
    alert(`Welcome ${this.state.firstname} ${this.state.lastname}. Your review: ${this.state.review}`);
  };

  render() {
    return (
      <>
        <form onSubmit={this.handleSubmit}>
          First Name:
          <input
            type="text"
            className="border-2 border-solid border-black"
            value={this.state.firstname}
            onChange={this.handleInput}
            name='firstname'
          />
          <br />

          Last Name:
          <input
            type="text"
            className="border-2 border-solid border-black"
            value={this.state.lastname}
            onChange={this.handleInput}
            name='lastname'
          />
          <br />

          Write Feedback:
          <textarea
            className="border-2 border-solid border-black"
            value={this.state.review}
            onChange={this.handleInput}
            name='review'
          ></textarea>
          <br />

          <button>Submit Form</button>
        </form>
      </>
    );
  }
}
