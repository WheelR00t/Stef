import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: true
  },
  shortDescription: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  duration: {
    type: Number,
    required: true,
    min: 15 // durée en minutes
  },
  category: {
    type: String,
    required: true,
    enum: ['tirage-cartes', 'reiki', 'pendule', 'guerison']
  },
  images: [{
    url: String,
    alt: String,
    isPrimary: { type: Boolean, default: false }
  }],
  includes: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  availableSlots: {
    monday: [String],
    tuesday: [String],
    wednesday: [String],
    thursday: [String],
    friday: [String],
    saturday: [String],
    sunday: [String]
  },
  maxAdvanceBooking: {
    type: Number,
    default: 30 // jours
  }
}, {
  timestamps: true
});

// Index pour la recherche
serviceSchema.index({ name: 'text', description: 'text' });

export default mongoose.model('Service', serviceSchema);