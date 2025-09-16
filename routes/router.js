const router = require("express").Router();
const adminController = require("../controller/adminController");
const BazsStationController = require("../controller/productsController");
const multer = require("multer");

// Configure multer for handling file uploads
const storage = multer.memoryStorage(); // Store files in memory as buffers for imgbbUploader
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const mimetype = filetypes.test(file.mimetype);
    if (mimetype) {
      return cb(null, true);
    }
    cb(new Error('Error: Images only (jpeg, jpg, png)!'));
  },
});



router.post("/admin/create", adminController.createAdmin);
router.get("/admin/all", adminController.getAdmins);
router.put("/admin/update/:id", adminController.updateAdmin);
router.delete("/admin/delete/:id", adminController.deleteAdmin);
router.post("/admin/login", adminController.login);

// ========================================
// Routes for BazsStation
router.get('/bazs-stations', BazsStationController.getBazsStations); // Get all BazsStations
router.get('/bazs-stations/:id', BazsStationController.getBazsStationById); // Get BazsStation by ID
router.post('/bazs-stations', BazsStationController.createBazsStation); // Create new BazsStation with up to 3 images
router.delete('/bazs-stations/:id', BazsStationController.deleteBazsStation); // Delete BazsStation by ID
router.put('/bazs-stations/:id', upload.array('images', 3), BazsStationController.updateBazsStation); // Update BazsStation with up to 3 images
// ========================================

const contactController = require("../controller/contactController");

router.post("/contact/create", contactController.createContact);
router.get("/contact/all", contactController.getContacts);
router.get("/contact/get/:id", contactController.getContactById);
router.put("/contact/update/:id", contactController.updateContact);
router.delete("/contact/delete/:id", contactController.deleteContact);

module.exports = router;
