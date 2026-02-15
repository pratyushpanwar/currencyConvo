import React, { useState } from 'react'
import { useContext } from 'react'
import UserContext from '../context/UserConetxt'

function Login() {

  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const {user, setUser} = useContext(UserContext)

  function handleSubmit(e){
    e.preventDefault()
    setUser({ username, password })
  }
  return (
    <>
    username: 
    <input 
    value={username} 
    type="text" onChange={(e)=> setUsername(e.target.value)} 
    name="username" 
    id="username" />

    password: 
    <input type="password" 
    value={password} 
    onChange={(e) => setPassword(e.target.value)} 
    name="password" 
    id="password" />

    <button type='submit' onClick={handleSubmit}>Submit</button>
    </>
  )
}

export default Login
