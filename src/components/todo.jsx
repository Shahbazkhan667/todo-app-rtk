 
 import React, { useState } from 'react';
import { TiTick } from "react-icons/ti";
import { useDispatch, useSelector } from 'react-redux';
import { removeTodo } from '../slice/addSlice';
import Add from './add';

export default function Todo() {
  const todos = useSelector((state) => state.toodo.todo);
  const dispatch = useDispatch();

  const [editData, setEditData] = useState(null);  

  const handleEdit = (todo) => {
    setEditData(todo); 
  };

  const handleCloseEdit = () => {
    setEditData(null);  
  };

  return (
    <div className="body">
      <div className="main-content flex justify-center w-[100%] bg-gray-200 max-sm:jusify-start ">
        <div className="heading flex flex-col pl-[60px] pr-[60px] pt-[10px] pb-[20px] w-[100%] max-sm:p-0">
          <div className="logo bg-orange-900 rounded-[10px] shadow-xl ">
            <h1 className='text-white  uppercase font-bold text-center text-black font-bold text-[2.4rem]'>
              Todo-App
            </h1>
          </div>
          <div className="date">
            <p className='text-red-700 font-serif uppercase'>Friday, October 2025</p>
            <p className='text-gray-400 capitalize'>Task app</p>
          </div>
 
          <Add editData={editData} onClose={handleCloseEdit} />

          <div className="date flex justify-between pt-[10px] mt-[50px]">
            <p className='text-red-700 font-bold uppercase'>Name</p>
            <p className='text-gray-400 capitalize'>Task completed</p>
            <p className='text-gray-400 capitalize'>Edit-task</p>
          </div>

          <div className="todo rounded-[10px] flex flex-col gap-[15px]">
            {todos.map((item) => (
              <div className="add max-sm:p-[0.1rem] bg-red-300 flex items-center justify-between p-[10px] rounded-[10px]" key={item.id}>
                <div className="name">
                  <p className='uppercase font-bold p-[20px] max-sm:p-[0.1rem]  flex items-center gap-[10px]'>
                    <TiTick />
                    <span className='text-red-800'>Name</span> {item.name}
                  </p>
                </div>

                <div className="rolno">
                  <p className='flex text-center gap-[10px] capitalize'>
                    <span className='text-red-800'>Task</span> {item.rollno}
                  </p>
                </div>

                <div className="buttons flex gap-[10px]">
                  
                  <button
                    className='bg-gray-900 hover:bg-gray-500 p-[1rem] max-sm:p-[0.1rem] max-sm:text-[10px] cursor-pointer text-white uppercase rounded-[10px]'
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                 
                  <button
                    className='bg-black p-[1rem] hover:bg-gray-500 max-sm:p-[0.1rem] max-sm:text-[10px] cursor-pointer text-white uppercase rounded-[10px]'
                    onClick={() => dispatch(removeTodo(item.id))}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
