import { configureStore } from '@reduxjs/toolkit'
// import todosReducer from '../features/todos/todosSlice'
// import filtersReducer from '../features/filters/filtersSlice'
import todoReducer from '../slice/addSlice'

export const store = configureStore({
  reducer: {
       toodo:todoReducer ,
  },
}) 