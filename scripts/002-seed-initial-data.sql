-- Insert initial site settings (only one record needed)
INSERT INTO site_settings (
  site_name,
  tagline,
  description,
  logo,
  contact_email,
  contact_phone,
  whatsapp_number,
  address,
  business_hours_weekdays,
  business_hours_saturday,
  business_hours_sunday,
  social_media_instagram,
  footer_text
) VALUES (
  'The Nail Show',
  'Premium Nail Art Studio',
  'Transform your nails into works of art with our premium nail designs and professional services.',
  '/images/the-nail-show-logo.png',
  'hello@thenailshow.com',
  '+91 98765 43210',
  '+91 98765 43210',
  '123 Beauty Street, Fashion District, Mumbai 400001',
  'Monday - Friday: 9:00 AM - 7:00 PM',
  'Saturday: 10:00 AM - 6:00 PM',
  'Sunday: 11:00 AM - 5:00 PM',
  'https://instagram.com/thenailshow',
  '© 2024 The Nail Show. All rights reserved. Crafted with love for beautiful nails.'
) ON CONFLICT DO NOTHING;

-- Insert initial about content (only one record needed)
INSERT INTO about_content (
  hero_title,
  hero_subtitle,
  founder_name,
  founder_image,
  founder_story,
  mission_statement,
  vision_statement,
  values,
  stats_customers,
  stats_designs,
  stats_cities
) VALUES (
  'About The Nail Show',
  'Where passion meets artistry, and every nail tells a beautiful story',
  'Priya Sharma',
  '/placeholder.svg?height=500&width=500&text=Founder+Photo',
  'It all started in my small apartment with a simple dream - to make luxury nail art accessible to everyone. What began as a hobby of creating beautiful press-on nails for friends quickly blossomed into something much bigger. After years of perfecting my craft and understanding what women truly wanted - convenience without compromising on style - The Nail Show was born. Every design is handcrafted with love, attention to detail, and the belief that beautiful nails can transform not just your look, but your confidence.',
  'To empower every woman to express her unique style and personality through beautiful, high-quality nail art that fits seamlessly into her lifestyle. We believe that self-expression should be accessible, affordable, and absolutely stunning.',
  'To become India''s most trusted and loved nail art brand, setting new standards in quality, creativity, and customer satisfaction.',
  '[
    {
      "title": "Quality Craftsmanship",
      "description": "Every nail set is handcrafted with premium materials and meticulous attention to detail",
      "icon": "Sparkles"
    },
    {
      "title": "Customer Love",
      "description": "Your satisfaction is our priority. We''re here to make you feel beautiful and confident",
      "icon": "Heart"
    },
    {
      "title": "Luxury Accessible",
      "description": "High-end nail art shouldn''t break the bank. We make luxury affordable for everyone",
      "icon": "Crown"
    }
  ]'::jsonb,
  '1000+',
  '200+',
  '30+'
) ON CONFLICT DO NOTHING;

-- Insert default admin user
INSERT INTO admin_users (username, password) VALUES ('admin', 'thenailshow2024') ON CONFLICT DO NOTHING;

-- Note: No static nail designs or services are inserted here
-- All content will be added dynamically through the admin dashboard
