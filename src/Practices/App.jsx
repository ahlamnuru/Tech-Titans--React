// <> </> This empty tag is called a fragment. It let us group things without leaving any trace in the browser Html tree.

// import { Component } from "react";
// import { useState } from "react";
///jsx looks like HTML BUT under the hood it's transformed in to plain js objects. so we can't return 2 objects from a function without wrapping them in a fragment or a div.

/////Composition of HOCs
{/* <TodoList isloading={false} data={[]} />;

const withLoadingFeedback = (Component) => (props) => {
  if (props.isloading) return <p>Loading...</p>;
  return <Component {...props} />;
};

const withNoDataFeedback = (Component) => (props) => {
  if (!props.data) return <p>No data Loaded</p>;

  return <Component {...props} />;
};

const WIthDataEmptyFeedback = (Component) => (props) => {
  if (props.data.length === 0) return <p>Data is empty</p>;
  return <Component {...props} />;
};

const TodoList = withLoadingFeedback(
  withNoDataFeedback(WIthDataEmptyFeedback(BasicTodoList)),
); */}

function UserProfile({name, bio="No bio available"}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{bio }</p>
    </div>
  )
}
function App () {
  return (
    <div>
      <UserProfile name ="Whitney" />
      <UserProfile name ="Whitney" bio="sth by Whitney" />
    </div>
  )
}
export default App;