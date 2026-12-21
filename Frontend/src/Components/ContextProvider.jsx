import React from 'react'
import { useState } from 'react'
import { todoContext } from './Contetx'


const ContextProvider = ({children}) => {
    let [editTask,setEditTask]=useState(null)
  return (
   
        <todoContext.Provider value={{editTask,setEditTask}}>
            {children}
        </todoContext.Provider>
   
  )
}

export default ContextProvider