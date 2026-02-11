import {useState} from "react";
export default function LudoBoard(){
    let [moves,setMoves]=useState({blue:0,green:0,yellow:0,red:0});
    
    let updateBlue=()=>{
    setMoves((prevMoves)=>{
        return {...prevMoves,blue:prevMoves.blue +1}
      });

    }
  
    let updateGreen=()=>{
      setMoves((prevMoves)=>{
        return {...prevMoves,green:prevMoves.green +1}
      });
    }
    let updateyellow=()=>{
      setMoves((prevMoves)=>{
        return {...prevMoves,yellow:prevMoves.yellow +1}
      });
    }
    let updatered=()=>{
      setMoves((prevMoves)=>{
        return {...prevMoves,red:prevMoves.red +1}
      });
    }
    return(<div className="board">
        <p>Game Begins!</p>
        <div>
            <p>Blue Moves={moves.blue}</p>
            <button className="blue"style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
              <p>Green Moves={moves.green}</p>
            <button style={{backgroundColor:"green"}} onClick={updateGreen}>+1</button>
              <p>Yellow Moves={moves.green}</p>
            <button style={{backgroundColor:"yellow",color:"black"  }} onClick={updateyellow}>+1</button>
              <p>Red Moves={moves.red}</p>
            <button style={{backgroundColor:"red"}} onClick={updatered}>+1</button>
        </div>
    </div>)}