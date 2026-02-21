import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SideBar from './components/SideBar'
import MainChat from './components/MainChat'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="main-container">
        <SideBar />
        <MainChat />
      </div>
    </>
  )
}

export default App
