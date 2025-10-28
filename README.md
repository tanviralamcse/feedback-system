# Freelancer Feedback System

A professional feedback collection system for freelancers and contractors. Generate one-time feedback links for clients and showcase reviews on your public profile.

## Features

✅ Generate unique, one-time feedback links
✅ Star rating system (1-5)
✅ Client testimonials with name & company
✅ Professional public profile page
✅ Average rating display
✅ Google Sheets as database (free)
✅ Deployed on Vercel (free)
✅ Serverless architecture
✅ Mobile responsive

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Vercel Serverless Functions (Node.js)
- **Database:** Google Sheets
- **Hosting:** Vercel
- **API:** Google Sheets API

## Quick Start

See [VERCEL-SETUP.md](./VERCEL-SETUP.md) for detailed deployment instructions.

### 1. Setup Google Sheet
- Create sheet with 3 tabs: `feedback`, `profile`, `tokens`
- Add proper headers to each tab
- Share with service account

### 2. Deploy to Vercel
```bash
vercel
```

### 3. Configure Environment Variables
- `GOOGLE_SHEET_ID`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`

### 4. Go Live! 🚀

## File Structure

```
vercel-feedback-system/
├── api/
│   ├── generateToken.js    # Create feedback links
│   ├── verifyToken.js       # Validate tokens
│   ├── submitFeedback.js    # Submit reviews
│   ├── getProfile.js        # Get profile data
│   ├── saveProfile.js       # Update profile
│   └── getFeedback.js       # Get all feedback
├── index.html               # Frontend
├── package.json             # Dependencies
├── vercel.json             # Vercel config
├── VERCEL-SETUP.md         # Setup guide
└── README.md               # This file
```

## API Endpoints

- `POST /api/generateToken` - Generate feedback link
- `GET /api/verifyToken?token=xxx` - Verify token validity
- `POST /api/submitFeedback` - Submit client feedback
- `GET /api/getProfile` - Get profile information
- `POST /api/saveProfile` - Update profile
- `GET /api/getFeedback` - Get all feedback

## Usage

### For Freelancers (Admin):
1. Go to Admin Panel
2. Enter task details
3. Generate link
4. Send to client
5. View feedback on Public Profile

### For Clients:
1. Click feedback link
2. Fill form (name, company, rating, feedback)
3. Submit once
4. Done!

## Customization

### Change Colors
Edit `index.html` line 17:
```css
background: linear-gradient(135deg, #YOUR_COLOR 0%, #YOUR_COLOR 100%);
```

### Add Fields
1. Add column to Google Sheet
2. Update API endpoints
3. Update frontend form

## License

MIT License - Feel free to use for personal or commercial projects

## Support

For issues or questions:
1. Check VERCEL-SETUP.md
2. Review Vercel Function Logs
3. Verify Google Sheets setup

## Author

Built for freelancers who want professional feedback collection without complex infrastructure.
