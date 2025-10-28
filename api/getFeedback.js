const { GoogleSpreadsheet } = require('google-spreadsheet');

async function getSheet() {
  const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID);
  
  await doc.useServiceAccountAuth({
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  });
  
  await doc.loadInfo();
  return doc;
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const doc = await getSheet();
    const feedbackSheet = doc.sheetsByTitle['feedback'];
    
    if (!feedbackSheet) {
      return res.status(200).json({ feedbacks: [], average: 0 });
    }

    const rows = await feedbackSheet.getRows();
    const feedbacks = [];
    let totalRating = 0;

    for (const row of rows) {
      if (row.get('status') === 'published') {
        const feedbackItem = {
          timestamp: row.get('timestamp'),
          name: row.get('name'),
          company: row.get('company'),
          rating: parseInt(row.get('rating')),
          feedback: row.get('feedback'),
          taskDetails: row.get('task_details'),
          taskLocation: row.get('task_location')
        };
        feedbacks.push(feedbackItem);
        totalRating += feedbackItem.rating;
      }
    }

    // Sort by date (newest first)
    feedbacks.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const average = feedbacks.length > 0 ? (totalRating / feedbacks.length).toFixed(1) : 0;

    res.status(200).json({ feedbacks, average });
  } catch (error) {
    console.error('Error getting feedback:', error);
    res.status(500).json({ error: 'Failed to get feedback' });
  }
};
