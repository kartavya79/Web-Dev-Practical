import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ParentComponent from "./ParentComponent";
import UserList from "./UserList";
import ChildComponent from './ChildComponent'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ParentComponent />;
    <UserList />;
    </>
  )
}

export default App
