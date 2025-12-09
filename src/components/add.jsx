 import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo, editTodo } from '../slice/addSlice';

export default function Add({ editData, onClose }) {
  const [input, setInput] = useState('');
  const [input1, setInput1] = useState('');
  const [error, setError] = useState('');
  const [error1, setError1] = useState('');
  const [inputs, showInputs] = useState(false);

  const dispatch = useDispatch();
 
  useEffect(() => {
    if (editData) {
      setInput(editData.name);
      setInput1(editData.rollno);
      showInputs(true);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (input === '') {
      setError('Please fill this field');
      return;
    }
    if (input1 === '') {
      setError1('Please fill this field');
      return;
    }

    setError('');
    setError1('');

    if (editData) {
     
      dispatch(editTodo({ id: editData.id, name: input, rollno: input1 }));
    } else {
  
      dispatch(addTodo({ name: input, rollno: input1 }));
    }
 
    setInput('');
    setInput1('');
    showInputs(false);
 
    if (onClose) onClose();
  };

  const toggleInputs = () => {
    showInputs(!inputs);
  };

  return (
    <>
      <div className="button-add flex justify-center items-center gap-[20px] bg-white">
        <p className="text-gray-600 uppercase">Add your tasks</p>
        <button
          onClick={toggleInputs}
          className="bg-red-500 rounded-[50%] p-[10px] text-white font-bold text-[2rem] cursor-pointer"
        >
          +
        </button>
      </div>

      {inputs && (
        <>
          <input
            type="text"
            placeholder="Enter your name"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="border p-2 block my-2"
          />
          {error && <p className="text-red-500">{error}</p>}

          <input
            type="text"
            placeholder="Add your task"
            value={input1}
            onChange={(e) => setInput1(e.target.value)}
            className="border p-2 block my-2"
          />
          {error1 && <p className="text-red-500">{error1}</p>}

          <button
            className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded"
            onClick={handleSubmit}
          >
            {editData ? 'Update' : 'Add'}
          </button>
        </>
      )}
    </>
  );
}
