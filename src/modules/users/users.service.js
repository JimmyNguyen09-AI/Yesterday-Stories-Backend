import * as repo from './users.repository.js';
import bcrypt from 'bcrypt';

export const getAllUsers = async () => {
  return repo.findAll();
};

export const getUserById = async (id) => {
  const rows = await repo.findById(id);
  if (!rows.length) {
    throw new Error('User not found');
  }
  return rows[0];
};

export const createUser = async (data) => {
  const existed = await repo.findByEmail(data.email);
  if (existed.length) {
    throw new Error('Email already exists');
  }

  const passwordHash = await bcrypt.hash(data.password, 10);

  const rows = await repo.create({
    username: data.username,
    email: data.email,
    passwordHash,
    role: 'user'
  });

  return rows[0];
};

export const updateUser = async (id, data) => {
  const payload = { ...data };

  if (data.password) {
    payload.passwordHash = await bcrypt.hash(data.password, 10);
    delete payload.password;
  }

  const rows = await repo.update(id, payload);
  if (!rows.length) {
    throw new Error('User not found');
  }

  return rows[0];
};

export const deleteUser = async (id) => {
  await repo.remove(id);
};
