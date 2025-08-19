-- Insert default site settings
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

-- Insert default about content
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

-- Insert sample nail designs
INSERT INTO nail_designs (
  title,
  description,
  image_url,
  category,
  price,
  difficulty,
  time_required,
  tags,
  is_featured
) VALUES 
(
  'Rose Gold Elegance',
  'Sophisticated rose gold nail art with delicate floral patterns and crystal accents. Perfect for special occasions and bridal events.',
  '/placeholder.svg?height=400&width=400&text=Rose+Gold+Elegance',
  'Bridal',
  '₹2,500',
  'Advanced',
  '3-4 hours',
  ARRAY['rose gold', 'floral', 'crystals', 'bridal', 'elegant'],
  true
),
(
  'Midnight Sparkle',
  'Deep navy base with silver glitter and star patterns. A stunning choice for evening parties and celebrations.',
  '/placeholder.svg?height=400&width=400&text=Midnight+Sparkle',
  'Party',
  '₹1,800',
  'Intermediate',
  '2-3 hours',
  ARRAY['navy', 'glitter', 'stars', 'party', 'evening'],
  true
),
(
  'Pastel Dreams',
  'Soft pastel gradient with subtle shimmer and minimalist design. Perfect for everyday wear and professional settings.',
  '/placeholder.svg?height=400&width=400&text=Pastel+Dreams',
  'Everyday',
  '₹1,200',
  'Beginner',
  '1-2 hours',
  ARRAY['pastel', 'gradient', 'minimalist', 'everyday', 'professional'],
  false
),
(
  'Golden Goddess',
  'Luxurious gold foil design with intricate patterns and premium finish. A statement piece for special occasions.',
  '/placeholder.svg?height=400&width=400&text=Golden+Goddess',
  'Bridal',
  '₹3,200',
  'Advanced',
  '4-5 hours',
  ARRAY['gold', 'foil', 'luxury', 'intricate', 'premium'],
  true
),
(
  'Neon Nights',
  'Vibrant neon colors with geometric patterns. Perfect for parties and making a bold statement.',
  '/placeholder.svg?height=400&width=400&text=Neon+Nights',
  'Party',
  '₹1,600',
  'Intermediate',
  '2 hours',
  ARRAY['neon', 'geometric', 'vibrant', 'bold', 'party'],
  false
),
(
  'Classic French',
  'Timeless French manicure with a modern twist. Elegant and suitable for any occasion.',
  '/placeholder.svg?height=400&width=400&text=Classic+French',
  'Everyday',
  '₹800',
  'Beginner',
  '1 hour',
  ARRAY['french', 'classic', 'timeless', 'elegant', 'versatile'],
  false
);

-- Insert sample services
INSERT INTO services (
  name,
  description,
  duration,
  price,
  category,
  features,
  is_popular,
  is_active
) VALUES 
(
  'Custom Nail Art Session',
  'Personalized nail art design created just for you',
  '2 hours',
  '₹2,999',
  'Premium',
  ARRAY['Custom design consultation', 'Hand-painted details', 'Premium materials', 'Aftercare kit'],
  true,
  true
),
(
  'Bridal Nail Package',
  'Complete bridal nail makeover with trial session',
  '3 hours',
  '₹4,999',
  'Luxury',
  ARRAY['Trial session included', 'Bridal consultation', 'Premium crystals', 'Touch-up service', 'Bridal gift box'],
  false,
  true
),
(
  'Shellac Nails',
  'Long-lasting shellac nail polish application with professional finish',
  '1.5 hours',
  '₹1,899',
  'Premium',
  ARRAY['Long-lasting formula', 'Chip-resistant', 'High-gloss finish', 'Quick drying'],
  false,
  true
),
(
  'Gel Extensions',
  'Professional gel nail extensions for length and strength',
  '2.5 hours',
  '₹3,499',
  'Luxury',
  ARRAY['Natural-looking extensions', 'Durable gel formula', 'Custom length', 'Professional shaping'],
  true,
  true
),
(
  'Press-on Nails',
  'High-quality press-on nails with custom designs',
  '1 hour',
  '₹1,299',
  'Basic',
  ARRAY['Easy application', 'Reusable', 'Various designs', 'Damage-free removal'],
  false,
  true
);

-- Insert default admin user
INSERT INTO admin_users (username, password) VALUES ('admin', 'thenailshow2024') ON CONFLICT DO NOTHING;
