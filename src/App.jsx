import React, { useState } from 'react'
import Signup from './components/Signup'
import Login from './components/Login'

const App = () => {

  const [activeForm, setActiveForm] = useState("login")

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300">
      {activeForm === "login" ?
        <Login setActiveForm={setActiveForm} /> :
        <Signup setActiveForm={setActiveForm} />
      }
    </div>
  )
}

export default App