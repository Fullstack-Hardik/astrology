const mongoose = require('mongoose');
require('dotenv').config({ path: 'server/.env' });

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const Category = mongoose.model('Category', new mongoose.Schema({}, { strict: false }));
    const Service = mongoose.model('Service', new mongoose.Schema({}, { strict: false }));
    
    const cats = await Category.find({});
    console.log('=== CATEGORIES IN DB ===');
    cats.forEach(c => console.log(`${c.name} | ${c.slug} => ${c.image}`));

    const srvs = await Service.find({});
    console.log('\n=== ALL SERVICES IN DB === (' + srvs.length + ' total)');
    srvs.forEach(s => console.log(`${s.name} | ${s.slug} => ${s.image}`));

    await mongoose.disconnect();
  } catch (err) {
    console.error(err);
  }
})();
