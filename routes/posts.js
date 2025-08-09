import express from 'express'; 
import { getPosts, getPost, createPost, updatePost, deletePost } from '../controllers/postController.js';
const router = express.Router();



// get all posts
router.get('/', getPosts);

// get a single post by id
router.get('/:id', getPost);

// add a new post
router.post('/', createPost);

// Update post
router.put('/:id', updatePost);

// Delete post
router.delete('/:id', deletePost);


export default router;
