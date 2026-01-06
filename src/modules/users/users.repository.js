import { db } from '../../config/database.js';
import { users } from '../../db/schema.js';
import { eq } from 'drizzle-orm';

export const findAll = () => {
  return db.select().from(users);
};

export const findById = (id) => {
  return db.select().from(users).where(eq(users.userId, id));
};

export const findByEmail = (email) => {
  return db.select().from(users).where(eq(users.email, email));
};

export const create = (data) => {
  return db.insert(users).values(data).returning();
};

export const update = (id, data) => {
  return db
    .update(users)
    .set(data)
    .where(eq(users.userId, id))
    .returning();
};

export const remove = (id) => {
  return db.delete(users).where(eq(users.userId, id));
};
