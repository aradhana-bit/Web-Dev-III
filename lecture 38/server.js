const EventEmitter=require('events');
const emitter=new EventEmitter();
emitter.on("bell-rang",()=>{
    console.log("Students should be in the class");
});
//itter.on("bell-rang",()=>{
//  console.log("Teacher should be in the class");
//;
emitter.emit("bell-rang","9:00 AM");
emitter.emit("bell-rang","10:00 AM");
emitter.off("bell-rang",students)
emitter.emit("bell-rang","11:00 AM");