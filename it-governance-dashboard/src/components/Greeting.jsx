import React from "react";

const Greeting = (props) => {
  return (
    <div>
      <h1>Hello, {props.name}</h1>
    </div>
  );
};

export default Greeting;

const Greetings = ({ name }) => {
  return (
    <div>
      <h1>Hello, {name}</h1>
    </div>
  );
};
