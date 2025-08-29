const express = require('express');
const router = express.Router();
const { admin, db } = require('../config/firebaseAdmin');

router.get('/', async (req, res) => {
    try {
        const dealsRef = db.collection('deals');
        const snapshot = await dealsRef.get();

        // console.log("Deals Snapshot: ", snapshot);
    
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

    const dealId = deal.id;
    const price = deal.price;
    console.log("User ", uid, " claiming deal of body: ", deal);

    // get user doc
    const userRef = db.collection('users').doc(uid);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    let userData = userDoc.data();
    let items = userData.items || [];
    let points = userData.points || 0;

    // get deal doc
    const dealRef = db.collection('deals').doc(dealId);
    const dealDoc = await dealRef.get();

    if (!dealDoc.exists) {
      return res.status(404).json({ error: 'Deal not found' });
    }

    const dealData = dealDoc.data();

    // check if user has already claimed a single use deal
    if (dealData.oneTimeUse && dealData.redeemedBy?.includes(uid)) {
      return res.status(400).json({ error: 'You already redeemed this deal.' });
    }

    // check if user has enough points
    if (points < price) {
      return res.status(400).json({ error: 'Not enough points to claim this deal' });
    }

    // Deduct points
    points -= price;
    
    // update items array 
    const existingItemIndex = items.findIndex(item => item.id === dealId);
    if (existingItemIndex !== -1) {
      items[existingItemIndex].quantity += 1;
    } else {
      items.push({ ...deal, quantity: 1 });
    }

    // Save updated items
    await userRef.update({ points: points, items });

    console.log(`${(dealData.redeemedBy || []), uid}`);

    // if single use deal update redeemedBy array
    if (dealData.oneTimeUse) {
      await dealRef.update({
        redeemedBy: [...(dealData.redeemedBy || []), uid]
      });
    }

    res.status(200).json({ message: 'Deal claimed successfully' });
  }
  catch(e) {
    console.error('Error claiming deal:', e);
    res.status(500).json({ error: e.message });
  }
});

router.post('/redeem-item', async (req,res) => {
  try {
    const { uid, itemId } = req.body;

    if (!uid || !itemId) {
      return res.status(400).json({ error: 'Missing uid or item' });
    }

    console.log("User ", uid, " redeeming item with ID: ", itemId);
    
    // get user info
    const userRef = db.collection('users').doc(uid);
    const userDoc = await userRef.get();
    let items = userDoc.data().items || [];

    const existingItemIndex = items.findIndex(item => item.id === itemId);

    if (existingItemIndex === -1) {
      return res.status(400).json({ error: 'Item not found in inventory' });
    }

    if (items[existingItemIndex].quantity > 1) {
      items[existingItemIndex].quantity -= 1;
    } else {
      items.splice(existingItemIndex, 1);
    }

    await userRef.update({ items });

    console.log("Item redeemed successfully.");

    res.status(200).json({ message: 'Item redeemed successfully', items });
  }
  catch(e) {
    console.error('Error redeeming item:', e);
    res.status(500).json({ error: e.message });
  }
})

module.exports = router;