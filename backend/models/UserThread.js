import mongoose from "mongoose";

const UserThreadSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    threadId: {
      type: String,
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    messages: [
      {
        role: {
          type: String,
          enum: ["user", "assistant"],
          required: true,
        },

        content: {
          type: String,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// One threadId should be unique per user
UserThreadSchema.index(
  {
    userId: 1,
    threadId: 1,
  },
  {
    unique: true,
  }
);

const UserThread = mongoose.model(
  "UserThread",
  UserThreadSchema
);

export default UserThread;