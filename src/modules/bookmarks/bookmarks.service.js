import * as repo from './bookmarks.repository.js';

export const createBookmark = async (data) => {
  try {
    const rows = await repo.create({
      userId: data.userId,
      storyId: data.storyId
    });
    return rows[0];
  } catch (err) {

    if (err?.code === '23505') {
      throw new Error('Bookmark already exists');
    }
    throw err;
  }
};

export const getBookmarksByUserId = async (userId) => {
  return repo.findByUserId(userId);
};

export const deleteBookmark = async (bookmarkId) => {
  await repo.remove(bookmarkId);
};

export const deleteBookmarkByUserStory = async (userId, storyId) => {
  await repo.removeByUserStory(userId, storyId);
};
