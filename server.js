const express = require("express");
const app = express();
const PORT =5000;
const API_KEY ="abc123";

function checkApiKey(req,res,next){
    const key = req.headers["x-api-key"]; //header is an array;
     if(!key){
        return res.status(401).json({ message:"API key missing"});
     }
     if(key!==API_KEY){
        return res.status(403).json({ message:"Invalid API key"});
     }
     next();
}

app.get("/",(req,res)=>{
    res.send("Welcome to API key Project");
});

app.get("/students",checkApiKey,(req,res)=>{
    res.json([
        {id: 1,name: "Ravi"},
        {id: 2,name: "siddu"}
    ]);
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));