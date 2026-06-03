const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const cors = require("cors");

app.use(express.urlencoded({ extended: true}));
app.use(express.json());
app.use(cors());

// app.set("view engine", "ejs");
// app.set("views",path.join(__dirname,"views"));
// app.use(express.static(path.join(__dirname,"public")));

let posts=[
    {
        id:"1a",
        username: "apna college",
        content: "I love Codeing"
    },
    {
        id:"2b",
        username: "Raunak Kumar",
        content:"I love hard wrku"
    }
    ,
    {
        id:"3c",
        username: "Rohit Kumar",
        content:" hard wrku"
    }
]
app.get("/posts", (req, res)=>{
    res.json(posts);
})

app.get("/posts/new",(req, res)=>{
    res.render("new.ejs");
})

app.post("/posts",(req, res)=>{
    let {username, content}=req.body;
    let newPost={
        id: Math.random().toString(),
        username,
        content
    }
    posts.push(newPost);
    res.json(newPost);
})

app.get("/posts/:id",(req, res)=>{
    let {id}=req.params;

    let post=posts.find((p)=>id===p.id);

    res.json(post);
})
app.listen(port, ()=>{
    console.log("listening to port : 8080");
});
