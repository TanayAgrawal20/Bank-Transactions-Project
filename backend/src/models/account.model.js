const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required for account creation"],
      index: true, // Create an index on the user field for faster queries
    },
    status: {
        type: String,
        enum: {
            values: ["ACTIVE", "FROZEN", "CLOSED"],
            message: "Status must be either ACTIVE, FROZEN, or CLOSED",
            default: "ACTIVE",
        },
    },
    currency: {
      type: String,
      required: [true, "Currency is required for account creation"],
      default: "INR",
    },
  },
  {
    timestamps: true,
  },
);

//1 ka matlab user ko ascending order me sort karna hai aur -1 ka matlab descending order me sort karna hai
accountSchema.index({ user: 1, status: 1 }); // Compound index on user and status for efficient queries

const accountModel = mongoose.model("Account", accountSchema);

module.exports = accountModel;
