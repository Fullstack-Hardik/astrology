const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, unique: true, sparse: true, trim: true },
  description: { type: String },
  image: { type: String },
  price: { type: Number, required: true },
  duration: { type: String },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

serviceSchema.pre('save', function (next) {
  if (!this.slug && this.name) {
    this.slug = this.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

module.exports = mongoose.model('Service', serviceSchema);

