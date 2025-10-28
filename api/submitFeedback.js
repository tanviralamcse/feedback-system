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
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { token, name, company, rating, feedback, taskDetails, taskLocation } = req.body;
    
    if (!token || !name || !rating || !feedback) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const doc = await getSheet();
    const tokenSheet = doc.sheetsByTitle['tokens'];
    const feedbackSheet = doc.sheetsByTitle['feedback'];
    
    if (!tokenSheet || !feedbackSheet) {
      return res.status(500).json({ error: 'Setup incomplete' });
    }

    // Verify token
    const rows = await tokenSheet.getRows();
    const tokenRow = rows.find(row => row.get('token') === token);

    if (!tokenRow) {
      return res.status(404).json({ error: 'Invalid token' });
    }

    if (tokenRow.get('used') === 'true') {
      return res.status(400).json({ error: 'This link has already been used' });
    }

    // Add feedback
    const timestamp = new Date().toISOString();
    await feedbackSheet.addRow({
      timestamp,
      name,
      company: company || '',
      rating: parseInt(rating),
      feedback,
      task_details: taskDetails || '',
      task_location: taskLocation || '',
      token,
      status: 'published'
    });

    // Mark token as used
    tokenRow.set('used', 'true');
    await tokenRow.save();

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ error: 'Failed to submit feedback: ' + error.message });
  }
};
