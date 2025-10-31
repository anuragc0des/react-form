// import Form from "./Form";

function UserMsg(props) {
  return (
    <div className="user-msg">
      <p>{props.msg.name}</p>
      <p>{props.msg.email}</p>
      <p>{props.msg.message}</p>
    </div>
  );
}

export default UserMsg;
