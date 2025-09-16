const response = require("../utils/response");
const BazsStation = require("../model/bazs"); // Adjusted to AzsStation model
const imgbbUploader = require("imgbb-uploader");

class BazsStationController {
  // Get all BazsStation entries
  async getBazsStations(req, res) {
    try {
      const azsStations = await BazsStation.find();
      return response.success(res, "AZS stansiyalari ro'yxati", azsStations);
    } catch (error) {
      return response.serverError(res, error.message);
    }
  }

  // Get BazsStation by ID
  async getBazsStationById(req, res) {
    try {
      const { id } = req.params;
      const azsStation = await BazsStation.findById(id);
      if (!azsStation) {
        return response.notFound(res, "AZS stansiyasi topilmadi");
      }
      return response.success(res, "AZS stansiyasi", azsStation);
    } catch (error) {
      return response.serverError(res, error.message);
    }
  }

  // Create a new BazsStation
  async createBazsStation(req, res) {
    try {
      console.log("Ok >>", req.body);
      // Validate req.body structure
      if (!req.body.ru || !req.body.en || !req.body.uz) {
        return response.error(res, "Missing required fields for ru, en, or uz");
      }

      // Construct new AzsStation data with image URLs from frontend
      const newAzsStationData = {
        ru: {
          ...req.body.ru,
          img: req.body.ru.img || "", // Use frontend-provided image URL
        },
        en: {
          ...req.body.en,
          img: req.body.en.img || "", // Use frontend-provided image URL
        },
        uz: {
          ...req.body.uz,
          img: req.body.uz.img || "", // Use frontend-provided image URL
        },
      };

      // Create new AzsStation
      const result = await BazsStation.create(newAzsStationData);
      if (!result) {
        return response.error(res, "AZS stansiyasi yaratilmadi");
      }

      return response.created(res, "AZS stansiyasi muvaffaqiyatli yaratildi", result);
    } catch (error) {
      return response.serverError(res, error.message);
    }
  }

  // Delete an BazsStation
  async deleteBazsStation(req, res) {
    try {
      const { id } = req.params;
      const azsStation = await BazsStation.findByIdAndDelete(id);
      if (!azsStation) {
        return response.notFound(res, "AZS stansiyasi topilmadi");
      }
      return response.success(
        res,
        "AZS stansiyasi muvoffaqiyatli o'chirildi",
        azsStation
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  }

  // Update an BazsStation
  async updateBazsStation(req, res) {
    try {
      const { id } = req.params;
      let imageUrls = { ru: "", en: "", uz: "" };

      // Handle image uploads for each language (ru, en, uz)
      if (req.files && req.files.length > 0) {
        const languages = ["ru", "en", "uz"];
        for (let i = 0; i < Math.min(req.files.length, 3); i++) {
          const file = req.files[i];
          const options = {
            apiKey: process.env.IMGBB_API_KEY,
            base64string: file.buffer.toString("base64"),
          };
          const uploaded = await imgbbUploader(options);
          imageUrls[languages[i]] = uploaded.url;
        }
      }

      // Construct updated AzsStation data with images
      const updatedData = {
        ru: {
          ...req.body.ru,
          ...(imageUrls.ru && { img: imageUrls.ru }), // Only update img if a new one is uploaded
        },
        en: {
          ...req.body.en,
          ...(imageUrls.en && { img: imageUrls.en }), // Only update img if a new one is uploaded
        },
        uz: {
          ...req.body.uz,
          ...(imageUrls.uz && { img: imageUrls.uz }), // Only update img if a new one is uploaded
        },
      };

      const azsStation = await BazsStation.findByIdAndUpdate(id, updatedData, {
        new: true,
      });

      if (!azsStation) {
        return response.notFound(res, "AZS stansiyasi topilmadi");
      }

      return response.success(
        res,
        "AZS stansiyasi muvoffaqiyatli yangilandi",
        azsStation
      );
    } catch (error) {
      return response.serverError(res, error.message);
    }
  }
}

module.exports = new BazsStationController();


