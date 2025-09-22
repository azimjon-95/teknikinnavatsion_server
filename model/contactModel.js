const { Schema, model } = require("mongoose");

const ContactSchema = new Schema(
  {
    salesDepartment: {
      // Отдел по продажам
      type: String,
      required: true,
    },
    exportDepartment: {
      // Отдел сбыта по вопросам экспорта
      type: String,
      required: true,
    },
    purchaseDepartment: {
      // Отдел по закупу
      type: String,
      required: true,
    },
    hrDepartment: {
      // Отдел по работе с персоналом
      type: String,
      required: true,
    },
    infoDesk: {
      // Справочное бюро
      type: String,
      required: true,
    },
    reception: {
      // Приёмная
      type: String,
      required: true,
    },
    telegramLink: {
      type: String, // Masalan: https://t.me/yourcompany
    },
    telegramLink2: {
      type: String, // Masalan: https://t.me/yourcompany
    },
    whatsappLink: {
      type: String, // Masalan: https://wa.me/998901234567
    },
    wechatLink: {
      type: String, // Masalan: https://weixin.qq.com/r/yourcompany
    },
    instagramLink1: {
      type: String, // Masalan: https://www.instagram.com/yourcompany1
    },
    instagramLink2: {
      type: String, // Masalan: https://www.instagram.com/yourcompany2
    },
    youtubeLink: {
      type: String, // Masalan: https://www.youtube.com/@yourcompany
    },
  },
  {
    timestamps: true,
  }
);

module.exports = model("Contact", ContactSchema);
