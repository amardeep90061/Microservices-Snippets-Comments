import React, { useState } from "react";
import axios from "axios";

const CreateComment = ({ snippet, onCommentAdded }) => {
  const [text, setText] = useState("");

  const addComment = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const res = await axios.post(
        `http://localhost:8001/api/v1/snippet/${snippet.id}/comment`,
        { text } 
      );

      if (onCommentAdded) {
          await onCommentAdded(); 
      }

      setText('');

    } catch (error) {
      console.error("Error adding comment:", error); 
    }
  };

  return (
    <div className="mt-3">
      <ul className="list-disc pl-5">
        {
          snippet.comments.map((comment, index) => (
            <li className="text-sm" key={comment.id || index}>
                {comment.content} 
            </li>
          ))
        }
      </ul>
      {/* ... rest of the form ... */}
      <form onSubmit={addComment} className="mt-3 flex items-center gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          type="text"
          placeholder="Add comment"
          className="border rounded px-2"
        />
        <button type="submit" className="bg-black text-white px-4 py-1 rounded">
            Add
        </button>
      </form>
    </div>
  );
};

export default CreateComment;