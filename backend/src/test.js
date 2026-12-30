import express from "express";
import postRoute from "../routes/post.route.js"
import userRoute from "../routes/user.route.js"

export const app = express();
 app.use(express.json())


 app.use("/api/v1/post",postRoute)
 app.use("/api/v1",userRoute)
//  const nextId = 4





  
//   app.get("/api/v1/single/:id", (req,res) =>{

//   const id = Number(req.params.id)
  
//     console.log(id);
//     const post = posts.find((po) => po.id === id)
//       if(!post){
//          return res.status(400).json({message:"data not found"})
//       }
   
//     res.status(200).json(post);
// })

// app.post("/api/v1/newdata", (req, res) => {

//   const {title,status} = req.body ?? {}

//   console.log(title);
  
// if (!title) {
//     return res.status(400).json({ message: "something went wrong" });
//   }

//    const newPost = {
//     id:nextId,
//     title,
//     status: status === "pub" ? "published":"draft"
//    }

//    posts.push(newPost)
//     res.status(200).json(newPost);

//   // const newPost = {
//   //   id:nextId,
//   //   title,"published":"draft"
//   //   status: status === "pub" ? 
//   // }



//   // posts.push(newPost);
//   // res.status(201).json(newPost);
// });

// const age = 18



// let result = 18 === age ? "true":"false"

// console.log(result);
// app.get("/api/v1/user" ,(req,res) =>
//       {
//       const {status} = req.query

//       console.log(status);
      
//       let result = posts;
//        if (status) {
//       result = result.filter((p) => p.status === status);
//     }
//         res.status(200).json(result)
//   })

