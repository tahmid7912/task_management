import { Suspense, useState } from "react";
import "./App.css";
import Fontbar from "./components/Fontbar/Fontbar";
import Banner from "./components/Banners/Banner";
import Cards from "./components/Cards/Cards";
import Footers from "./components/Footers/Footers";


const fetchPlayers = async () => {
  const res = await fetch("/tickets.json");
  return res.json();}

function App() {

  const tickets = fetchPlayers();

  return (
    <>
      
      <Suspense
        fallback={<span className="loading loading-spinner text-error"></span>}
      >
        <Fontbar></Fontbar>
       
        <Cards  tickets={tickets} ></Cards>
             <Footers></Footers>

     
      

      </Suspense>

    </>
  );  
}


export default App;
