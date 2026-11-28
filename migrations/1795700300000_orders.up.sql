-- Migration: orders
-- Created: 2026-11-28T18:15:00.000Z

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  comment TEXT,
  total_amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'Новый'
);
