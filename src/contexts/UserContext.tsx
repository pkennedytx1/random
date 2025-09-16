import React, { createContext, useReducer } from 'react'

// 1. Define a reducer callback
const userReducer = (state, action) => {
    console.log(action)
    switch(action.type) {
        case "UPDATE_USER":
            return {
                ...state,
                user: {
                    ...state.user,
                    username: action.payload.newUsername,
                    email: action.payload.newEmail
                }
            }
        case "NEW_ACTION":
            return state
        default:
            return state;
    }
}

// 2. Create a context
export const UserContext = createContext(
    {
        state: {
            user: {
                username: "",
                name: "",
                userId: "",
                email: ""
            }
        },
        dispatch: (_action) => {}
    }
)

// 3. Make a Provider
export const UserProvider = ({ children }) => {
    const [state, dispatch] = useReducer(userReducer, { user: {
        username: "pkenendy",
        name: "Patrick Kennedy",
        userId: "aw98kkid0",
        email: "pkennedytx1@gmail.com"
    }})

    return(
        <UserContext.Provider value={{ state, dispatch  }}>
            {children}
        </UserContext.Provider>
    )

}