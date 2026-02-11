import {useState} from  "react";
import "./Lottery.css";
import {genTicket,sum} from "./helper";
import Ticket from "./Ticket";
export default function Lotterygame({n=3,winCondition}){
    let[ticket,setTicket]=useState(genTicket(n));
    let isWinning=sum(ticket) === winCondition;
let buyTicket=()=>{
    setTicket(genTicket(n));
}
    return(
        <div>
            <h1>Lottery Game!</h1>
                <Ticket ticket={ticket}/>
            <br></br>
            <button onClick={buyTicket}>Generate Ticket</button>
            <h3>{isWinning && "Congratulations,you won!"}</h3>
        </div>
    )
}

