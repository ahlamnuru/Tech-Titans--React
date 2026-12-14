// import { createConnection } from "mongoose";
// import { useState } from "react";

// function App() {
//   const [roomId, setRoomId] = useState("general");

//   return (
//     <div>
//       <h1>Chat Application</h1>

//       <button onClick={() => setRoomId("general")}>General</button>
//       <button onClick={() => setRoomId("travel")}>Travel</button>
//       <button onClick={() => setRoomId("Music")}>Music</button>

//       <ChatRoom roomId={roomId} />
//     </div>
//   );
// }

// function ChatRoom({ roomId }) {
//   return <h1>welcome to the {roomId} room!</h1>;
// }

// export default App;

// import { useEffect } from "react";

// function ChatRoom({ roomId }) {
//   useEffect(() => {
//     const connection = createConnection("https://localhost:3000", roomId);
//     connection.connect();

//     return () => {
//       connection.disconnect();
//     };
//   }, [roomId]);

//   return <h1>welcome to the {roomId} room!</h1>;
// }

// import { useEffect } from "react";

// function ChatRoom({ roomId }) {
//   useEffect(() => {
//     const connection = createConnection("https://hey:12", roomId);

//     connection.connect();
//     return () => {
//       connection.disconnect();
//     }
//   }, [roomId]);
//   return <h1>{roomId}</h1>
// }
