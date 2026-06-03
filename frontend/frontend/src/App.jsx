import { useEffect, useState } from "react";

import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

import {
    getPosts,
    createPost,
} from "./services/api";

function App() {

    const [posts, setPosts] = useState([]);


    // LOAD POSTS
    useEffect(() => {

        const loadPosts = async () => {

            try {

                const res = await getPosts();

                setPosts(res.data);

            } catch (err) {

                console.log(err);

            }
        };

        loadPosts();

    }, []);


    // ADD POST
    const addPost = async (postData) => {

        try {

            await createPost(postData);

            const updatedPosts = await getPosts();

            setPosts(updatedPosts.data);

        } catch (err) {

            console.log(err);

        }
    };


    return (

        <div className="app">

            <h1>MERN CRUD APP</h1>

            <PostForm addPost={addPost} />

            <hr />

            <PostList posts={posts} />

        </div>
    );
}

export default App;