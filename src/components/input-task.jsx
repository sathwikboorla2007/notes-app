
import React,{useState} from "react";
function InputTask({setAddTask}){

    const [task,setTask]=useState("");
    const [category,setCategory]=useState("");

    function handleAdd(){
if(task.length>0){
    const obj={
    task:task,
    category:category
};


        setAddTask((prev)=>[...prev,obj]);
        setTask("");
        setCategory("");
    }
};


    





    return(

        <>
        <div className="input-task-div" >
            <h1 className="task-heading">Create a task!</h1>
            <div className="task-div">
            <p>Task</p>
            <input value={task} onChange={(e)=>setTask(e.target.value)} placeholder="Enter the task here" className="task-input-element"></input>
            </div>
            <div className="options-div">
                <p>tags</p>
                <select value={category}onChange={(e)=>setCategory(e.target.value)} className="options-element">
                    <option value="" disabled>Category</option>
                    <option value="Health">Health</option>
                    <option value="Education">Education</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Sports">Sports</option>
                    <option value="Travel">Travel</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            <div className="add-btn-div">
                <button onClick={handleAdd} >Add Task</button>
            </div>
        </div>
        
        
        </>
    );

}
export default InputTask