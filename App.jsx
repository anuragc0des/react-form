// import { useState } from "react";
// import React from "react";
import "./App.css";
import "./index.css";
import Form from "./components/Form";
import UserMsg from "./components/UserMsg";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <div className="container">
      <Form />
      <UserMsg />
    </div>
  );
}

export default App;
