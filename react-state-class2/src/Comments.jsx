 import { useState } from "react"
 import CommentsForm form "./CommentsForm";
 export default function Comment(){
let[comments,setcomments]=useState([
{
    username:"@Sp",
    remarks:"great job!",
    rating:4,
}
])
let addNewComment=(comment)=>{
    setcomments((currComments)=>[...currComments,comment]);
}
    return(<><div>
        <h3>All comments</h3>
        {comments.map((comment,idx))=>{
        <div className="comment">
            <span>{comments[0].remarks}</span>
            <span>{comments[0].rating}</span>
            <p>{comments[0].username}</p>
        </div>
        ))}
    </div>
    <hr></hr>
<CommentsForm addNewComment={addNewComment}/>
</>
);
}