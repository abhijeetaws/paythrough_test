import {
    mysqlTable,
    varchar,
    serial,
    text,
    datetime,
    boolean,
    decimal,
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const users = mysqlTable("users", {
    id: serial("id").primaryKey(),
    username: varchar("username", { length: 255 }).unique().notNull(),
    password: varchar("password", { length: 255 }).notNull(),
    callback_url: text("callback_url"),
    merchant_id: varchar("merchant_id", { length: 255 }),
    mcode: varchar("mcode", { length: 255 }),
    is_block: boolean("is_block").default(false).notNull(),
    env: varchar("env", { length: 255 }).default("UAT").notNull(),
    is_admin: boolean("is_admin").default(false).notNull(),
    created_at: datetime("created_at")
        .default(sql`CURRENT_TIMESTAMP`)
        .notNull(),
});

export const merchantDetails = mysqlTable("merchant_details", {
    id: serial("id").primaryKey(),
    merchant_name: varchar("merchant_name", { length: 255 }).notNull(),
    aadhaar_number: varchar("aadhaar_number", { length: 255 }).notNull(),
    pan_number: varchar("pan_number", { length: 255 }).notNull(),
    bank_account_number: varchar("bank_account_number", {
        length: 255,
    }).notNull(),
    ifsc_code: varchar("ifsc_code", { length: 255 }).notNull(),
    phone_number: varchar("phone_number", { length: 255 }).notNull(),
    user_id: varchar("user_id", { length: 255 }),
});

export const transections_request = mysqlTable("transections_request", {
    id: serial("id").primaryKey(),
    user_id: varchar("user_id", { length: 255 }).notNull(),
    referance: varchar("referance", { length: 255 }).notNull(),
    amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
    created_at: datetime("created_at")
        .default(sql`CURRENT_TIMESTAMP`)
        .notNull(),
    updated_at: datetime("updated_at")
        .default(sql`CURRENT_TIMESTAMP`)
        .notNull(),
});

export const transections = mysqlTable("transections", {
    id: serial("id").primaryKey(),
    user_id: varchar("user_id", { length: 255 }).notNull(),
    referance: varchar("referance", { length: 255 }).notNull(),
    amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
    order_id: varchar("order_id", { length: 255 }).notNull(),
    payment_link: text("payment_link").notNull(),
    status: varchar("status", { length: 50 }).default("pending").notNull(),
    created_at: datetime("created_at")
        .default(sql`CURRENT_TIMESTAMP`)
        .notNull(),
    updated_at: datetime("updated_at")
        .default(sql`CURRENT_TIMESTAMP`)
        .notNull(),
});
