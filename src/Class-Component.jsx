// class component is a component defined using a js class that extends React's built-in Component class.
//render() is a special method in a class component.Its job is to describe what should appear on the screen.

import { Component } from "react";

// import{ Component } from 'react';

// class Greeting extends Component {
//   render() {
//     return <h1>Hello , {this.props.name}!</h1>;
//   }
// }

// export default function App() {
//   return (
//     <>
//       <Greeting name="Abebe" />
//       <Greeting name="kebede" />
//       <Greeting name="Abc" />
//     </>
//   );
// }


class Student extends Component {
  render() {
    return <h1>welcome {this.props.name}</h1>
  }
}

export default function App() {
  return (
    <Student name ="Whitney" />
  )
}