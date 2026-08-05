import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    website: {
      type: String,
    },
    location: {
      type: String,
    },
    logo: {
      type: String,
    },
    userId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserId",
        required: true,
      },
    ],
  },
  { timestamps: true },
);

const Company = mongoose.model("Company", companySchema);

export default Company;
