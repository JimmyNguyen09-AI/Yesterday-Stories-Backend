import { db } from '../../config/database.js';
import { stories, users } from '../../db/schema.js';
import { eq, desc } from 'drizzle-orm';

export const findAll = () => {
  return db
    .select({
      storyId: stories.storyId,
      userId: stories.userId,
      title: stories.title,
      content: stories.content,
      location: stories.location,
      uploadDate: stories.uploadDate,
      username: users.username,
      email: users.email
    })
    .from(stories)
    .innerJoin(users, eq(stories.userId, users.userId))
    .orderBy(desc(stories.uploadDate));
};

export const findById = (id) => {
  return db
    .select()
    .from(stories)
    .where(eq(stories.storyId, id));
};

export const findByUserId = (userId) => {
  return db
    .select()
    .from(stories)
    .where(eq(stories.userId, userId))
    .orderBy(desc(stories.uploadDate));
};

export const create = (data) => {
  return db.insert(stories).values(data).returning();
};

export const update = (id, data) => {
  return db
    .update(stories)
    .set(data)
    .where(eq(stories.storyId, id))
    .returning();
};

export const remove = (id) => {
  return db.delete(stories).where(eq(stories.storyId, id));
};
