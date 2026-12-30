import { Router } from "express";
let posts = [
  { id: 1, title: "Intro to Node", status: "published" },
  { id: 2, title: "Express Basics", status: "draft" },
  { id: 3, title: "Express to Basics", status: "draft" },
];
const router = Router();
 const nextId = 4

router.route("/getallpost").get((req, res) => {
  const { status } = req.query;

  console.log(status);

  let result = posts;
  if (status) {
    result = result.filter((p) => p.status === status);
  }
  res.status(200).json(result);
});

router.route("/getpost/:id").get((req, res) => {
  const id = Number(req.params.id);
 

  console.log(id);
  const post = posts.find((po) => po.id === id);
  if (!post) {
    return res.status(400).json({ message: "data not found" });
  }

  res.status(200).json(post);
});


router.route("/deletepost/:id").delete(   (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "ID must be a number" });
  }

  let exits = posts.find((p) =>p.id === id)
  if(!exits){
    return res.status(404).json(({message:" post not found"}))
  }

  posts = posts.filter((p) => p.id !== id)
  res.status(200).json(posts)

});



export default router;
