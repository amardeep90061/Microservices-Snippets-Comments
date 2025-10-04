import express from "express";
import axios from "axios";

const app=express();
const PORT=8005;
app.use(express.json());
app.post("/events",async(req,res)=>{
    const events=req.body;
    await axios.post("http://localhost:8000/events",events); //snippet service
    await axios.post("http://localhost:8001/events",events); // comment service
    await axios.post("http://localhost:8002/events",events);  //query service
    return res.status(200).json({});
})
app.listen(PORT,()=>{
    console.log(`Server listen at port ${PORT}`);
})