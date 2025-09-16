import React, { useContext, useState } from 'react'
import { UserContext } from '../contexts/UserContext'

export const UserInfo = () => {
    const { state, dispatch } = useContext(UserContext)

    const [newUsername, setNewUsername] = useState("")
    const [newEmail, setNewEmail] = useState("")

    const handleUserUpdate = () => {
        dispatch({ type: "UPDATE_USER", payload: { newUsername, newEmail }})
    }

    return(
        <div>
            <h3>Username: {state?.user?.username || "none"}</h3>
            <h3>Email: {state?.user?.email || "none"}</h3>
            <h3>Name: {state?.user?.name || "none"}</h3>
            {/* Update Username */}
            <label>Update username</label>
            <input value={newUsername} onChange={(e) => setNewUsername(e.target.value)}></input><br/>
            {/* Update Username */}
            <label>Update username</label>
            <input value={newEmail} onChange={(e) => setNewEmail(e.target.value)}></input><br />
            <button onClick={handleUserUpdate}>Update User</button>
        </div>
    )
}