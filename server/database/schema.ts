import { integer, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
})

export const achievements = sqliteTable('achievements', {
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  itemId: text('item_id').notNull(),
  xp: integer('xp').notNull(),
  earnedAt: integer('earned_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
}, table => [primaryKey({ columns: [table.userId, table.itemId] })])

export const battleScores = sqliteTable('battle_scores', {
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  battleId: text('battle_id').notNull(),
  score: integer('score').notNull(),
  matched: integer('matched').notNull(),
  size: integer('size').notNull(),
  source: text('source').notNull(),
  submittedAt: integer('submitted_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()),
}, table => [primaryKey({ columns: [table.userId, table.battleId] })])

export const duels = sqliteTable('duels', {
  code: text('code').primaryKey(),
  battleId: text('battle_id').notNull(),
  isPublic: integer('is_public', { mode: 'boolean' }).notNull(),
  hostId: integer('host_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  guestId: integer('guest_id').references(() => users.id, { onDelete: 'cascade' }),
  hostSeenAt: integer('host_seen_at', { mode: 'timestamp_ms' }).notNull(),
  guestSeenAt: integer('guest_seen_at', { mode: 'timestamp_ms' }),
  hostProgress: integer('host_progress').notNull().default(0),
  guestProgress: integer('guest_progress').notNull().default(0),
  startsAt: integer('starts_at', { mode: 'timestamp_ms' }),
  endsAt: integer('ends_at', { mode: 'timestamp_ms' }),
  rematch: text('rematch'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()),
})

export const duelEntries = sqliteTable('duel_entries', {
  code: text('code').notNull().references(() => duels.code, { onDelete: 'cascade' }),
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  score: integer('score').notNull(),
  matched: integer('matched').notNull(),
  size: integer('size').notNull(),
  source: text('source').notNull(),
  submittedAt: integer('submitted_at', { mode: 'timestamp_ms' }).notNull(),
}, table => [primaryKey({ columns: [table.code, table.userId] })])
