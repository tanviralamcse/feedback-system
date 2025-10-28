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
    const { name, photo, bio } = req.body;
    
    if (!name || !photo || !bio) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const doc = await getSheet();
    const profileSheet = doc.sheetsByTitle['profile'];
    
    if (!profileSheet) {
      return res.status(500).json({ error: 'Profile sheet not found' });
    }

    const rows = await profileSheet.getRows();
    
    if (rows.length > 0) {
      // Update existing profile
      const profile = rows[0];
      profile.set('name', name);
      profile.set('photo_url', photo);
      profile.set('bio', bio);
      await profile.save();
    } else {
      // Create new profile
      await profileSheet.addRow({
        name,
        photo_url: photo,
        bio
      });
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error saving profile:', error);
    res.status(500).json({ error: 'Failed to save profile: ' + error.message });
  }
};
