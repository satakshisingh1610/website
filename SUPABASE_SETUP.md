# Supabase Setup Guide

This guide will help you set up Supabase for the admin panel.

## Step 1: Create a Supabase Project

1. Go to https://supabase.com and sign up/login
2. Create a new project
3. Note down your project URL and anon key (found in Settings > API)

## Step 2: Set Up Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Step 3: Create Database Table

Run this SQL in the Supabase SQL Editor (SQL Editor > New Query):

```sql
-- Create website_content table
CREATE TABLE IF NOT EXISTS website_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  section TEXT NOT NULL UNIQUE,
  content JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE website_content ENABLE ROW LEVEL SECURITY;

-- Create policy: Allow public read access
CREATE POLICY "Allow public read access"
  ON website_content
  FOR SELECT
  USING (true);

-- Create policy: Allow authenticated users to insert/update
CREATE POLICY "Allow authenticated users to modify"
  ON website_content
  FOR ALL
  USING (auth.role() = 'authenticated');
```

## Step 4: Create Admin User

In Supabase Dashboard:
1. Go to Authentication > Users
2. Click "Add User"
3. Create an admin user with email and password
4. Save the credentials for login

## Step 5: Initialize Default Content (Optional)

Run this SQL to add default content structure:

```sql
-- Insert default header content
INSERT INTO website_content (section, content)
VALUES ('header', '{"logo_url": "https://api.builder.io/api/v1/image/assets/TEMP/481a3dfcd6426ca697796f9caf4b8dad69c8e6e0?width=299", "text": ""}')
ON CONFLICT (section) DO NOTHING;

-- Insert default hero content
INSERT INTO website_content (section, content)
VALUES ('hero', '{"badge_text": "100% Free HRMS", "title": "HR Automation For Free", "subtitle": "Everything you need — attendance, payroll, compliance — in one free HR suite.", "cta_button_text": "Sign Up For Free", "hero_image_url": ""}')
ON CONFLICT (section) DO NOTHING;

-- Insert default footer content
INSERT INTO website_content (section, content)
VALUES ('footer', '{"logo_url": "https://api.builder.io/api/v1/image/assets/TEMP/6c7e54eef6d7f3f7275fef7d4d05b0ecf88a3dee?width=512", "description": "Empowering every business to build a happier, streamlined workplace — securely and transparently.", "copyright_text": "HR Nexus® is a registered product by SGCA Technologies.", "links": {"platform": ["HR & Attendance", "Payroll & Finance", "Recruitment", "Performance", "Mobile App", "Compliance", "Asset Tracking"], "resources": ["Blog & Insights", "Knowledge Base", "Free Templates", "Workshops"], "quick_links": ["About Us", "Features", "Pricing", "Contact"], "lets_talk": ["Schedule a Demo"]}}')
ON CONFLICT (section) DO NOTHING;

-- Insert default cards content (empty structure)
INSERT INTO website_content (section, content)
VALUES ('cards', '{"trust_bar": [], "partner_logos": [], "effortless_features": [], "smart_hr_features": [], "pricing_plans": [], "stats": [], "faqs": []}')
ON CONFLICT (section) DO NOTHING;
```

## Step 6: Test the Setup

1. Start the dev server: `npm run dev`
2. Navigate to `/admin` and log in with your admin credentials
3. Edit content and verify it appears on the main site

## Notes

- The website will fall back to default/hardcoded content if no content is found in the database
- All content changes are stored permanently in Supabase
- The admin panel requires authentication
- Cards content can be edited as JSON for advanced customization
