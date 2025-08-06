const mongoose = require('mongoose');

const parcelSchema = new mongoose.Schema({
  pickupAddress: String,
  deliveryAddress: String,
  size: String,
  type: String,
  payment: { type: String, enum: ['cod', 'prepaid'] },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  assignedAgentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
});

module.exports = mongoose.model('Parcel', parcelSchema);