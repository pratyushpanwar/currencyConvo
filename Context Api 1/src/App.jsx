import { useState } from 'react'
import Login from './components/Login'
import Porfile from './components/Profile'
import './App.css'
import UserContextProvider from './context/ContextProvider'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <UserContextProvider>
    <h1>here is login Page</h1>
    <Login />
    <Porfile />
    </UserContextProvider>
    </>
  )
}

export default App
