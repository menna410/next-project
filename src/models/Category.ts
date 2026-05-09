import { Schema, models, model } from "mongoose";

const categorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    nameI18n: {
      en: { type: String, default: "" },
      ar: { type: String, default: "" },
    },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: "", maxlength: 2000 },
    descriptionI18n: {
      en: { type: String, default: "" },
      ar: { type: String, default: "" },
    },
  },
  { timestamps: true },
);

export const Category = models.Category ?? model("Category", categorySchema);
