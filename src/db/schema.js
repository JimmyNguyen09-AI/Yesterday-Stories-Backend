import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  timestamp,
  numeric,
  uniqueIndex
} from 'drizzle-orm/pg-core';

/* ================= USERS ================= */
export const users = pgTable('users', {
  userId: serial('user_id').primaryKey(),
  username: varchar('username', { length: 50 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  role: varchar('role', { length: 20 }).default('user'),
  createdAt: timestamp('created_at').defaultNow()
}, (t) => ({
  emailUnique: uniqueIndex('users_email_unique').on(t.email),
  usernameUnique: uniqueIndex('users_username_unique').on(t.username)
}));

/* ================= OAUTH ACCOUNTS ================= */
export const oauthAccounts = pgTable('oauth_accounts', {
  oauthId: serial('oauth_id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.userId, { onDelete: 'cascade' }),
  provider: varchar('provider', { length: 50 }).notNull(),
  providerUid: varchar('provider_uid', { length: 255 }).notNull(),
  accessToken: varchar('access_token', { length: 2048 })
}, (t) => ({
  providerUnique: uniqueIndex('oauth_provider_uid_unique')
    .on(t.provider, t.providerUid)
}));

/* ================= STORIES ================= */
export const stories = pgTable('stories', {
  storyId: serial('story_id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.userId, { onDelete: 'cascade' }),
  title: varchar('title', { length: 200 }).notNull(),
  content: text('content').notNull(),
  location: varchar('location', { length: 200 }),
  uploadDate: timestamp('upload_date').defaultNow()
});

/* ================= BOOKMARKS ================= */
export const bookmarks = pgTable('bookmarks', {
  bookmarkId: serial('bookmark_id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.userId, { onDelete: 'cascade' }),
  storyId: integer('story_id')
    .notNull()
    .references(() => stories.storyId, { onDelete: 'cascade' }),
  dateAdded: timestamp('date_added').defaultNow()
}, (t) => ({
  uniqueBookmark: uniqueIndex('bookmark_user_story_unique')
    .on(t.userId, t.storyId)
}));

/* ================= PAYMENT GATEWAYS ================= */
export const paymentGateways = pgTable('payment_gateways', {
  gatewayId: serial('gateway_id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  apiUrl: varchar('api_url', { length: 500 }).notNull()
});

/* ================= ADVERTISEMENTS ================= */
export const advertisements = pgTable('advertisements', {
  advertId: serial('advert_id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.userId, { onDelete: 'cascade' }),
  title: varchar('title', { length: 200 }).notNull(),
  content: text('content').notNull(),
  tokenId: varchar('token_id', { length: 255 }),
  gatewayId: integer('gateway_id')
    .references(() => paymentGateways.gatewayId, { onDelete: 'set null' }),
  createdAt: timestamp('created_at').defaultNow()
});

/* ================= BOOKINGS ================= */
export const bookings = pgTable('bookings', {
  bookingId: serial('booking_id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.userId, { onDelete: 'cascade' }),
  advertId: integer('advert_id')
    .notNull()
    .references(() => advertisements.advertId, { onDelete: 'cascade' }),
  bookingDate: timestamp('booking_date').defaultNow(),
  status: varchar('status', { length: 50 }).default('pending')
});

/* ================= PAYMENTS ================= */
export const payments = pgTable('payments', {
  paymentId: serial('payment_id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.userId, { onDelete: 'cascade' }),
  bookingId: integer('booking_id')
    .notNull()
    .references(() => bookings.bookingId, { onDelete: 'cascade' }),
  amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),
  status: varchar('status', { length: 50 }).default('pending'),
  createdAt: timestamp('created_at').defaultNow()
});

/* ================= SYS VALIDATION CHECKS ================= */
export const sysValidationChecks = pgTable('sys_validation_checks', {
  validationId: serial('validation_id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.userId, { onDelete: 'cascade' }),
  checkType: varchar('check_type', { length: 100 }).notNull(),
  checkStatus: varchar('check_status', { length: 50 }).notNull(),
  checkDate: timestamp('check_date').defaultNow()
});
