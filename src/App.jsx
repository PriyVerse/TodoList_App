import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/navBar'
import './App.css'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])
  
  const saveToLS = (params) =>{
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) =>{
    setshowFinished(!showFinished)
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i>i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item=>{
      return item.id !==id
    })
    setTodos(newTodos) 
    saveToLS()
  }

  
  return (
    <>
    <Navbar/>
      <div className="container mx-auto my-5 rounded-xl p-5 bg-slate-400">
        <div className="addTodo">
          <h2 className="text-lg font-bold">Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className="bg-white" />
          <button onClick={handleAdd} disabled={todo.length<=3} className='bg-slate-700 hover:bg-slate-900 p-2 py-1 text-sm font-bold text-white rounded-md mx-6'>Add</button>
          <h2 className="text-lg font-bold">Your todos</h2>
          <div className="todos">
            <div className="todo flex">
              <div className="text"></div>
              <div className="buttons">
                <button onClick={(e) => handleEdift(e, item.id)} className="bg-slate-700 hover:bg-slate-900 p-2 py-1 text-sm font-bold text-white rounded-md mx-1">Add</button>
                <button onClick ={(e) => handleEdift(e, item.id)} className="bg-slate-700 hover:bg-slate-900 p-2 py-1 text-sm font-bold text-white rounded-md mx-1">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
//thoda sa he change kia hai kl karuinga baki just to keeo consistency push kr rha toh dontmind hn 
export default App
