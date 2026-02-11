import {useState} from "react";
import {v4 as uuidv4} from 'uuid';
export default function TodoList(){
    let[todos,setTodos]=useState([{task:"sample task",id:uuidv4(),isDone:false}]);
    let[newTodo,setNewTodo]=useState("");

    let addNewTask=()=>{
        setTodos((prevTodos)=>{
         return[...prevTodos,{task:newTodo,id:uuidv4(),isDone:false}]
        });
        setNewTodo("");
    }
    let updateTodoValue =(event)=>{
        setNewTodo(event.target.value)
    }
    let deleteTodo=(id)=>{
     setTodos((prevTodo)=>todos.filter((prevTodo)=>prevTodo.id != id));
    }
    let MarkasAll=()=>{
     setTodos((todos)=>
        todos.map((todo)=>{
            return{
                ...todo,
                task:true,
            };
        })
    );
    };
    let MarkasDone=(id)=>{
       setTodos((todos)=>
        todos.map((todo)=>{
            if(todo.id==id){
            return{
                ...todo,
                isDone:true,
            };
        }
        else{
            return todo;
        }
        })
    );
    }
    return(<div>
        <input placeholder="add a task" value={newTodo} onChange={updateTodoValue}></input>
        <button onClick={addNewTask}>Add Task </button>
        <br></br><br></br><br></br><br></br><br></br>
        
        
        <hr></hr>
        <h4>Tasks Todo</h4>
        <ul>
            {
                todos.map((todo)=>(
                    <li key={todo.id}>
                        <span style={todo.isDone ?{textDecorationLine: "line-through"}:{}}>{todo.task}</span>
                        &nbsp; &nbsp;
                        <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
                        <button onClick={()=>MarkasDone(todo.id)}>Mark as Done</button>
                        </li>
                ))
            }
        </ul>
        <br>
        </br>
        <button onclick={MarkasAll}>MarkasAll</button>
        </div>
        )
}