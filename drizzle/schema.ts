import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(), openId: varchar("openId", { length: 64 }).notNull().unique(), name: text("name"), email: varchar("email", { length: 320 }), loginMethod: varchar("loginMethod", { length: 64 }), teamRole: varchar("teamRole", { length: 64 }), role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(), lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

const contentBase = { id: int("id").autoincrement().primaryKey(), slug: varchar("slug", { length: 180 }).notNull().unique(), title: varchar("title", { length: 240 }).notNull(), excerpt: text("excerpt"), body: text("body"), imageUrl: text("imageUrl"), status: mysqlEnum("status", ["draft", "published"]).default("draft").notNull(), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull() };
export const tours = mysqlTable("tours", { ...contentBase, duration: varchar("duration", { length: 80 }), region: varchar("region", { length: 120 }) });
export const destinations = mysqlTable("destinations", { ...contentBase, region: varchar("region", { length: 120 }), mapLabel: varchar("mapLabel", { length: 180 }) });
export const vehicles = mysqlTable("vehicles", { ...contentBase, capacity: varchar("capacity", { length: 80 }), comfort: varchar("comfort", { length: 180 }), useCase: varchar("useCase", { length: 180 }) });
export const testimonials = mysqlTable("testimonials", { id: int("id").autoincrement().primaryKey(), quote: text("quote").notNull(), name: varchar("name", { length: 160 }).notNull(), organization: varchar("organization", { length: 180 }), status: mysqlEnum("status", ["draft", "published"]).default("draft").notNull(), createdAt: timestamp("createdAt").defaultNow().notNull() });
export const media = mysqlTable("media", { id: int("id").autoincrement().primaryKey(), url: text("url").notNull(), alt: varchar("alt", { length: 240 }).notNull(), kind: mysqlEnum("kind", ["image", "video"]).default("image").notNull(), caption: text("caption"), createdAt: timestamp("createdAt").defaultNow().notNull() });

export type User = typeof users.$inferSelect; export type InsertUser = typeof users.$inferInsert;
