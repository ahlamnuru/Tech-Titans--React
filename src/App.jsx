/// We can use fragments to group multiple elements together without adding an extra node to the DOM.

export default function ToDoList() {
  const name = 'Some Body'
  return (
    <>
      <p>{name} TO DO List</p>
      <img
        src="https://react.dev/images/docs/scientists/yXOvdOSs.jpg"
        alt="Hedy Lamarr"
        class="photo"
      />

      <ul>
        <li>Hedy Lamarr</li>
        <li>Marie Curie</li>
        <li>Albert Einstein</li>
      </ul>
    </>
  );
}
