# 🚀 Vercel Deployment Guide - Feedback System

## Prerequisites
- GitHub account
- Google account
- 10 minutes

---

## Step 1: Setup Google Sheets (3 minutes)

### Create Google Sheet
1. Go to **https://sheets.google.com**
2. Create a new blank spreadsheet
3. Name it: **"Feedback System"**

### Create 3 Tabs
Create these three sheets (tabs at the bottom):

**Tab 1: `feedback`**
Headers in Row 1:
```
timestamp | name | company | rating | feedback | task_details | task_location | token | status
```

**Tab 2: `profile`**
Headers in Row 1:
```
name | photo_url | bio
```

**Tab 3: `tokens`**
Headers in Row 1:
```
token | task_details | task_location | created_at | used
```

### Get Sheet ID
Look at your browser URL:
```
https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit
```
Copy the **SHEET_ID_HERE** part

---

## Step 2: Create Google Service Account (5 minutes)

### Enable Google Sheets API
1. Go to: https://console.cloud.google.com/
2. Create a new project or select existing
3. Click **"Enable APIs and Services"**
4. Search for **"Google Sheets API"**
5. Click **Enable**

### Create Service Account
1. Go to **IAM & Admin → Service Accounts**
2. Click **"Create Service Account"**
3. Name: `feedback-system`
4. Click **Create and Continue**
5. Role: **Editor**
6. Click **Done**

### Generate Key
1. Click on the service account you just created
2. Go to **Keys** tab
3. Click **Add Key → Create New Key**
4. Choose **JSON**
5. Click **Create**
6. A JSON file will download - **SAVE THIS FILE!**

### Share Sheet with Service Account
1. Open the JSON file you downloaded
2. Copy the `client_email` value (looks like: `feedback-system@project.iam.gserviceaccount.com`)
3. Go back to your Google Sheet
4. Click **Share** button
5. Paste the service account email
6. Give **Editor** access
7. Uncheck **"Notify people"**
8. Click **Share**

---

## Step 3: Deploy to Vercel (2 minutes)

### Option A: Deploy with GitHub (Recommended)

1. **Create GitHub Repository**
   - Go to https://github.com/new
   - Name: `feedback-system`
   - Make it Public or Private
   - Click **Create repository**

2. **Upload Files**
   - Download the `vercel-feedback-system` folder
   - In GitHub, click **uploading an existing file**
   - Drag all files from the folder
   - Click **Commit changes**

3. **Deploy to Vercel**
   - Go to https://vercel.com/
   - Sign up/Login with GitHub
   - Click **"Add New Project"**
   - Import your `feedback-system` repository
   - Click **Deploy**

### Option B: Deploy with Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to project folder
cd vercel-feedback-system

# Deploy
vercel

# Follow the prompts:
# - Link to existing project? N
# - What's your project's name? feedback-system
# - In which directory is your code located? ./
# - Want to override the settings? N
```

---

## Step 4: Configure Environment Variables (3 minutes)

### In Vercel Dashboard:

1. Go to your project
2. Click **Settings**
3. Click **Environment Variables**
4. Add these 3 variables:

**Variable 1:**
- **Name:** `GOOGLE_SHEET_ID`
- **Value:** Your Google Sheet ID (from Step 1)
- Click **Save**

**Variable 2:**
- **Name:** `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- **Value:** Open your JSON file, copy the `client_email` value
- Click **Save**

**Variable 3:**
- **Name:** `GOOGLE_PRIVATE_KEY`
- **Value:** Open your JSON file, copy the ENTIRE `private_key` value (including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`)
- Click **Save**

### Redeploy
1. Go to **Deployments** tab
2. Click the 3 dots on the latest deployment
3. Click **Redeploy**
4. Wait 30 seconds

---

## Step 5: Test Your System

### Your Live URL
Vercel will give you a URL like: `https://feedback-system.vercel.app`

### Setup Profile
1. Visit your URL
2. Click **Admin Panel**
3. Scroll to **Profile Settings**
4. Fill in your name, photo URL, and bio
5. Click **Save Profile**

### Generate Test Link
1. In **Admin Panel**
2. Enter task details: "Test Task"
3. Click **Generate Feedback Link**
4. Copy the link
5. Open in incognito/new browser
6. Fill out the form
7. Submit
8. Check **Public Profile** - your feedback should appear!

---

## ✅ You're Live!

### Your URLs:
- **Admin Panel:** `https://your-site.vercel.app` (keep private)
- **Public Profile:** `https://your-site.vercel.app` → Click "Public Profile"

### Share Your Profile
Share only the Public Profile view with potential clients!

---

## 🎨 Customization

### Custom Domain (Optional)
1. In Vercel → **Settings → Domains**
2. Add your custom domain
3. Follow DNS setup instructions

### Change Colors
Edit `index.html`, find line ~17:
```css
background: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
```

---

## 🐛 Troubleshooting

**"Failed to generate token"**
- Check if all 3 environment variables are set in Vercel
- Make sure you shared the Google Sheet with service account email
- Redeploy after adding environment variables

**"Setup incomplete"**
- Check if all 3 sheets exist in Google Sheets
- Check sheet names are exactly: `feedback`, `profile`, `tokens`
- Check headers are in Row 1

**API errors**
- Check Vercel Function Logs in Dashboard
- Make sure private key includes BEGIN and END lines
- Make sure no extra spaces in environment variables

**"Link already used"**
- This is normal - each link works only once
- Generate a new link for each task

---

## 💡 Pro Tips

1. **Bookmark your admin URL** for quick access
2. **Use a password manager** to save admin URL
3. **Create a custom domain** for professional look
4. **Check Google Sheet** to see all data
5. **Export sheet to Excel** for backup
6. **Use bit.ly** to shorten feedback links

---

## 📊 Managing Data

### View All Feedback
Open your Google Sheet to see:
- All submissions in `feedback` tab
- All generated links in `tokens` tab
- Your profile in `profile` tab

### Export Data
File → Download → Microsoft Excel (.xlsx)

### Delete Feedback
Delete rows in Google Sheet (feedback will disappear from profile)

---

## 🚀 Next Steps

Once deployed:
- [ ] Add your professional photo
- [ ] Write a compelling bio
- [ ] Generate test feedback
- [ ] Share profile URL on LinkedIn
- [ ] Add to email signature
- [ ] Link from portfolio website

**Your feedback system is now LIVE on Vercel!** 🎉

---

## 📞 Support

Common Issues:
1. Environment variables not set correctly
2. Sheet not shared with service account
3. Wrong sheet names or headers
4. Private key format issues

Check Vercel Function Logs for detailed errors.
