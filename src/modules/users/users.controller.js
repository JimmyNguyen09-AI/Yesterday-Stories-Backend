import * as service from './users.service.js';
import {
  createUserSchema,
  updateUserSchema
} from './users.validation.js';

export const getAll = async (req, res) => {
  const users = await service.getAllUsers();
  res.json(users);
};

export const getById = async (req, res) => {
  const user = await service.getUserById(Number(req.params.id));
  res.json(user);
};

export const create = async (req, res) => {
  const body = createUserSchema.parse(req.body);
  const user = await service.createUser(body);
  res.status(201).json(user);
};

export const update = async (req, res) => {
  const body = updateUserSchema.parse(req.body);
  const user = await service.updateUser(Number(req.params.id), body);
  res.json(user);
};

export const remove = async (req, res) => {
  await service.deleteUser(Number(req.params.id));
  res.json({ message: 'User deleted' });
};
