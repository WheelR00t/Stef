import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  // Informations client
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null // null pour les invités
  },
  customerInfo: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String }
  },
  
  // Service réservé
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: true
  },
  
  // Date et heure
  appointmentDate: {
    type: Date,
    required: true
  },
  appointmentTime: {
    type: String,
    required: true // Format: "14:30"
  },
  
  // Statut de la réservation
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled', 'no-show'],
    default: 'pending'
  },
  
  // Paiement
  payment: {
    status: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending'
    },
    method: {
      type: String,
      enum: ['stripe', 'paypal', 'cash', 'transfer'],
      default: null
    },
    amount: {
      type: Number,
      required: true
    },
    transactionId: String,
    paidAt: Date
  },
  
  // Notes et commentaires
  notes: {
    customer: String, // Notes du client
    admin: String     // Notes privées de l'admin
  },
  
  // Rappels
  reminders: {
    sent24h: { type: Boolean, default: false },
    sent2h: { type: Boolean, default: false }
  }
}, {
  timestamps: true
});

// Index pour les requêtes fréquentes
appointmentSchema.index({ appointmentDate: 1, appointmentTime: 1 });
appointmentSchema.index({ 'customerInfo.email': 1 });
appointmentSchema.index({ user: 1 });
appointmentSchema.index({ service: 1 });

export default mongoose.model('Appointment', appointmentSchema);