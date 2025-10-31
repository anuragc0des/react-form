// import React from "react";

function Input(props) {
  return (
    <input
      type="text"
      name={props.name}
      onChange={props.onChange}
      value={props.value}
    />
  );
}

export default Input;
