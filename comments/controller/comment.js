import { randomBytes } from 'crypto';
import { commentsBD } from '../database/index.js';
import axios from 'axios';
export const createComment = async(req, res) => {
    const commentId = randomBytes(4).toString('hex');
    const { text } = req.body;
    const snippetId = req.params.id;

    const comments = commentsBD[snippetId] || [];
    // console.log(snippetId);
    //create comments
    comments.push({ commentId, text });
    commentsBD[snippetId] = comments;

    //best place to publish an event
    await axios.post("http://localhost:8005/events",{
            type:"Comment Created",
            data:{
                id:commentId,
                content:text,
                snippetId,
            },
        })

    return res.status(201).json({ message: "Comment created successfully", comment: { commentId, text } });
}

export const getCommentBySnippetId = (req, res) => {
    const snippetId = req.params.id;
    return res.status(200).json(commentsBD[snippetId] || [] );
}   