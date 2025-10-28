const { GoogleSpreadsheet } = require('google-spreadsheet');
const { v4: uuidv4 } = require('uuid');

// Helper to initialize Google Sheet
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
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { taskDetails, taskLocation } = req.body;
    
    if (!taskDetails) {
      return res.status(400).json({ error: 'Task details are required' });
    }

    const doc = await getSheet();
    const tokenSheet = doc.sheetsByTitle['tokens'];
    
    if (!tokenSheet) {
      return res.status(500).json({ error: 'Tokens sheet not found. Please set up your Google Sheet first.' });
    }

    const token = uuidv4();
    const timestamp = new Date().toISOString();

    await tokenSheet.addRow({
      token,
      task_details: taskDetails,
      task_location: taskLocation || '',
      created_at: timestamp,
      used: 'false'
    });

    res.status(200).json({ success: true, token });
  } catch (error) {
    console.error('Error generating token:', error);
    res.status(500).json({ error: 'Failed to generate token: ' + error.message });
  }
};
