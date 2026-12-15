const express = require('express');

const app = express();

app.use("/hello",(req, res)=>{
    res.send("Hello - From Server");
})

app.use("/home",(req, res)=>{
    res.send("Namaste - From Server");
})

app.listen(1323, ()=>{
    console.log("Server Listening on :1323");
}); 