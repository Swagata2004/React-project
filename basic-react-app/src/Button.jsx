function printHello(){
    console.log("Hello")
}
function handledoubleclick(){
    console.log("dbl clicked on me")
}
export default  function Button(){
 return(
    <div>
        <button onclick={printHello}>Click me</button>
        <button onDoubleClick={handledoubleclick}>double click</button>
    </div>
 )
}