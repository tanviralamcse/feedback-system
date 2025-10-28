# Vercel Environment Variables Setup Guide

## Important: How to Format the Private Key

When adding environment variables to Vercel, the `GOOGLE_PRIVATE_KEY` must have **escaped newlines** (`\n`), not actual line breaks.

### ✅ CORRECT Format for Vercel:
```
-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCTgUUAK17lfe83\n...REST_OF_KEY...\n-----END PRIVATE KEY-----\n
```

### ❌ WRONG Format (don't use):
```
-----BEGIN PRIVATE KEY-----
MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCTgUUAK17lfe83
...REST_OF_KEY...
-----END PRIVATE KEY-----
```

## How to Get the Correct Format

### Option 1: Use this File
Your `.env.local` file already has the correct format! Copy the `GOOGLE_PRIVATE_KEY` value from there.

### Option 2: From the JSON Credentials File
Open `centering-rider-476520-a5-d5397e588d55.json` and copy the entire `private_key` value exactly as it appears (it already has `\n` escape sequences).

### Step-by-Step Vercel Setup

1. Go to https://vercel.com/dashboard
2. Select your `feedback-system` project
3. Click **Settings** → **Environment Variables**
4. Add these 3 variables:

**Variable 1: GOOGLE_SHEET_ID**
- Name: `GOOGLE_SHEET_ID`
- Value: `1OYyeB2NUpWzL4YrKd2gVMJ6c2LIPaJoy9wSGWJ8SQbA`
- Click **Save**

**Variable 2: GOOGLE_SERVICE_ACCOUNT_EMAIL**
- Name: `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- Value: `feedback-system@centering-rider-476520-a5.iam.gserviceaccount.com`
- Click **Save**

**Variable 3: GOOGLE_PRIVATE_KEY** ⚠️ Important
- Name: `GOOGLE_PRIVATE_KEY`
- Value: Copy from your JSON file (with `\n` escape sequences, NOT actual newlines)
- Click **Save**

5. Go to **Deployments** tab
6. Click the 3 dots `...` on your latest deployment
7. Click **Redeploy**
8. Wait for deployment to complete

## Testing

After redeployment, visit your Vercel URL and:
1. Click "Admin Panel"
2. Try to "Generate Feedback Link"
3. If it works, your environment variables are correct! ✅

## Troubleshooting

**Error: "Failed to generate token"**
→ Private key format is wrong. Make sure it has `\n` escape sequences.

**Error: "is not valid JSON"**
→ The private key contains actual newlines instead of `\n`. Copy directly from the JSON file.

**CORS errors**
→ This is normal. The API endpoints are configured for CORS in the code.

