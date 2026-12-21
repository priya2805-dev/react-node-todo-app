import React from 'react'
import TaskForm from './Components/TaskForm'
import TaskList from './Components/TaskList'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
 
      <div>
        <Routes>
          <Route path='/' element={<TaskList/>}/>
            <Route path="/add" element={<TaskForm />} />
      <Route path="/edit/:id" element={<TaskForm />} />
        </Routes>
      </div>
   
  )
}

export default App