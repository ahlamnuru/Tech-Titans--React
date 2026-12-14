import { useState } from "react";

function App() {
  const [roomId, setRoomId] = useState("general");

  return (
    <div>
      <h1>Chat Application</h1>

      <button onClick={() => setRoomId("general")}>General</button>
      <button onClick={() => setRoomId("travel")}>Travel</button>
      <button onClick={() => setRoomId("Music")}>Music</button>

      <ChatRoom roomId={roomId} />
    </div>
  );
}

function ChatRoom({ roomId }) {
  return <h1>welcome to the {roomId} room!</h1>;
}
