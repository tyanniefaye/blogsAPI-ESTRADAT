const express = require("express");
const postController = require("../controllers/post.controllers");
const {verify, verifyAdmin} = require("../middleware/auth");


const router = express.Router();

router.post("/create", verify, postController.createBlog);
router.post("/viewAll", verify, postController.viewAllBlogs);
router.post("/viewAll/:id", verify, postController.viewBlogById);
router.patch("/updateBlog/:id", verify, postController.updateBlog);
router.delete("/deleteBlog/:id", verify, postController.deleteBlog);
router.post("/addComment/:postId", verify, postController.addComment);
router.post("/viewComment/:postId", verify, postController.viewBlogsWithComments);
router.delete("/:postId/removeComment/:commentId", verify, verifyAdmin, postController.removeComment);

module.exports = router;
