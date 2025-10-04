import express from 'express';
import commentRouter from './routes/comment.js';
import cors from 'cors';  

const app = express();
const PORT = process.env.PORT || 8001;

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cors({
  http:"http://localhost:5173"
}));

app.post("/events",(req,res)=>{
  console.log("Received Event",req.body.type);
  return res.status(200).json({});
})
app.use("/api/v1/snippet", commentRouter);

"http://localhost:8001/api/v1/snippet/:id/comment"


app.get('/', (req, res) => {
  res.send('Hello from the main service!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}); 