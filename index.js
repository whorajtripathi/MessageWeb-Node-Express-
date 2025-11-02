const express=require("express");
const app=express();
const path=require("path");

const port=8080;

app.use(express.urlencoded({extended:true}));   

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

// ------------------------------------------------



let posts=[

    {
        id:"1a",
        name:"anjali",
        roll:"1"
    },
    {
        id:"2b",
        name:"nikita",
        roll:"2"
    },
    {
        id:"3b",
        name:"mainsh",
        roll:"3"
    },
    {
        id:"4dd",
        name:"om",
        roll:"4"
    }
];


app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

app.get("/posts/new",(req,res)=>{
    res.render("newpost.ejs",{posts});
})

app.post("/posts",(req,res)=>{
    let {name,roll}=req.body;
    posts.push({name,roll});
    res.redirect("/posts");
})

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);    
    res.render("show.ejs",{post});
})

//UPDATE

app.patch("posts/:id",(req,res)=>{
    let {id}=req.params;
    let newContent=req.body.roll;
    let post=posts.find((p)=>id===p.id);
    post.roll=newContent;
    res.send("path working");
})

app.get("posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("editpost.ejs",{post});
}

)

// ----------------------------------------------------------------------------------------

app.listen(port,()=>{
    console.log("Listening-> 8080");
});

