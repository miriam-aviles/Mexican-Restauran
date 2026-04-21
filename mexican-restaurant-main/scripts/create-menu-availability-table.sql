-- Create menu_item_availability table
CREATE TABLE IF NOT EXISTS menu_item_availability (
  id SERIAL PRIMARY KEY,
  menu_item_id TEXT UNIQUE NOT NULL,
  is_available BOOLEAN DEFAULT true NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for fast lookups
CREATE INDEX IF NOT EXISTS idx_menu_item_availability_item_id ON menu_item_availability (menu_item_id);

-- Enable RLS
ALTER TABLE menu_item_availability ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read availability (public menu page needs this)
CREATE POLICY "allow_public_read_availability" ON menu_item_availability
  FOR SELECT USING (true);

-- Allow admin full access via service role
CREATE POLICY "allow_service_role_all_availability" ON menu_item_availability
  FOR ALL USING (true) WITH CHECK (true);
