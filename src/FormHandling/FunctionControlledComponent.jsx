import React, { useState } from 'react';

const FunctionControlledComponent = () => {
  const [firstname, setFirstName] = useState('');
  const [lastname, setLastName] = useState('');
  const [review, setReview] = useState('');

  const call = (e) => {
    e.preventDefault(); 
    alert(`Welcome ${firstname} ${lastname}. Your review: ${review}`);
  };

  return (
    <>
      <form onSubmit={call}>
        First Name:
        <input
          type="text"
          className="border-2 border-solid border-black"
          value={firstname}
          onChange={(event) => setFirstName(event.target.value)}
        />
        <br />

        Last Name:
        <input
          type="text"
          className="border-2 border-solid border-black"
          value={lastname}
          onChange={(event) => setLastName(event.target.value)}
        />
        <br />

        Write Feedback:
        <textarea
          className="border-2 border-solid border-black"
          value={review}
          onChange={(event) => setReview(event.target.value)}
        ></textarea>
        <br />

        <button>Submit Form</button>
      </form>
    </>
  );
};

export default FunctionControlledComponent;
