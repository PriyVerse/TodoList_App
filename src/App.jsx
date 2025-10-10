import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/navBar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
      <div className="container mx-auto my-5 rounded-xl p-5 bg-slate-400">
        <div className="addTodo">
          <h2 className="text-lg font-bold">Add a Todo</h2>
          <input type="text" className="bg-white" />
          <button className='bg-slate-700 hover:bg-slate-900 p-2 py-1 text-sm font-bold text-white rounded-md mx-6'>Add</button>
          <h2 className="text-lg font-bold">Your todos</h2>
          <div className="todos">
            <div className="todo flex">
              <div className="text"></div>
              <div className="buttons">
                <button className="bg-slate-700 hover:bg-slate-900 p-2 py-1 text-sm font-bold text-white rounded-md mx-1">Add</button>
                <button className="bg-slate-700 hover:bg-slate-900 p-2 py-1 text-sm font-bold text-white rounded-md mx-1">Delete</button>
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
