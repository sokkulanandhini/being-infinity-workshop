const express=require("express");
const app= express();
const port= process.env.PORT || 3000;

app.use(express.static("frontend"));

console.log("I am in Server.js");
console.log("I am in VMEG");
app.listen(port,function(){
    console.log("server is running on port: http://localhost:"+port);
});