const Post = require("../models/post.model");


module.exports.createBlog = (req, res) => {

    const newPost = new Post({
        userId: req.user.id,          
        title: req.body.title,
        content: req.body.content,   
        comments: []               
    });

    newPost.save()
        .then(savedPost => {
            return res.status(201).send(savedPost);
        })
        .catch(err => {
            console.error("Error saving blog post:", err);
            return res.status(500).send({ error: "Failed to save the blog post" });
        });
};


module.exports.viewAllBlogs = (req, res) => {

    Post.find({})
        .then(posts => {

            if (posts.length === 0) {
                return res.status(200).send({ message: "No blog posts found" });
            } else {
                return res.status(200).send({ posts });
            }

        })
        .catch(err => {
            console.error("Error fetching blog posts:", err);
            return res.status(500).send({ error: "Error fetching blog posts" });
        });

};


module.exports.viewBlogById = (req, res) => {

    Post.findById(req.params.id)
        .then(foundBlog => {
            if (!foundBlog) {
                return res.status(404).send({ error: "Blog post not found" });
            }
            return res.status(200).send({ foundBlog });
        })
        .catch(err => {
            console.error("Error fetching the blog post:", err);
            return res.status(500).send({ error: "Failed to fetch blog post" });
        });

};


module.exports.updateBlog = (req, res) => {

    const blogUpdates = {
        title: req.body.title,
        content: req.body.content,
        author: req.body.author
    };

    Post.findByIdAndUpdate(req.params.id, blogUpdates, { new: true })
        .then(updatedBlog => {

            if (!updatedBlog) {
                return res.status(404).send({ error: "Blog post not found" });
            }

            return res.status(200).send({
                message: "Blog post updated successfully",
                updatedBlog
            });

        })
        .catch(err => {
            console.error("Error updating blog post:", err);
            return res.status(500).send({ error: "Error updating blog post" });
        });
};



module.exports.deleteBlog = (req, res) => {
    const postId = req.params.id;

    Post.findById(postId)
        .then(post => {
            if (!post) {
                return res.status(404).send({ error: "Blog post not found" });
            }

            if (req.user.isAdmin || post.userId === req.user.id) {
                return Post.deleteOne({ _id: postId })
                    .then(deletedResult => {
                        if (deletedResult.deletedCount < 1) {
                            return res.status(400).send({ error: "No blog post deleted" });
                        }
                        return res.status(200).send({ message: "Blog post deleted successfully" });
                    });
            } else {
                return res.status(403).send({ error: "Action forbidden: Not authorized to delete this post" });
            }
        })
        .catch(err => {
            console.error("Error deleting blog post:", err);
            return res.status(500).send({ error: "Error deleting blog post" });
        });
};



module.exports.addComment = (req, res) => {
    const {  comment } = req.body;
    const { postId } = req.params;
    if (!comment || comment.trim() === "") {
        return res.status(400).send({ error: "Comment cannot be empty" });
    }

    const newComment = {
        userId: req.user.id,
        comment: comment
    };

    Post.findByIdAndUpdate(
        postId,
        { $push: { comments: newComment } },
        { new: true } 
    )
    .then(updatedPost => {
        if (!updatedPost) {
            return res.status(404).send({ error: "Post not found" });
        }
        return res.status(201).send({
            message: "Comment added successfully",
            updatedPost
        });
    })
    .catch(err => {
        console.error("Error adding comment:", err);
        return res.status(500).send({ error: "Failed to add comment" });
    });
};

module.exports.viewBlogsWithComments = (req, res) => {
    Post.find({})
        .then(posts => {
            if (!posts || posts.length === 0) {
                return res.status(200).send({ message: "No blog posts found" });
            }

            // Return all posts along with their embedded comments
            return res.status(200).send({ posts });
        })
        .catch(err => {
            console.error("Error fetching blog posts:", err);
            return res.status(500).send({ error: "Failed to fetch blog posts" });
        });
};


module.exports.removeComment = (req, res) => {
    const { postId, commentId } = req.params;
     if (!req.user.isAdmin) {
        return res.status(403).send({ error: "Action forbidden: Admins only" });
    }

    Post.findByIdAndUpdate(
        postId,
        { $pull: { comments: { _id: commentId } } },
        { new: true } 
    )
    .then(updatedPost => {
        if (!updatedPost) {
            return res.status(404).send({ error: "Post not found" });
        }

        return res.status(200).send({
            message: "Comment deleted successfully",
            updatedPost
        });
    })
    .catch(err => {
        console.error("Error deleting comment:", err);
        return res.status(500).send({ error: "Failed to delete comment" });
    });
};
