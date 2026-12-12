import {integer, text, sqliteTable, primaryKey} from "drizzle-orm/sqlite-core";
export const profiles=sqliteTable("profiles",{id:text("id").primaryKey(),name:text("name").notNull(),created:integer("created").notNull()});
export const progress=sqliteTable("progress",{profile:text("profile").notNull().references(()=>profiles.id),lesson:integer("lesson").notNull(),xp:integer("xp").notNull(),time:integer("time").notNull()},t=>[primaryKey({columns:[t.profile,t.lesson]})]);
