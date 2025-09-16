const mongoose = require('mongoose');

const BazsStationSchema = new mongoose.Schema({
  ru: {
    title: { type: String, required: true },
    img: { type: String, required: true }, // Added img field
    labels: {
      canopy: { type: String, required: true },
      ceiling: { type: String, required: true },
      logo: { type: String, required: true },
      neon: { type: String, required: true },
      panel: { type: String, required: true },
      pump: { type: String, required: true },
      safety: { type: String, required: true },
      security: { type: String, required: true },
      portal: { type: String, required: true },
      tanks: { type: String, required: true }
    },
    intro: { type: String, required: true },
    usage: { type: String, required: true },
    volumeDesc: { type: String, required: true },
    fuelVariants: [{ type: String, required: true }],
    additionalList: [{ type: String, required: true }],
    safetyDesc: { type: String, required: true },
    lowLevel: { type: String, required: true },
    automationNote: { type: String, required: true },
    servicesDesc: { type: String, required: true },
    desc: { type: String, required: true },
    advantagesList: [{ type: String, required: true }],
    documentsList: [{ type: String, required: true }]
  },
  en: {
    title: { type: String, required: true },
    img: { type: String, required: true }, // Added img field
    labels: {
      canopy: { type: String, required: true },
      ceiling: { type: String, required: true },
      logo: { type: String, required: true },
      neon: { type: String, required: true },
      panel: { type: String, required: true },
      pump: { type: String, required: true },
      safety: { type: String, required: true },
      security: { type: String, required: true },
      portal: { type: String, required: true },
      tanks: { type: String, required: true }
    },
    intro: { type: String, required: true },
    usage: { type: String, required: true },
    volumeDesc: { type: String, required: true },
    fuelVariants: [{ type: String, required: true }],
    additionalList: [{ type: String, required: true }],
    safetyDesc: { type: String, required: true },
    lowLevel: { type: String, required: true },
    automationNote: { type: String, required: true },
    servicesDesc: { type: String, required: true },
    desc: { type: String, required: true },
    advantagesList: [{ type: String, required: true }],
    documentsList: [{ type: String, required: true }]
  },
  uz: {
    title: { type: String, required: true },
    img: { type: String, required: true }, // Added img field
    labels: {
      canopy: { type: String, required: true },
      ceiling: { type: String, required: true },
      logo: { type: String, required: true },
      neon: { type: String, required: true },
      panel: { type: String, required: true },
      pump: { type: String, required: true },
      safety: { type: String, required: true },
      security: { type: String, required: true },
      portal: { type: String, required: true },
      tanks: { type: String, required: true }
    },
    intro: { type: String, required: true },
    usage: { type: String, required: true },
    volumeDesc: { type: String, required: true },
    fuelVariants: [{ type: String, required: true }],
    additionalList: [{ type: String, required: true }],
    safetyDesc: { type: String, required: true },
    lowLevel: { type: String, required: true },
    automationNote: { type: String, required: true },
    servicesDesc: { type: String, required: true },
    desc: { type: String, required: true },
    advantagesList: [{ type: String, required: true }],
    documentsList: [{ type: String, required: true }]
  }
}, { collection: 'bazsStations' });

const BazsStation = mongoose.model('BazsStation', BazsStationSchema);

module.exports = BazsStation;

