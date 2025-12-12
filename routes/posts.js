import express from 'express';
import { getPosts , createPost ,updatePost ,deletePost , likePost} from '../controllers/postController.js';

 
const router = express.Router();



router.get('/',getPosts);
router.post('/',createPost);
router.delete('/:id',deletePost);
router.patch('/:id/likePost',likePost);
router.patch('/:id', updatePost)


export default router;
