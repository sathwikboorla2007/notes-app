import InputTask from "./components/input-task";
import "./index.css";
import "./components/input-task.css";
import DisplayPages from "./components/display-pages";
import React, { useState,useEffect } from "react";

function App() {
  const [addTask, setAddTask] = useState(()=>{
    const data=localStorage.getItem("tasks");
    return data? JSON.parse(data):[];
  });

useEffect(()=>{
const data=localStorage.getItem("tasks");
if(data){
const parseData=JSON.parse(data);
setAddTask(parseData);
}
},[]); 


  return (
    <div className="container">
      <div>
        <InputTask setAddTask={setAddTask} />
      </div>

      <div className="vertical-line"></div>
      <div>
        <DisplayPages addTask={addTask} setAddTask={setAddTask} />
      </div>
    </div>
  );
}

export default App;
