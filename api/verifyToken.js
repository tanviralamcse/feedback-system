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
    const { token } = req.query;
    
    if (!token) {
      return res.status(400).json({ valid: false, error: 'Token is required' });
    }

    const doc = await getSheet();
    const tokenSheet = doc.sheetsByTitle['tokens'];
    
    if (!tokenSheet) {
      return res.status(500).json({ valid: false, error: 'Setup incomplete' });
    }

    const rows = await tokenSheet.getRows();
    const tokenRow = rows.find(row => row.get('token') === token);

    if (!tokenRow) {
      return res.status(404).json({ valid: false, error: 'Invalid feedback link' });
    }

    if (tokenRow.get('used') === 'true') {
      return res.status(400).json({ valid: false, error: 'This feedback link has already been used' });
    }

    res.status(200).json({
      valid: true,
      taskDetails: tokenRow.get('task_details'),
      taskLocation: tokenRow.get('task_location')
    });
  } catch (error) {
    console.error('Error verifying token:', error);
    res.status(500).json({ valid: false, error: 'Failed to verify token' });
  }
};
