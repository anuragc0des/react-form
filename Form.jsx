// import React from "react";
import { useState } from "react";
import Input from "./Input";
import Btn from "./Btn";
import UserMsg from "./UserMsg";

function Form() {
  const [msg, setMsg] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submittedMsg, setSubmittedMsg] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setMsg((prevMsg) => ({
      ...prevMsg,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedMsg(msg);
    setMsg({ name: "", email: "", message: "" });
  }

  return (
    <div className="form">
      <form onSubmit={handleSubmit}>
        <div className="input-div">
          <label>Name</label>
          <Input name="name" value={msg.name} onChange={handleChange} />
        </div>

        <div className="input-div">
          <label>Email</label>
          <Input name="email" value={msg.email} onChange={handleChange} />
        </div>

        <div className="input-div">
          <label>Message</label>
          <Input name="message" value={msg.message} onChange={handleChange} />
        </div>

        <Btn />

        {submittedMsg && <UserMsg msg={submittedMsg} />}
      </form>
    </div>
  );
}

export default Form;
