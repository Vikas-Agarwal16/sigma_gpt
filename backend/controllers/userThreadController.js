import UserThread from "../models/UserThread.js";


// GET ALL THREADS FOR LOGGED-IN USER

export const getUserThreads = async (req, res) => {
  try {

    const userId = req.user.userId;

    const threads = await UserThread.find({
      userId: userId,
    })
      .select("threadId title createdAt updatedAt")
      .sort({
        updatedAt: -1,
      });

    return res.status(200).json(threads);

  } catch (error) {

    console.error(
      "Get User Threads Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to fetch conversations",
    });
  }
};


// GET ONE SPECIFIC THREAD

export const getUserThreadById = async (
  req,
  res
) => {

  try {

    const userId = req.user.userId;

    const { threadId } = req.params;


    const thread = await UserThread.findOne({
      userId: userId,
      threadId: threadId,
    });


    if (!thread) {

      return res.status(404).json({
        message: "Conversation not found",
      });

    }


    return res.status(200).json(
      thread.messages
    );

  } catch (error) {

    console.error(
      "Get User Thread Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to fetch conversation",
    });

  }
};


// DELETE ONE THREAD FOR LOGGED-IN USER

export const deleteUserThread = async (req, res) => {
  try {
    // userId comes from authMiddleware
    const userId = req.user.userId;

    // threadId comes from URL
    const { threadId } = req.params;

    // Delete ONLY if both userId
    // and threadId match
    const deletedThread =
      await UserThread.findOneAndDelete({
        userId,
        threadId,
      });

    if (!deletedThread) {
      return res.status(404).json({
        message: "Conversation not found",
      });
    }

    return res.status(200).json({
      message: "Conversation deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete User Thread Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to delete conversation",
    });
  }
};