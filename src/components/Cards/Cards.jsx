import React, { use, useState,  } from "react";
import Task from "../Tasks/Task";
import './Cards.css'
import Banner from "../Banners/Banner";

const Cards = ({ tickets,  }) => {
  const [open,setOpen]=useState([]);
  const [completeTask,setCompletedTask]=useState([])

  const handleTask = (task)=>{


    console.log('lalall',task)

    const newTaskData=[...open,task]
    setOpen(newTaskData);
  }

  const handleCompletedTask = (complete)=>{
    const newCompletedTask= [...completeTask,complete]
    setCompletedTask(newCompletedTask)
    // console.log("ashoo",complete)
  }

  const cardsData = use(tickets);
  // console.log(cardsData,handleBtn)
  return (
    

    <div className=" ">
       
         
       <div className=" p-10  mx-auto gap-4 grid  sm:grid-cols-1 md:grid-cols-2">
        
      {/* In Progress Card */}
      <div className="card banner text-white  p-10 rounded-xl 
      bg-gradient-to-r from-purple-600 to-indigo-500 items-center justify-center shadow-lg text-center">

        <h3 className="text-lg opacity-90">In-Progresss :
          <br />

          {open.length}
          <br />
         
   
          </h3>

       

      </div>

      {/* Resolved Card */}
      <div className="card banner  text-white p-10  rounded-xl 
      bg-gradient-to-r from-green-500 to-teal-600 shadow-l items-center justify-center text-center ">

        <h3 className="text-lg opacity-90 ">Resolved:</h3><br />
        <span>0</span>

        <h1 className="text-5xl font-bold mt-2">
         
        </h1>

      </div>

    </div>

    
      <h1 className="text-2xl p-4">Customer Tickets</h1>


   

    <div className="flex ">
      <div className="Cards w-800">
        {/* <h1>  total:{cardsData.length}</h1> */}

        {cardsData.map(task => 
          <Task task={task}
          handleTask={handleTask}
          handleCompletedTask={handleCompletedTask}
          ></Task>
          
        )}
       
      </div>
      <div className="text-2xl p-4 bg-gray-400 text-black font-bold m-8">
        {

      open.map(task => <li> task{task.title}</li>)

    }
       
       
       <p>
        Select a ticket to add to Task Status
       </p>
       <button onClick={()=>{handleCompletedTask(alert('complete'))}} className="btn bg-green-400">
        complete
       </button>

       <div>
        <h2>Resolved Task</h2>
        <p>No resolved tasks yet.</p>
       </div>
      </div>

      
    </div>

    </div>
  );
};

export default Cards;
