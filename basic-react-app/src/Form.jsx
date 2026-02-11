function handleFormSubmit(event){
    event.preventDefault();
    console.log("form was submitted")
}
export default function Form(){
    return(
        <form>
            <input placeholder="write something"/>
            <submit onclick={handleFormSubmit}>Submit</submit>
        </form>
    )
}