//callback functions
function processproduct(name:string,action:Function){
    console.log(name)
    action();
}
processproduct("Tea",function(){
    console.log("Processed")
})