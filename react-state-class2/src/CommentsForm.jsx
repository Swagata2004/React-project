export default function CommentsForm(){
    let[formData,setFormData]=useState({
        username:"",
        remarks:"",
        rating:5
    })
    let handleinputChange=(event)=>{
        setFormData((currData)=>{
            return {...currData,[event.target.name]:event.target.value};
        })
    }
    let handleSubmit=(event)=>{
        console.log(formData)
        event.preventDefault();
        setFormData({
             username:"",
             remarks:"",
             rating:5
        })
    }
   return(
    <div>
        <h4>Give a comment!</h4>
        <form onSubmit={handleSubmit}>
            <label htmlFor="username"></label>
            <input placeholder="username" type="text" value={formData.username} onChange={handleinputChange} id="username" name="username"/>
            <br></br><br></br>
             
             <label htmlFor="Remarks"></label>
            <textarea value={formData.remarks} placeholder="add few remarks"onChange={handleinputChange} id="Remarks" name="Remarks"></textarea>
            <br></br>
            <label htmlFor="Rating"></label>
            <input placeholder="rating" type="number" min={1 } max={5}onChange={handleinputChange} id="Ratings" name="Ratings"/>
            <br></br><br></br>
            <button>Add Coment</button>
        </form>
    </div>
   ) 
}
export default CommentsForm;