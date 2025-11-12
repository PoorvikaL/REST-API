const express=require("express");
const app=express();
const port=8080;
const path=require("path");  //to use public,views folder inside index file we use this line
const { v4: uuidv4 } =require('uuid');
const methodOverride=require("method-override");
// uuidv4();


// to parse the data coming so that express understands

app.use(express.urlencoded({ extended:true }));
app.use(methodOverride("_method"));

app.set("view engine","ejs"); //
app.set("views",path.join(__dirname,"views")); //path for view

app.use(express.static(path.join(__dirname,"public"))); //path for public


let posts= [
    {
        id : uuidv4(),
        username : "apnacollege",
        content : "i love coding"
    },
     {
        id : uuidv4(),
        username : "poorvi",
        content : "be consistent"
    },
     {
        id : uuidv4(),
        username : "rahul",
        content : "hardwork"
    }
];

app.get("/posts",(req,res)=> {
    res.render("index.ejs",{posts});
});

app.get("/posts/new",(req,res)=> {
    res.render("new.ejs");
});

app.post("/posts",(req,res)=> {
    let { username,content} = req.body;
    let id=uuidv4();
    posts.push({id,username,content});
    // res.send("post request is working");
    res.redirect("/posts");
});

app.get("/posts/:id",(req,res)=> {
    let {id}=req.params;
    let post=posts.find((p)=> id === p.id);
    res.render("show.ejs", {post});
});

app.patch("/posts/:id",(req,res) => {
    let {id}=req.params;
    let newcontent=req.body.content;
    let post=posts.find((p)=> id === p.id);
    post.content=newcontent;
    console.log(post);
    // console.log(newcontent);
    // console.log(id);
    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res)=> {
    let { id }=req.params;
    let post=posts.find((p)=> id === p.id);
    res.render("edit.ejs",{post});
});

app.delete("/posts/:id",(req,res)=> {
    let { id }=req.params;
   // let post=posts.find((p)=> id === p.id);
   posts = posts.filter((p)=> id !== p.id);
    //res.send("succesfully deleted");
    res.redirect("/posts");
});

app.listen(port,() => {
    console.log(`listening to the port${port}`);
});