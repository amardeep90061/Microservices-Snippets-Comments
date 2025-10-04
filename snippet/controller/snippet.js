import { get } from 'http';
import { snippets } from '../database/index.js';
import {randomBytes} from 'crypto';
import axios from 'axios';

//create a snippet
export const createSnippet = async(req,res) => {
   const id=randomBytes(4).toString('hex');
   const {title,code}= req.body;
   snippets[id]={id,title,code};

    await axios.post("http://localhost:8005/events",{
        type:"Snippet Created",
        data:{
            id,
            title,
        },
    })

   return res.status(201).json({message:"Snippet created successfully",snippet:snippets[id]});
}

export const getSnippet=(_,res)=>{
    return res.status(200).json({snippets});
}