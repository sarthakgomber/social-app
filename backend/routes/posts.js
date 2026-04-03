const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");

router.get("/", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;

  const posts = await Post.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Post.countDocuments();

  res.json({ posts, total, page, pages: Math.ceil(total / limit) });
});

router.post("/", protect, upload.single("image"), async (req, res) => {
  const { text } = req.body;
  const image = req.file?.path || "";

  if (!text && !image)
    return res.status(400).json({ message: "Post must have text or an image" });

  const post = await Post.create({
    user: req.user._id,
    username: req.user.username,
    text: text || "",
    image,
  });

  res.status(201).json(post);
});

router.put("/:id/like", protect, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const username = req.user.username;
  const liked = post.likes.includes(username);

  if (liked) {
    post.likes = post.likes.filter((u) => u !== username);
  } else {
    post.likes.push(username);
  }

  await post.save();
  res.json({ likes: post.likes });
});

router.post("/:id/comment", protect, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: "Comment cannot be empty" });

  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const comment = {
    user: req.user._id,
    username: req.user.username,
    text,
  };

  post.comments.push(comment);
  await post.save();

  res.status(201).json(post.comments[post.comments.length - 1]);
});

router.delete("/:id", protect, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  if (post.user.toString() !== req.user._id.toString())
    return res.status(403).json({ message: "Not authorized" });

  await post.deleteOne();
  res.json({ message: "Post deleted" });
});

module.exports = router;
