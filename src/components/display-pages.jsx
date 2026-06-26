import "./display-pages.css";
import React,{useState} from "react";

function DisplayPages({addTask,setAddTask}){
    const [selectCategory,setSelectCategory]=useState("All");
   
    const FilteredTask=selectCategory==="All"? addTask:addTask.filter((e)=>e.category===selectCategory);
    function handleDelete(index){
        setAddTask(prev=> prev.filter((e,i)=>i!==index));
    }

    return(
    
        <>
        <div>
            <h3 className="heading-tag">task</h3>
        </div>

        <div className="tags-container">
                <button onClick={()=>setSelectCategory("All")} className="tag-btn">All</button>
                <button onClick={()=>setSelectCategory("Health")} className="tag-btn">Health</button>
                <button onClick={()=>setSelectCategory("Education")} className="tag-btn">Education</button>
                <button onClick={()=>setSelectCategory("Entertainment")} className="tag-btn">Entertainment</button>
                <button onClick={()=>setSelectCategory("Sports")} className="tag-btn">Sports</button>
                <button onClick={()=>setSelectCategory("Travel")} className="tag-btn">Travel</button>
                <button onClick={()=>setSelectCategory("Others")} className="tag-btn">Others</button>
        </div>
                
                {FilteredTask.map((e,index)=>
                <div className="task-card">
                <p className="task-name">{e.task}</p><button className="btn-delete" onClick={()=>handleDelete(index)}>delete</button><span className="task-tag">{e.category}</span></div>)}
                


            

        
        
        </>
    );

}
export default DisplayPages