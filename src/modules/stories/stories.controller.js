import * as service from './stories.service.js';
import { createStorySchema, updateStorySchema } from './stories.validation.js';

export const getAll = async (req, res) => {
  const data = await service.getAllStories();
  res.json(data);
};

export const getById = async (req, res) => {
  const story = await service.getStoryById(Number(req.params.id));
  res.json(story);
};

export const getByUserId = async (req, res) => {
  const data = await service.getStoriesByUserId(Number(req.params.userId));
  res.json(data);
};

export const create = async (req, res) => {
  const body = createStorySchema.parse(req.body);
  const story = await service.createStory(body);
  res.status(201).json(story);
};

export const update = async (req, res) => {
  const body = updateStorySchema.parse(req.body);
  const story = await service.updateStory(Number(req.params.id), body);
  res.json(story);
};

export const remove = async (req, res) => {
  await service.deleteStory(Number(req.params.id));
  res.json({ message: 'Story deleted' });
};
