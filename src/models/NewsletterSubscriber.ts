import { Schema, models, model } from "mongoose";

const newsletterSubscriberSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    active: { type: Boolean, default: true },
    unsubscribeToken: { type: String, required: true, select: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: false },
  },
  { timestamps: true },
);

export const NewsletterSubscriber =
  models.NewsletterSubscriber ??
  model("NewsletterSubscriber", newsletterSubscriberSchema);
