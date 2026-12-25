import express from "express";

export const app = express();
 app.use(express.json())

const nextId = 3
let posts = [
  { id: 1, title: "Intro to Node", status: "published" },
  { id: 2, title: "Express Basics", status: "draft" },
];


app.get("/api/v1/user" ,(req,res) =>
    {
      const {status} = req.query

      console.log(status);
      
      let result = posts;
       if (status) {
    result = result.filter((p) => p.status === status);
  }
      res.status(200).json(result)
})

app.get("/api/v1/single/:id", (req,res) =>{
    const id = Number(req.params.id)
    if (Number.isNaN(id)) {
        return res.status(400).json({message:"id must be a number"})
        
      
    }
    
    console.log(id);
     const post = posts.find((p) => p.id === id);
      if (!post) {
        return res.status(400).json({message:"data not found"})
      
    }
    res.status(200).json(post);
})

app.post("/api/v1/newdata", (req, res) => {
  const { title, status } = req.body ?? {};
   console.log(title,status);
   
  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newPost = {
    id:nextId,
    title,
    status: status === "pub" ? "published":"draft"
  }



  posts.push(newPost);
  res.status(201).json(newPost);
});