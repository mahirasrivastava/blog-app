const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const { title, content } = req.body;

  const post = new Post({
    title,
    content,
    author: req.user.id
  });

  await post.save();

  res.json({ message: "Post created", post });
});

router.get("/", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

module.exports = router;
