import React, { useState } from 'react'

const TaskForm = () => {
   const [taskName,setTaskName] =useState("")
   const [taskDescription, setTaskDescription] = useState("");

   function handleSubmit(){
    console.log({taskName,taskDescription});
    
   }
  return (
    <div>
         <h2>Add New Task</h2>

      <input
        type="text"
        placeholder="Enter task name"
        value={taskName}
        onChange={(e)=>{setTaskName(e.target.value)}}
      />

      <textarea
        placeholder="Enter task description"
        value={taskDescription}
        onChange={(e)=>{setTaskDescription(e.target.value)}}
      />

      <button  onClick={handleSubmit}>Add Task</button>
    </div>
  )
}

export default TaskForm