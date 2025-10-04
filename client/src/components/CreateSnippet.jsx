import React, { use, useEffect, useState } from "react";
import axios from "axios";
import CreateComment from "./CreateComment";

const CreateSnippet = () => {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [snippets, setSnippets] = useState({});

  const fetchSnippets = async () => {
    try {
      const res = await axios.get("http://localhost:8002/events");
      // console.log(res);
      // console.log(res.data?.snippets);
      // console.log(Object.keys(res.data?.snippets).length > 0)
      // if(Object.keys(res.data?.snippets).length > 0) setSnippets(res.data.snippets);
      setSnippets(res.data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createSnippet = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/v1/snippet", {
        title,
        code,
      });
      await fetchSnippets();
      alert("Snippet created successfully!");
      // console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSnippets();
  }, []);

  return (
    <div className="mt-10">
      {/* {console.log('snippets', snippets)} */}
      <form onSubmit={createSnippet} className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border rounded px-2 py-1 w-fit"
        />
        <textarea
          placeholder="write a code snippet..."
          className="border rounded px-2 py-1"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button className="w-fit bg-black text-white px-6 py-2 rounded cursor-pointer">
          Add
        </button>
      </form>

      {Object.keys(snippets).length > 0 && (
        <div>
          {Object.entries(snippets).map(
            (
              [id, snippet] // <-- Use Object.entries()
            ) => (
              <div key={id} className="p-3 border rounded mt-4">
                <h1 className="font-bold text-xl">{snippet.title}</h1>
                <CreateComment
                  snippet={snippet}
                  onCommentAdded={fetchSnippets}
                />
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default CreateSnippet;
