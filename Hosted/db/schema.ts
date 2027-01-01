import {sqliteTable,text,integer} from "drizzle-orm/sqlite-core";
export const items=sqliteTable("items",{id:text("id").primaryKey(),kind:text("kind").notNull(),doc:text("doc").notNull(),rev:integer("rev").notNull(),at:integer("at").notNull()});
export const counts=sqliteTable("counts",{key:text("key").primaryKey(),total:integer("total").notNull()});
