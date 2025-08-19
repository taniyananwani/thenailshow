# Database Setup Guide

This guide will help you set up Supabase for your nail art website with real-time updates.

## Prerequisites

1. A Supabase account (sign up at https://supabase.com)
2. Node.js and npm installed
3. Your project cloned locally

## Step 1: Create a Supabase Project

1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - Name: "nail-show-website" (or your preferred name)
   - Database Password: Create a strong password
   - Region: Choose the closest to your users
5. Click "Create new project"
6. Wait for the project to be set up (usually takes 2-3 minutes)

## Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to Settings > API
2. Copy the following values:
   - Project URL
   - Anon (public) key

## Step 3: Set Up Environment Variables

1. Create a `.env.local` file in your project root
2. Add your Supabase credentials:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
\`\`\`

Replace the placeholder values with your actual Supabase credentials.

## Step 4: Run Database Scripts

1. In your Supabase dashboard, go to the SQL Editor
2. Create a new query
3. Copy and paste the content from `scripts/001-create-tables.sql`
4. Click "Run" to execute the script
5. Create another new query
6. Copy and paste the content from `scripts/002-seed-initial-data.sql`
7. Click "Run" to execute the script

## Step 5: Verify Database Setup

1. Go to the Table Editor in your Supabase dashboard
2. You should see the following tables:
   - `nail_designs`
   - `site_settings`
   - `about_content`
   - `services`
   - `admin_users`

## Step 6: Test the Connection

1. Install dependencies: `npm install`
2. Start your development server: `npm run dev`
3. Visit `http://localhost:3000`
4. The website should load with default content
5. Visit `http://localhost:3000/admin` to test the admin dashboard
6. Login with:
   - Username: `admin`
   - Password: `thenailshow2024`

## Step 7: Test Real-time Updates

1. Open your website in one browser tab
2. Open the admin dashboard in another tab
3. Add a new nail design in the admin dashboard
4. Watch as it appears immediately on the main website (no refresh needed!)

## Troubleshooting

### Connection Issues
- Verify your environment variables are correct
- Make sure `.env.local` is in your project root
- Restart your development server after adding environment variables

### Table Not Found Errors
- Ensure you've run both SQL scripts in the correct order
- Check the Supabase logs for any errors during script execution

### Real-time Updates Not Working
- Check browser console for any JavaScript errors
- Verify that Row Level Security policies are set up correctly
- Make sure you're using the correct Supabase URL and key

## Security Notes

1. The anon key is safe to use in client-side code
2. Row Level Security (RLS) is enabled on all tables
3. Public read access is allowed for content tables
4. Admin operations require proper authentication

## Next Steps

1. Customize the default content through the admin dashboard
2. Add your own nail designs and services
3. Update site settings with your actual business information
4. Test all functionality thoroughly before going live

## Support

If you encounter any issues:
1. Check the Supabase documentation: https://supabase.com/docs
2. Review the browser console for error messages
3. Verify your database schema matches the expected structure
\`\`\`

Now let's create a real-time test component to verify everything is working:
