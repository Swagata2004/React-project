import "./Ticket.css"
import TicketNum from "./Ticketnum"
export default function Ticket({ticket}){
    return(<div className="ticket">
        <p>Lottery Ticket</p>
        {ticket.map((num,idx)=>(
            <TicketNum num={num} key={idx}/>
        ))}
    </div>)
}