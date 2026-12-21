import React, { useContext, useState } from 'react'
import { todoContext } from './Contetx';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TaskForm = () => {
   const [taskName,setTaskName] =useState("")
   const [taskDescription, setTaskDescription] = useState("");
   const navigate = useNavigate();
   let {editTask}=useContext(todoContext)
console.log(editTask);

   async function  handleSubmit(){
    let response;
    if(editTask){
      response=await fetch(`http://localhost:3000/${editTask._id}`,
         {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        taskName,
        taskDescription,
        taskStatus: editTask.taskStatus
      })
      
    }
  )
   }
   else{
    response = await fetch("http://localhost:3000", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        taskName,
        taskDescription,
        taskStatus: "pending"
      })
    });
  }
   let data = await response.json();
  console.log(data);

  setTaskName("");
  setTaskDescription("");
  navigate("/");
   }
   useEffect(()=>{
    if(editTask){
      setTaskName(editTask.taskName)
      setTaskDescription(editTask.taskDescription)
    }
   },[editTask])
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-start py-12 px-4">

    <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Add New Task
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          placeholder="Enter task name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <textarea
          placeholder="Enter task description"
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
        />

        <button
  type="button"
  onClick={handleSubmit}
  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
>
  Add Task
</button>

      </div>
    </div>
  </div>
  )
}

export default TaskForm