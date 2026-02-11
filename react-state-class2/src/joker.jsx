export default function Joker(){
    const URL="https://official-joke-api.appsot.com/random_joke";
    const getNewJoke=async()=>{
        let response=await fetch(URL);
        let jsonResponse=await response.json();
        console.log(jsonResponse)
        setJoke({setup:jsonresp})
    }
};
return{
    <div>
    <h3></h3>
}