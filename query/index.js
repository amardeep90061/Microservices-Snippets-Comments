import express from 'express';
import cors from 'cors';

const app=express();
const PORT=8002;

app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173"
}))
const snippets={};
app.get("/events",(_,res)=>{
    res.status(200).json(snippets);
})
app.post("/events",(req,res)=>{
    const{type,data}=req.body;
    if(type==="Snippet Created"){
        const{id,title}=data;
        snippets[id]={id,title,comments:[]};
    }
    if(type==="Comment Created"){
        const{id,content,snippetId}=data;
        snippets[snippetId].comments.push({id,content});
    }
    // console.log(snippets);
    res.status(200).json({});
})

app.listen(PORT,()=>{
    console.log(`Server listen at port ${PORT}`);
})