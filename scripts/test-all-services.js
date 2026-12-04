const path = require('path');
const mongoose = require(path.resolve('server/node_modules/mongoose'));
const https = require('https');
require(path.resolve('server/node_modules/dotenv')).config({ path: 'server/.env' });

const check = (url) => new Promise(resolve => {
  if (!url) return resolve(400);
  https.get(url, res => resolve(res.statusCode)).on('error', () => resolve(500));
});

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const Service = mongoose.model('Service', new mongoose.Schema({}, { strict: false }));
  const srvs = await Service.find({});
  
  console.log('Testing ' + srvs.length + ' services...');
  const working = [];
  const broken = [];
  for (const s of srvs) {
    const code = await check(s.image);
    if (code === 200) working.push({ name: s.name, slug: s.slug, image: s.image });
    else broken.push({ name: s.name, slug: s.slug, image: s.image, code });
  }
  console.log('WORKING (' + working.length + '):');
  working.forEach(w => console.log('  ' + w.name + ' => ' + w.image));
  console.log('\nBROKEN (' + broken.length + '):');
  broken.forEach(b => console.log('  ' + b.name + ' [' + b.code + '] => ' + b.image));
  await mongoose.disconnect();
})();
