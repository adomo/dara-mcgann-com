# Blog Authentication Setup Guide

This guide walks you through setting up Google OAuth authentication for your blog admin interface.

## Prerequisites

- A Google account
- A web server to host your site (Firebase Hosting, Netlify, or local server for testing)
- Basic knowledge of editing configuration files

## Step 1: Create Google Cloud Project

1. **Go to Google Cloud Console**
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Sign in with your Google account

2. **Create or Select a Project**
   - Click on the project dropdown at the top
   - Click "New Project" to create a new one, or select an existing project
   - Give it a name like "Blog Admin Auth"
   - Click "Create"

3. **Enable Required APIs**
   - In the left sidebar, go to "APIs & Services" > "Library"
   - Search for "Google+ API" and click on it
   - Click "Enable"
   - Also enable "Google Identity API" if available

## Step 2: Create OAuth 2.0 Credentials

1. **Go to Credentials**
   - In the left sidebar, click "APIs & Services" > "Credentials"
   - Click "+ CREATE CREDENTIALS"
   - Select "OAuth 2.0 Client ID"

2. **Configure OAuth Consent Screen** (if prompted)
   - Click "Configure Consent Screen"
   - Choose "External" user type
   - Fill in the required fields:
     - App name: "Blog Admin"
     - User support email: your email
     - Developer contact information: your email
   - Click "Save and Continue"
   - Skip scopes and test users for now
   - Click "Back to Dashboard"

3. **Create OAuth Client ID**
   - Go back to "Credentials" > "+ CREATE CREDENTIALS" > "OAuth 2.0 Client ID"
   - Choose "Web application"
   - Name: "Blog Admin Client"
   - Add Authorized JavaScript origins:
     - `http://localhost:3000` (for local testing)
     - `http://localhost:8000` (alternative local port)
     - `https://your-domain.com` (your production domain)
   - Add Authorized redirect URIs:
     - `http://localhost:3000/admin/login.html`
     - `https://your-domain.com/admin/login.html`
   - Click "Create"

4. **Copy Your Client ID**
   - You'll see a popup with your Client ID and Client Secret
   - **Copy the Client ID** (looks like: `123456789-abcdef.googleusercontent.com`)
   - You don't need the Client Secret for this setup

## Step 3: Configure Your Website

1. **Update Authentication Configuration**
   - Open `js/auth.js` in your website files
   - Find line 4: `this.clientId = 'YOUR_GOOGLE_CLIENT_ID.googleusercontent.com';`
   - Replace `YOUR_GOOGLE_CLIENT_ID.googleusercontent.com` with your actual Client ID
   - Find line 5: `this.authorizedEmail = 'your.email@gmail.com';`
   - Replace `your.email@gmail.com` with the Gmail address you want to allow access

   **Example:**
   ```javascript
   this.clientId = '123456789-abcdef123456.apps.googleusercontent.com';
   this.authorizedEmail = 'dara.mcgann@gmail.com';
   ```

## Step 4: Test Locally

1. **Start a Local Server**
   ```bash
   # Option 1: Python (if you have Python installed)
   cd /path/to/your/website
   python3 -m http.server 3000
   
   # Option 2: Node.js (if you have Node.js installed)
   npx http-server -p 3000
   
   # Option 3: PHP (if you have PHP installed)
   php -S localhost:3000
   ```

2. **Test the Authentication**
   - Open your browser and go to `http://localhost:3000`
   - Navigate to `http://localhost:3000/admin/login.html`
   - You should see the login page with a "Sign in with Google" button
   - Click the button and sign in with your authorized Gmail account
   - You should be redirected to the admin dashboard

## Step 5: Deploy to Production

1. **Deploy Your Website**
   - Upload your files to your hosting service (Firebase, Netlify, etc.)
   - Make sure all files are uploaded including the updated `js/auth.js`

2. **Update OAuth Settings** (if needed)
   - Go back to Google Cloud Console > Credentials
   - Edit your OAuth Client ID
   - Make sure your production domain is listed in "Authorized JavaScript origins"
   - Example: `https://yourdomain.com`

3. **Test Production**
   - Visit your live website
   - Navigate to `/admin/login.html`
   - Test the login process

## Troubleshooting

### Common Issues

**Error: "redirect_uri_mismatch"**
- Solution: Make sure your domain is added to "Authorized JavaScript origins" in Google Cloud Console
- Check that the URL exactly matches (http vs https, with/without www)

**Error: "access_blocked"**
- Solution: Make sure your OAuth consent screen is configured
- For testing, you can add your email as a test user in the consent screen

**Login button doesn't appear**
- Check browser console for JavaScript errors
- Make sure your Client ID is correctly set in `js/auth.js`
- Verify Google's script is loading (check network tab)

**"Unauthorized email" error**
- Make sure the email in `js/auth.js` exactly matches your Gmail address
- Check for typos or extra spaces

### Debug Steps

1. **Check Browser Console**
   - Open Developer Tools (F12)
   - Look for any JavaScript errors in the Console tab

2. **Verify Configuration**
   - Double-check your Client ID in `js/auth.js`
   - Verify your authorized email address
   - Confirm your domain is registered in Google Cloud Console

3. **Test Network Requests**
   - Open Network tab in Developer Tools
   - Look for failed requests to Google's servers

## Security Notes

- Only the email address specified in `js/auth.js` can access the admin
- Tokens are stored in localStorage and automatically expire
- Always use HTTPS in production for security
- Never commit your actual Client ID to public repositories (use environment variables if needed)

## File Locations

- **Authentication Service:** `js/auth.js`
- **Login Page:** `admin/login.html`
- **Protected Admin:** `admin/index.html`
- **This Guide:** `AUTH_SETUP.md`

## Need Help?

If you encounter issues:

1. Check the troubleshooting section above
2. Verify all steps were completed correctly
3. Test with a simple local server first
4. Check Google Cloud Console for any error messages in the OAuth consent screen

The authentication system is designed to be simple and secure, with your Gmail account as the only authorized user.