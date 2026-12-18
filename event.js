import EventEmitter from "node:events";

const emitter = new EventEmitter()

emitter.on("orderPlaced", ()=>{
    console.log("Notification send to the user");
})
emitter.on("orderPlaced",()=>{
    console.log("email send");
})
emitter