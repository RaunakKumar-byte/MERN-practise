import axios from "axios";

const API=axios.create({
    baseURL: "http://localhost:8080",
});


//get post
export const getPosts=()=>API.get("/posts");

//create post
export const createPost=(postData)=>
    API.post("/posts",postData);