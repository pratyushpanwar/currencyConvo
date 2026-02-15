import { useContext } from 'react'
import React from 'react'
import UserContext from '../context/UserConetxt'


function Profile() {

    const {user} = useContext(UserContext)
    
    if(!user) return <h1>please login first</h1>

    return (
        <>
        <h1>Profile</h1>
        <p>username: {user.username}</p>
        </>
    )
}

export default Profile
