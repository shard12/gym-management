const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  membershipPlan: { type: mongoose.Schema.Types.ObjectId, ref: 'MembershipPlan' },
  amount: { type: Number, required: true },
  paymentDate: { type: Date, default: Date.now },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'upi', 'online'],
    default: 'cash',
  },
  status: { type: String, enum: ['paid', 'pending', 'failed'], default: 'paid' },
  invoiceId: { type: String },
  validFrom: { type: Date },
  validTo: { type: Date },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now },
});

// Auto-generate invoice ID
PaymentSchema.pre('save', function (next) {
  if (!this.invoiceId) {
    this.invoiceId = 'INV-' + Date.now().toString(36).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Payment', PaymentSchema);
