import { db } from '../../config/database.js';
import { bookmarks, stories, users } from '../../db/schema.js';
import { eq, desc, and } from 'drizzle-orm';

export const create = (data) => {
  return db.insert(bookmarks).values(data).returning();
};

export const remove = (bookmarkId) => {
  return db.delete(bookmarks).where(eq(bookmarks.bookmarkId, bookmarkId));
};

export const removeByUserStory = (userId, storyId) => {
  return db
    .delete(bookmarks)
    .where(and(eq(bookmarks.userId, userId), eq(bookmarks.storyId, storyId)));
};

export const findByUserId = (userId) => {
  return db
    .select({
      bookmarkId: bookmarks.bookmarkId,
      dateAdded: bookmarks.dateAdded,
      storyId: stories.storyId,
      title: stories.title,
      content: stories.content,
      location: stories.location,
      uploadDate: stories.uploadDate,
      authorUserId: users.userId,
      authorUsername: users.username
    })
    .from(bookmarks)
    .innerJoin(stories, eq(bookmarks.storyId, stories.storyId))
    .innerJoin(users, eq(stories.userId, users.userId))
    .where(eq(bookmarks.userId, userId))
    .orderBy(desc(bookmarks.dateAdded));
};
