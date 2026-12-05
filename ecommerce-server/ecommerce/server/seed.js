require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  { name: 'Casque Bluetooth', price: 59.9, category: 'audio', stock: 25, description: 'Casque sans fil avec réduction de bruit.', image: 'https://picsum.photos/seed/casque/400/300' },
  { name: 'Montre connectée', price: 89, category: 'wearables', stock: 15, description: 'Suivi sportif et notifications.', image: 'https://picsum.photos/seed/montre/400/300' },
  { name: 'Clavier mécanique', price: 74.5, category: 'accessoires', stock: 30, description: 'Switches rouges, rétroéclairé.', image: 'https://picsum.photos/seed/clavier/400/300' },
  { name: 'Souris gamer', price: 34.9, category: 'accessoires', stock: 40, description: 'Capteur 16000 DPI.', image: 'https://picsum.photos/seed/souris/400/300' },
  { name: 'Enceinte portable', price: 45, category: 'audio', stock: 20, description: "Étanche, 12h d'autonomie.", image: 'https://picsum.photos/seed/enceinte/400/300' },
  { name: 'Sac à dos laptop', price: 39.9, category: 'accessoires', stock: 35, description: 'Compartiment 15 pouces.', image: 'https://picsum.photos/seed/sac/400/300' },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany();
  await User.deleteMany();
  await Product.insertMany(products);
  await User.create({ name: 'Admin', email: 'admin@shop.com', password: 'admin123', role: 'admin' });
  console.log('Base initialisée. Admin : admin@shop.com / admin123');
  process.exit();
})();
