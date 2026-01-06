import * as service from './bookmarks.service.js';
import { createBookmarkSchema } from './bookmarks.validation.js';

export const create = async (req, res) => {
  const body = createBookmarkSchema.parse(req.body);
  const data = await service.createBookmark(body);
  res.status(201).json(data);
};

export const getByUserId = async (req, res) => {
  const data = await service.getBookmarksByUserId(Number(req.params.userId));
  res.json(data);
};

export const remove = async (req, res) => {
  await service.deleteBookmark(Number(req.params.bookmarkId));
  res.json({ message: 'Bookmark deleted' });
};

// Optional: xóa theo (userId, storyId)
export const removeByUserStory = async (req, res) => {
  await service.deleteBookmarkByUserStory(
    Number(req.params.userId),
    Number(req.params.storyId)
  );
  res.json({ message: 'Bookmark deleted' });
};
