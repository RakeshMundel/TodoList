import {useState} from "react";
import {v4 as uuidv4} from "uuid";
import "./Todo.css";

export default function TodoList(){
    let [todos,setTodos]=useState([{task:"Sample-task",id:uuidv4()}]);
    let [newTodo,setNewTodo]=useState("");
    let addNewTask=()=>{
        setTodos((prevTodos)=>{
            return [...prevTodos,{task:newTodo,id:uuidv4(),status:false}]
        });
        setNewTodo("");
    };
    let updateTodoValue=(event)=>{
        setNewTodo(event.target.value);
    };

    let deleteTodo=(id)=>{
        setTodos((prevTodos)=>todos.filter((prevTodos)=>prevTodos.id!=id));
    };
    let done=(id)=>{
        setTodos((prevTodos)=>
            prevTodos.map((todo)=>
           todo.id === id ? { ...todo, status: !todo.status } : todo
            
        ));
    };

    return(
    <div className="card w-50"  style={{width: "18rem"}}>
    <div className="card-body">
        <h5 className="card-title">Todo List</h5>

        <div className="input-group flex-nowrap">
          
           <input type="text" class="form-control" placeholder="Add a Task" value={newTodo} onChange={updateTodoValue}
            aria-describedby="addon-wrapping"></input>
        </div>
    <br></br>
        <button type="button" onClick={addNewTask} className="btn btn-secondary">Add Task</button>
            <br></br>
            <br></br>
            
            <ul>
                {todos.map((todo)=>(  
                     <li key={todo.id}>
                        <span className="fw-bold" style={{cursor:"pointer",textDecoration:todo.status?"line-through":"none"}}>{todo.task}</span>
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <button type="button" onClick={()=>done(todo.id)} className="btn btn-secondary">Done</button>
                        
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <button type="button" onClick={()=>deleteTodo(todo.id)} className="btn btn-secondary">delete</button>
                        
                        
                         <br></br>
                        <br></br>
                    </li>
                    
                ))}
               
            </ul>
    </div>
    </div>

    );
}