-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create nail_designs table
CREATE TABLE IF NOT EXISTS nail_designs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  category VARCHAR(50) NOT NULL CHECK (category IN ('Bridal', 'Party', 'Everyday')),
  price VARCHAR(50),
  difficulty VARCHAR(50) NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  time_required VARCHAR(100) NOT NULL,
  tags TEXT[] DEFAULT '{}',
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create site_settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  site_name VARCHAR(255) NOT NULL DEFAULT 'The Nail Show',
  tagline VARCHAR(255) NOT NULL DEFAULT 'Premium Nail Art Studio',
  description TEXT NOT NULL DEFAULT 'Transform your nails into works of art with our premium nail designs and professional services.',
  logo TEXT DEFAULT '/images/the-nail-show-logo.png',
  contact_email VARCHAR(255) NOT NULL DEFAULT 'hello@thenailshow.com',
  contact_phone VARCHAR(50) NOT NULL DEFAULT '+91 98765 43210',
  whatsapp_number VARCHAR(50) NOT NULL DEFAULT '+91 98765 43210',
  address TEXT NOT NULL DEFAULT '123 Beauty Street, Fashion District, Mumbai 400001',
  business_hours_weekdays VARCHAR(255) DEFAULT 'Monday - Friday: 9:00 AM - 7:00 PM',
  business_hours_saturday VARCHAR(255) DEFAULT 'Saturday: 10:00 AM - 6:00 PM',
  business_hours_sunday VARCHAR(255) DEFAULT 'Sunday: 11:00 AM - 5:00 PM',
  social_media_instagram VARCHAR(255) DEFAULT 'https://instagram.com/thenailshow',
  footer_text TEXT DEFAULT '© 2024 The Nail Show. All rights reserved. Crafted with love for beautiful nails.',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create about_content table
CREATE TABLE IF NOT EXISTS about_content (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  hero_title VARCHAR(255) NOT NULL DEFAULT 'About The Nail Show',
  hero_subtitle TEXT NOT NULL DEFAULT 'Where passion meets artistry, and every nail tells a beautiful story',
  founder_name VARCHAR(255) NOT NULL DEFAULT 'Priya Sharma',
  founder_image TEXT DEFAULT '/placeholder.svg?height=500&width=500&text=Founder+Photo',
  founder_story TEXT NOT NULL,
  mission_statement TEXT NOT NULL,
  vision_statement TEXT NOT NULL,
  values JSONB DEFAULT '[]',
  stats_customers VARCHAR(50) DEFAULT '1000+',
  stats_designs VARCHAR(50) DEFAULT '200+',
  stats_cities VARCHAR(50) DEFAULT '30+',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  duration VARCHAR(100) NOT NULL,
  price VARCHAR(50) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('Basic', 'Premium', 'Luxury')),
  features TEXT[] DEFAULT '{}',
  is_popular BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_nail_designs_updated_at BEFORE UPDATE ON nail_designs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_about_content_updated_at BEFORE UPDATE ON about_content FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_admin_users_updated_at BEFORE UPDATE ON admin_users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_nail_designs_category ON nail_designs(category);
CREATE INDEX IF NOT EXISTS idx_nail_designs_featured ON nail_designs(is_featured);
CREATE INDEX IF NOT EXISTS idx_nail_designs_created_at ON nail_designs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_services_active ON services(is_active);
CREATE INDEX IF NOT EXISTS idx_services_popular ON services(is_popular);
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);

-- Enable Row Level Security
ALTER TABLE nail_designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access on nail_designs" ON nail_designs FOR SELECT USING (true);
CREATE POLICY "Allow public read access on site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Allow public read access on about_content" ON about_content FOR SELECT USING (true);
CREATE POLICY "Allow public read access on services" ON services FOR SELECT USING (true);

-- Create policies for admin access (you'll need to implement proper authentication)
CREATE POLICY "Allow admin full access on nail_designs" ON nail_designs FOR ALL USING (true);
CREATE POLICY "Allow admin full access on site_settings" ON site_settings FOR ALL USING (true);
CREATE POLICY "Allow admin full access on about_content" ON about_content FOR ALL USING (true);
CREATE POLICY "Allow admin full access on services" ON services FOR ALL USING (true);
CREATE POLICY "Allow admin full access on admin_users" ON admin_users FOR ALL USING (true);
