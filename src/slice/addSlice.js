import { createSlice, nanoid } from '@reduxjs/toolkit'
 


const initialState = {
  todo:[{
    id:1,
    name: "shahbaz",
    rollno:"java script"
  },
  {
    id:2,
    name: "shahbaz",
    rollno:"react js"
  },
  
  {
    id:3,
    name: "shahbaz",
    rollno:"htmml"
  },
  
  {
    id:4,
    name: "shahbaz",
    rollno:" node js"
  },

]
}

export const todoSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    addTodo : (state ,action ) =>{
      
      const todos ={
id :nanoid(),
name: action.payload.name ,
rollno:action.payload.rollno,
      }
      state.todo.push (todos)
    },
    removeTodo : (state ,action) =>{
      state.todo= state.todo.filter((todo)=>todo.id !== action.payload)
    }, 
    
   editTodo : (state ,action) =>{
const{id,name ,rollno} =action.payload;
const todo= state.todo.find( todo=> todo.id ===id)
 if (todo) {
        todo.name = name;
        todo.rollno = rollno;
      }
    }
    
  },
})
 
export const { addTodo ,removeTodo , editTodo} = todoSlice.actions

export default todoSlice.reducer