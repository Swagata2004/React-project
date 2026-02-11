import {useState} from "react";
function init(){
    return Math.random();
}
export default function Counter(){
    let[count,setCount]=useState(0)
let incCount=()=>{
   setCount((currCount)=>{
     return currCount +2;
   });
   setCount((currCount)=>{
    return currCount+1;
   });
}
    return(
        <div>
        <h1>count ={count}</h1>
        <button onClick={incCount}>Inc count</button>
        </div>
    )
}