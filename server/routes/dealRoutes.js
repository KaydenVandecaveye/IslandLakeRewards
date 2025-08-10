const express = require('express');
const router = express.Router();
const { admin, db } = require('../config/firebaseAdmin');

router.get('/', async (req, res) => {
    try {
        const dealsRef = db.collection('deals');
        const snapshot = await dealsRef.get();

        console.log("Deals Snapshot: ", snapshot);
    
        const deals = [];
        snapshot.forEach(doc => {
          deals.push({ id: doc.id, ...doc.data() });
        });
    
        res.json(deals);
      } catch (error) {
        console.error('Error fetching deals:', error);
        res.status(500).json({ error: 'Failed to fetch deals' });
      }
})

router.post('/claim-deal', async (req, res) => {
  try {
    const { uid, deal} = req.body;

    if (!uid || !deal) {
      return res.status(400).json({ error: 'Missing uid or deal' });
    }

    const userRef = db.collection('users').doc(uid);

    await userRef.update({
      items: admin.firestore.FieldValue.arrayUnion(deal)
    });

    res.status(200).json({ message: 'Deal claimed successfully' });
  }
  catch(e) {
    console.error('Error claiming deal:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;