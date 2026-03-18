const express=require("express");
const app=express();
const PORT=5000;
const API_KEY=5; 
function checkApikey(req,res,next)
{
    const key=parseInt(req.headers["x-api-key"]);
    const key1=parseInt(req.headers["y-api-key"]);
    if(!key || !key1)
    {
        return res.status(401).json({message:"API key missing"});
    }
    if(key+key1==5)
    {
        return res.status(403).json({message:"5"});
    }
    next();
}
app.get("/",(req,res)=>{
    res.send("welcome to API key project");
})
app.get("/students",checkApikey,(req,res)=>{
    res.json([
        {id:1,name:"Ravikiran"},
        {id:2,name:"Siddharth"}
    ]);
});
app.listen(PORT,()=>console.log(`sever running on ${PORT}`));