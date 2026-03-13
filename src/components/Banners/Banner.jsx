import React from 'react';
import Cards from '../Cards/Cards';
import Task from '../Tasks/Task';
const Banner  = ({ inProgress = 0, resolved = 0,}) => {
  return (
    <div></div>
  //  <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 m-5 ">

  //     {/* In Progress Card */}
  //     <div className="card text-white p-8 h-80 rounded-xl 
  //     bg-gradient-to-r from-purple-600 to-indigo-500 items-center justify-center shadow-lg text-center">

  //       <h3 className="text-lg opacity-90">In-Progresss 
  //         <span>0</span></h3>

  //       <h1 className="text-5xl font-bold mt-2">
  //         {inProgress}
  //       </h1>

  //     </div>

  //     {/* Resolved Card */}
  //     <div className="card h-80 text-white p-10  rounded-xl 
  //     bg-gradient-to-r from-green-500 to-teal-600 shadow-l items-center justify-center text-center ">

  //       <h3 className="text-lg opacity-90 ">Resolved</h3>

  //       <h1 className="text-5xl font-bold mt-2">
  //         {resolved}
  //       </h1>

  //     </div>

  //   </div> 
  );
};

export default Banner;