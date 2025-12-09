 import React from 'react'
 import { useDispatch, useSelector } from 'react-redux'
import { addTodo ,removeTodo} from './slice/addSlice'
 import Todo from './components/todo'
 
import todo from './components/todo'
 export default function App() {
  const todos = useSelector((state) => state.toodo.todo)
  const dispatch=useDispatch()
   
   return (
  <>
  <Todo/>
   
  
  
 
  </>
   )
 }
 