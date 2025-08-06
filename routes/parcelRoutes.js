const express = require('express');
const Parcel = require('../models/Parcel');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();
const { Parser } = require('json2csv');

// ==============================
// Admin: Assign Agent to Parcel
// ==============================
router.put('/parcel/:id/assign', auth(['admin']), async (req, res) => {
  const { agentId } = req.body;
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ message: 'Parcel not found' });

  parcel.assignedAgentId = agentId;
  await parcel.save();

  res.json({ message: 'Agent assigned' });
});

// ==============================
// Admin: Get All Agents
// ==============================
router.get('/agents', auth(['admin']), async (req, res) => {
  const agents = await User.find({ role: 'agent' }).select('name _id');
  res.json(agents);
});

// ==============================
// Customer: Book a Parcel
// ==============================
router.post('/parcel', auth(['customer']), async (req, res) => {
  const parcel = await Parcel.create({ ...req.body, customerId: req.user.id });
  res.json(parcel);
});

// ==============================
// Shared: Get Parcels (role-aware)
// ==============================
router.get('/parcel', auth(), async (req, res) => {
  const query = req.user.role === 'admin' ? {} : { customerId: req.user.id };
  const parcels = await Parcel.find(query).populate('assignedAgentId');
  res.json(parcels);
});

// ==============================
// Admin Dashboard Stats
// ==============================
router.get('/admin/dashboard', auth(['admin']), async (req, res) => {
  const totalParcels = await Parcel.countDocuments();
  const failedDeliveries = await Parcel.countDocuments({ status: 'failed' });
  const codAmount = await Parcel.countDocuments({ payment: 'cod' }) * 100;
  res.json({ totalParcels, failedDeliveries, codAmount });
});

// ==============================
// Admin: Export CSV Report
// ==============================
router.get('/parcels/export/csv', auth(['admin']), async (req, res) => {
  const parcels = await Parcel.find().populate('assignedAgentId customerId');

  const data = parcels.map(p => ({
    ParcelID: p._id,
    Pickup: p.pickupAddress,
    Delivery: p.deliveryAddress,
    Size: p.size,
    Type: p.type,
    Payment: p.payment,
    Status: p.status,
    Customer: p.customerId?.name || 'N/A',
    Agent: p.assignedAgentId?.name || 'Unassigned',
  }));

  const fields = [
    'ParcelID', 'Pickup', 'Delivery', 'Size', 'Type',
    'Payment', 'Status', 'Customer', 'Agent',
  ];

  const parser = new Parser({ fields });
  const csv = parser.parse(data);

  res.header('Content-Type', 'text/csv');
  res.attachment('parcels_report.csv');
  return res.send(csv);
});

// ==============================
// Agent: Get Assigned Parcels
// ==============================
router.get('/agent/parcels', auth(['agent']), async (req, res) => {
  const parcels = await Parcel.find({ assignedAgentId: req.user.id });
  res.json(parcels);
});

// ==============================
// Agent: Update Status (w/ Socket Event)
// ==============================
router.put('/parcel/:id/status', auth(['agent']), async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  parcel.status = req.body.status;
  await parcel.save();

  global._io.to(parcel._id.toString()).emit('parcelLocationUpdate', {
    parcelId: parcel._id.toString(),
    location: {
      lat: 23.81 + Math.random() * 0.01,
      lng: 90.41 + Math.random() * 0.01,
    },
  });

  res.json({ message: 'Status updated' });
});

// ==============================
// Simulate Route Location (used in tracking)
// ==============================
router.get('/parcel/:id/simulate-route', auth(), async (req, res) => {
  const lat = 23.81 + Math.random() * 0.01;
  const lng = 90.41 + Math.random() * 0.01;
  res.json({ lat, lng });
});

module.exports = router;
