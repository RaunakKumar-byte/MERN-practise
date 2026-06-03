import "./PostForm.css";
import { useState } from "react";

function PostForm({ addPost }) {

    const [username, setUsername] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = () => {

        addPost({
            username,
            content,
        });

        setUsername("");
        setContent("");
    };

    return (

        <div className="form-container">

            <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) =>
                    setUsername(e.target.value)
                }
            />

            <textarea
                placeholder="Write your post..."
                value={content}
                onChange={(e) =>
                    setContent(e.target.value)
                }
            />

            <button onClick={handleSubmit}>
                Add Post
            </button>

        </div>
    );
}

export default PostForm;