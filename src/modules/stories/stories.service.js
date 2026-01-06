import * as repo from './stories.repository.js';

export const getAllStories = async () => repo.findAll();

export const getStoryById = async (id) => {
  const rows = await repo.findById(id);
  if (!rows.length) throw new Error('Story not found');
  return rows[0];
};

export const getStoriesByUserId = async (userId) => repo.findByUserId(userId);

export const createStory = async (data) => {
  const rows = await repo.create({
    userId: data.userId,
    title: data.title,
    content: data.content,
    location: data.location ?? null
  });
  return rows[0];
};

export const updateStory = async (id, data) => {
  const rows = await repo.update(id, data);
  if (!rows.length) throw new Error('Story not found');
  return rows[0];
};

export const deleteStory = async (id) => {
  await repo.remove(id);
};
