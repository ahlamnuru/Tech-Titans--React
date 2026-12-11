/// We can use fragments to group multiple elements together without adding an extra node to the DOM.

// export default function ToDoList() {
//   const name = "Some Body";
//   return (
//     <>
//       <p>{name} TO DO List</p>
//       <img
//         src="/src/assets/Soccer Ball Sticker.jpeg"
//         alt="Hedy Lamarr"
//         class="photo"
//       />

//       <ul>
//         <li>Hedy Lamarr</li>
//         <li>Marie Curie</li>
//         <li>Albert Einstein</li>
//       </ul>
//     </>
//   );
// }

const today = new Date();

function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date);
}

export default function ToDoList() {
  return <h1>To Do List for {formatDate(today)}</h1>;
}
