require('dotenv').config();
const admin = require("firebase-admin");
let serviceAccount;

console.log("NODE_ENV from .env: ", process.env.NODE_ENV);

if (process.env.NODE_ENV === "development") {
  serviceAccount = require("./serviceAccountKey.json");
} else {
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

module.exports = { admin, db };
