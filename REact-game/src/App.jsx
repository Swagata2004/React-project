
import './App.css'
import Lotterygame from './Lotterygame'
import LudoBoard from './LudoBoard'
import TodoList from './TodoList'
import Lottery from "./Lotterygame"
import {sum} from "./helper";
function App() {
  let winCondition=(ticket)=>{
    return ticket.every((num)=>num===ticket[0])
  }
  return (
    <>
    <Lotterygame n={3} winCondition={winCondition}/>
    </>
  );
}

export default App
