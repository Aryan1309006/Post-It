const postService = require("../services/post.service");

async function explore(req, res) {
  const posts = await postService.getExplorePosts(req.user.userid);
  res.json({ posts });
}

async function getById(req, res) {
  const post = await postService.findByIdWithUser(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  if (post.author._id.toString() !== req.user.userid) {
    return res.status(403).json({ error: "You cannot edit this post" });
  }

  res.json({ post });
}

async function create(req, res) {
  const caption = typeof req.body.caption === "string" ? req.body.caption.trim() : "";
  if (!caption) {
    return res.status(400).json({ error: "Post caption is required" });
  }

  const postData = { author: req.user.userid, caption };
  if (req.file) {
    postData.media = [{ url: req.file.path, type: "image" }];
  }

  const post = await postService.createApiPost(postData, req.user.userid);
  res.status(201).json({ post });
}

async function update(req, res) {
  const post = await postService.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  if (post.author.toString() !== req.user.userid) {
    return res.status(403).json({ error: "You cannot edit this post" });
  }

  if (typeof req.body.caption === "string") {
    const caption = req.body.caption.trim();
    if (!caption) {
      return res.status(400).json({ error: "Post caption is required" });
    }
    post.caption = caption;
  }
  if (req.file) {
    post.media = [{ url: req.file.path, type: "image" }];
  }

  await postService.saveWithUser(post);
  res.json({ post });
}

async function remove(req, res) {
  const post = await postService.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  if (post.author.toString() !== req.user.userid) {
    return res.status(403).json({ error: "You cannot delete this post" });
  }

  await postService.deletePost(req.params.id, req.user.userid);
  res.sendStatus(204);
}

async function toggleLike(req, res) {
  const post = await postService.toggleLike(req.params.id, req.user.userid, true);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json({ post });
}

module.exports = { explore, getById, create, update, remove, toggleLike };
