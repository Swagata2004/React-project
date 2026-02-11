import { useState } from "react"

export default function Form(){
    let[formData,setFormData]=useState({
      fullname:"",
      username:"",
    });
   
    let handleinputChange=(event)=>{
        let fieldName=event.target.name;
        let newValue=event.target.value;
        setFormData((currData)=>{
            currData[fieldName]=newValue;
           return{...currData} 
    })
    };
    let handleSubmit=(event)=>{
        event.preventDefault();
        setFormData({
            fullName:"",
            username:"",
        })
    }
    
    return(<form onSubmit={handleSubmit}>
       <label htmlFor="userinfo">Full Name</label>
       <input placeholder="enter full name" type="text" value={formData.fullname} onChange={handleNameChange} id="userinfo"></input>
       <br></br>
         <label htmlFor="username">Username</label>
       <input placeholder="enter full name" type="text" value={formData.fullname} onChange={handleNameChange} id="username"></input>
          <button>Submit</button>
    </form>
    )
}