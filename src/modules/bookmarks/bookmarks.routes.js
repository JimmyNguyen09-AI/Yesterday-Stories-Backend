import { Router } from 'express';
import * as controller from './bookmarks.controller.js';

const router = Router();
router.post('/', controller.create);
router.get('/user/:userId', controller.getByUserId);
router.delete('/:bookmarkId', controller.remove);
router.delete('/user/:userId/story/:storyId', controller.removeByUserStory);

export default router;
