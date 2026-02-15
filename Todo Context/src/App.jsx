import { useEffect, useState } from 'react'
import { TodoProvider } from './contexts/TodoContext'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'


function App() {

  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    setTodos( prevList => [{id: Date.now(), ...todo}, ...prevList])
  }

  const updateTodo = (id, todo) => {
    setTodos(prevList => prevList.map((eachTodo) => eachTodo.id == id ? todo: eachTodo))
  }

  const deleteTodo = (id) => {
    setTodos(prevList => prevList.filter((eachTodo) => eachTodo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos(prevList => prevList.map((eachTodo) => eachTodo.id == id ? 
    {...eachTodo, completed: !eachTodo.completed} : eachTodo))
  }


  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))
    
    if(todos && todos.length > 0) {
      setTodos(todos)
    }
    

  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])
  return (
    <TodoProvider value={{todos, updateTodo, deleteTodo, toggleComplete,addTodo }}>
    <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        <TodoForm />
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {todos.map((todo) => (
                            <TodoItem key={todo.id} todo={todo} />
                        ))}
                    </div>
                </div>
            </div>
    </TodoProvider>
  )
}

export default App
