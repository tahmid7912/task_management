import React from 'react';
import Task from '../Tasks/Task';
const Fontbar = ({Task}) => {
    return (
        <div>
             <div className="navbar  sm:grid-cols-1   justify-start p-8 mx-auto">
  <div className="flex-1">
    <a className='text-2xl'>CS — Ticket System</a>
  </div>
  <div className="flex gap-4">
    <button>Home</button>
    <button>FAQ</button>
    <button>Changelog</button>
    <button>Blog</button>
    <button>Download</button>
    <button>Contact</button>
<button className="btn btn-primary  text-xl ">➕ New Ticket</button>
    
     
    </div>
  </div>
        </div>
    );
};

export default Fontbar;