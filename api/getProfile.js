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
    const profileSheet = doc.sheetsByTitle['profile'];
    
    if (!profileSheet) {
      return res.status(200).json({
        name: 'Your Name',
        photo: 'https://via.placeholder.com/150',
        bio: 'Your bio will appear here...'
      });
    }

    const rows = await profileSheet.getRows();
    
    if (rows.length > 0) {
      const profile = rows[0];
      return res.status(200).json({
        name: profile.get('name') || 'Your Name',
        photo: profile.get('photo_url') || 'https://via.placeholder.com/150',
        bio: profile.get('bio') || 'Your bio will appear here...'
      });
    }

    res.status(200).json({
      name: 'Your Name',
      photo: 'https://via.placeholder.com/150',
      bio: 'Your bio will appear here...'
    });
  } catch (error) {
    console.error('Error getting profile:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
};
