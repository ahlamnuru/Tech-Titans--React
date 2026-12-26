/// We can use fragments to group multiple elements together without adding an extra node to the DOM.

// export default function ToDoList() {
//   const name = "Some Body";
//   const style = {
//     theme: {
//       backgroundColor: "white",
//       color: "black",
//     },
//   };
//   return (
//     <>
//       <div style={style.theme}>
//         <p>{name} TO DO List</p>
//         <img
//           src="/src/assets/Soccer Ball Sticker.jpeg"
//           alt="Hedy Lamarr"
//           class="photo"
//         />

//         <ul>
//           <li>Play Soccer</li>
//           <li>Read a book</li>
//           <li>Watch a football match</li>
//         </ul>
//       </div>
//     </>
//   );
// }

// const today = new Date();

// function formatDate(date) {
//   return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date);
// }

// export default function ToDoList() {
//   return <h1>To Do List for {formatDate(today)}</h1>;
// }

// import house from "./assets/988399449496017583.jpeg";

// const person = {
//   name: "Abebe",
//   theme: {
//     backgroundColor: "teal",
//     color: "purple",
//   },
// };

// export default function LifeStyle() {
//   return (
//     <div style={person.theme}>
//       <h1>{person.name}'s Lifestyle</h1>
//       <ul>
//         <li>luxury</li>
//         <li>Expensive</li>
//         <li>Modern</li>
//         <li>Comfortable</li>
//       </ul>
//       <h3>{person.name}'s view </h3>
//       <img src={house} alt="luxuery house" />
//     </div>
//   );
// }

// const Man = {
//   Name : 'Gregorio Y. Zaras Todos',
//   theme: {
//     backgroundColor:'black',
//     color: 'teal'
//   },
//   url : 'https://react.dev/images/docs/scientists/7vQD0fPs.jpg'
// }

// export default function Todos() {
//   return (
//     <div style={Man.theme}>
//       <h1> {Man.Name} Todos</h1>
//       <img src={Man.url} alt="pic" />
//        <ul>
//         <li>play</li>
//         <li>Enjoy </li>
//         <li>Live</li>
//        </ul>
//     </div>
//   )
// }

// import Gallery from "./Gallery";

// export default function App() {
//   return < Gallery/>;
// }

// import * as React from "react";

// const App = () => {
//   const greeting = "welcome to react";

//   return (
//     <div>
//       <welcome text={greeting} />
//     </div>
//   );
// };

// const welcome = ({ text }) => {
//   return <h1 style={{ color: "red" }}>{text.greeting}</h1>;
// };
// export default App;

// function Item({ name, isPacked }) {
//   if (isPacked) {
//     return null;
//   }
//   return <li className="item">{name}</li>;
// }

// export default function PackingList() {
//   return (
//     <section>
//       <h1>Sally Ride's Packing List</h1>
//       <ul>
//         <Item isPacked={true} name="Space suit" />
//         <Item isPacked={true} name="Helmet with a golden leaf" />
//         <Item isPacked={false} name="Photo of Tam" />
//       </ul>
//     </section>
//   );
// }

// function Avatar() {
//   return (
//     <img
//       className="avatar"
//       src="https://react.dev/images/docs/scientists/1bX5QH6.jpg"
//       alt="Lin Lanying"
//       width={100}
//       height={100}
//     />
//   );
// }

// export default function Profile() {
//   return <Avatar />;
// }

// function Item({ name, isPacked}) {
//   if(isPacked){
//     return <li className="item">{name}  🙂</li>
//   }
//   return <li className="item">{name}</li>
// }

// export default function PackingList() {
//   return (
//     <section>
//       <h1>Sally Ride's Packing List</h1>
//       <ul>
//         <Item
//         isPacked={true}
//         name="Space suit"
//         />
//         <Item
//         isPacked={true}
//         name="Photo of Tam"
//         />
//         <Item
//         isPacked={false}
//         name="Helmet with a golden leaf"
//         />
//       </ul>
//     </section>
//   )
// }

// function profile() {
//   return (
//     <Avatar
//       person={{
//         name: "Abbe Kebede",
//         imageId: "1bX5QH6",
//       }}
//       size={100}
//     />
//   );
// }

// function Avatar(props) {
//   return(
//     <img
//     src={props.person.imageId}
//     alt={props.person.name}
//     width={props.size}
//     height={props.size}
//     />
//   )
// }

// function Student({ name }) {
//   return <h1> {name}</h1>;
// }
// function App() {
//   return <Student name="sara" />;
// }

// import ChatRoomApp from "./chatroom";

// export default function App() {
//   return <ChatRoomApp />;
// }

// import ClassComponent from '../src/Practices/App';

// export default function App() {
//   return <ClassComponent />
// }

// function TaskItem({ title, minutes }) {
//   return <li>{title}({minutes} min)</li>;
// }

// export default function App() {
//   return (
//     <ul>
//       <TaskItem title="Learn JSX" minutes={20} />
//       <TaskItem title="living life" />
//     </ul>
//   );
// }
const [tasks, setTasks] = useState(initialTasks);
const [title, setTitle] = useState("");
const [minutes, setMinutes] = useState("");

function addTask() {
  if (title.trim() === "") return;
  setTasks([
    ...tasks,
    { id: Date.now(), title, minutes: Number(minutes) || 0, done: false },
  ]);
  setTitle("");
  setMinutes("");
}

function TaskItem({ title, minutes }) {
  return (
    <li>
      {title} ({minutes} min)
    </li>
  );
}

const tasks = [
  { id: 1, title: "Learn JSX", minutes: 20 },
  { id: 2, title: "Learn props", minutes: 15 },
  { id: 3, title: "Learn state", minutes: 30 },
];

function deleteTask(id) {
  setTasks(tasks.filter((t) => t.id !== id));
}
function TaskItem({ title, minutes, done, onToggle }) {
  return (
    <li style={{ textDecoration: done ? "line-through" : "none" }}>
      <input type="checkbox" checked={done} onChange={onToggle} />
      {title} ({minutes} min)
    </li>
  );
  <button onClick={onDelete}>❌</button>;
}
function toggleTask(id) {
  <TaskItem
    key={task.id}
    title={task.title}
    minutes={task.minutes}
    done={task.done}
    onToggle={() => toggleTask(task.id)}
  />;
}
export default function App() {
  return (
    <>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task"
      />
      <input
        value={minutes}
        onChange={(e) => setMinutes(e.target.value)}
        placeholder="Minutes"
        type="number"
      />
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map((task) => (
          <TaskItem key={task.id} title={task.title} minutes={task.minutes} />
        ))}
      </ul>
      {tasks.length === 0 && <p>No tasks yet </p>}
      <button onClick={() => setTasks(initialTasks)}>Reset</button>
    </>
  );
}
