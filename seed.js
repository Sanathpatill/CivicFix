const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await User.findOneAndUpdate(
    { email: 'admin@civicpulse.gov.in' },
    { name: 'Admin User', email: 'admin@civicpulse.gov.in', password: 'admin123', phone: '9999999999', role: 'admin', ward: 'All Wards' },
    { upsert: true, new: true }
  );

  await User.findOneAndUpdate(
    { email: 'official@civicpulse.gov.in' },
    { name: 'Ward Officer', email: 'official@civicpulse.gov.in', password: 'official123', phone: '8888888888', role: 'official', ward: 'Ward 42' },
    { upsert: true, new: true }
  );

  console.log('\n✅ Seed accounts created:');
  console.log('  ADMIN    → admin@civicpulse.gov.in / admin123');
  console.log('  OFFICIAL → official@civicpulse.gov.in / official123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });