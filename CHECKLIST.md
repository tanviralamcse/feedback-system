# 🚀 QUICK START CHECKLIST

Follow these steps in order to deploy your feedback system:

## ☑️ Before You Start
- [ ] GitHub account created
- [ ] Google account available
- [ ] 15 minutes free time

---

## 📊 Step 1: Google Sheets (3 min)

### Create Sheet
- [ ] Go to sheets.google.com
- [ ] Create new spreadsheet named "Feedback System"

### Create Tabs
- [ ] Tab 1: `feedback` with headers: `timestamp | name | company | rating | feedback | task_details | task_location | token | status`
- [ ] Tab 2: `profile` with headers: `name | photo_url | bio`
- [ ] Tab 3: `tokens` with headers: `token | task_details | task_location | created_at | used`
- [ ] Copy your Sheet ID from URL

---

## 🔑 Step 2: Google Service Account (5 min)

### Setup
- [ ] Go to console.cloud.google.com
- [ ] Create/select project
- [ ] Enable "Google Sheets API"
- [ ] Create Service Account named "feedback-system"
- [ ] Download JSON key file
- [ ] Copy service account email from JSON
- [ ] Share Google Sheet with service account email (Editor access)

---

## 🚢 Step 3: Deploy to Vercel (2 min)

### GitHub Setup
- [ ] Create new repo: `feedback-system`
- [ ] Upload all files from `vercel-feedback-system` folder
- [ ] Commit changes

### Vercel Deploy
- [ ] Go to vercel.com
- [ ] Sign in with GitHub
- [ ] Click "Add New Project"
- [ ] Import your repository
- [ ] Click "Deploy"

---

## ⚙️ Step 4: Environment Variables (3 min)

In Vercel Dashboard → Settings → Environment Variables:

- [ ] Add `GOOGLE_SHEET_ID` = (your sheet ID)
- [ ] Add `GOOGLE_SERVICE_ACCOUNT_EMAIL` = (from JSON file)
- [ ] Add `GOOGLE_PRIVATE_KEY` = (entire private key from JSON, including BEGIN/END lines)
- [ ] Redeploy (Deployments tab → click ... → Redeploy)

---

## ✅ Step 5: Test (2 min)

- [ ] Visit your Vercel URL
- [ ] Click "Admin Panel"
- [ ] Fill Profile Settings and save
- [ ] Generate a test feedback link
- [ ] Open link in incognito browser
- [ ] Submit test feedback
- [ ] Check "Public Profile" - see your feedback!

---

## 🎉 You're Live!

### Your URLs:
- Admin: `https://YOUR-PROJECT.vercel.app`
- Public Profile: `https://YOUR-PROJECT.vercel.app` (click Public Profile tab)

### Next Steps:
- [ ] Add professional photo URL
- [ ] Write compelling bio
- [ ] Generate real feedback links
- [ ] Share public profile on LinkedIn
- [ ] Add to email signature
- [ ] Use with clients!

---

## 📋 Common Issues

**Environment variables not working:**
→ Make sure to REDEPLOY after adding them

**"Tokens sheet not found":**
→ Check sheet names are exactly: feedback, profile, tokens

**"Permission denied":**
→ Make sure you shared sheet with service account email

**Private key error:**
→ Include -----BEGIN PRIVATE KEY----- and -----END PRIVATE KEY-----

---

## 💡 Pro Tips

1. Save your admin URL privately (bookmark it)
2. Only share your PUBLIC profile view with clients
3. Use bit.ly to shorten feedback links
4. Check Google Sheet to see all data
5. Export sheet regularly as backup

---

**Need help?** Check VERCEL-SETUP.md for detailed instructions!
