import { createContext, useContext } from "react";


export const TodoContext = createContext({
    todos: [
        {
            id: "12",
            todo: "msg here",
            completed: true
        }
    ],

    updateTodo: (id, todo) => {},
    addTodo: (todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
})

export const TodoProvider = TodoContext.Provider;

export const useTodo = () => {
    return useContext(TodoContext)
}