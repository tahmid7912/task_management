import React, { useState } from "react";
import Cards from "../Cards/Cards";


const Task = ({ task,handleTask,handleCompletedTask }) => {
  const [visited, setVisited] = useState([]);

  
    // console.log(task.id);
    // console.log(handleTask)
  const handleClicked = () => {
    setVisited(!visited);
    handleTask(task)
  };

  return (
    <div className="">
                    

      <div className="card-body sm:grid-cols-1 text-black font-bold  rounded border-8 bg-gray-300 ">
        {/* Header */}
        <div className=" flex  justify-between   mb-2">
          <h2 className="card-title text-lg  font-bold">{task.title}</h2>
          <div>
            <button
              onClick={()=>{handleClicked(alert('added to task'))}}
              className="bg-emerald-600 btn text-green-400"
            >
              {
                visited ? 'visited':'not visited'
              }
              
            </button>
          </div>
          {/* <button onClick={(e)=>handleBtn(card)} className='btn btn-primary'>{card.status}</button> */}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-700">{task.description}</p>

        {/* Footer */}
        <div className="mt-2 ml-4 space-x-7   text-sm">
          <span className="font-semibold">{task.id}</span>
          <span className="text-red-600 font-bold">{task.priority}</span>
          <span className="italic">{task.customer}</span>
          <span className="text-gray-500">{task.createdAt}</span>
        </div>
      </div>

      <div>
        <h1></h1>
      </div>
    </div>
  );
};

export default Task;
