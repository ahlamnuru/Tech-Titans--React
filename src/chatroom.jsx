import { useState, useEffect } from "react";
import { createConnection } from "./chat";

function ChatRoom({ roomId }) {
  useEffect(() => {
    const connection = createConnection("https://localhost:3000", roomId);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]);

  return <h1>welcome to room {roomId}</h1>;
}

export default function App() {
  const [roomId, setRoomId] = useState("general");
  const [show, setShow] = useState(false);
  return (
    <>
    <label>
      Choose the chat room: {''}
      <select
      value={roomId}
      onChange={e => setRoomId(e.target.value)}>
        <option value="general">general</option>
        <option value="tarvel">travel</option>
        <option value="music">music</option> 
      </select>
    </label>
     <button onclick= {() => setShow(!show)}>
      {show ? 'close' : 'open'} 
    </button>
    {show && <hr />}
    {show && <ChatRoom roomId={roomId} />}    
    </>
  )
}
