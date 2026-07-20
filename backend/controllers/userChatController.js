import UserThread from "../models/UserThread.js";
import getGeminiAPIResponse from "../utils/Gemini.js";

export const sendUserChatMessage = async (req, res) => {
  try {
    // Comes from JWT middleware
    const userId = req.user.userId;

    const { message, threadId } = req.body;

    if (!message || !threadId) {
      return res.status(400).json({
        message: "Message and threadId are required",
      });
    }

    // Find this user's conversation
    let thread = await UserThread.findOne({
      userId,
      threadId,
    });

    // If conversation doesn't exist,
    // create a new one
    if (!thread) {
      thread = new UserThread({
        userId,
        threadId,
        title: message,
        messages: [],
      });
    }

    // Add user's message
    thread.messages.push({
      role: "user",
      content: message,
    });

    // Get AI response
    const reply = await getGeminiAPIResponse(message);

    // Add AI response
    thread.messages.push({
      role: "assistant",
      content: reply,
    });

    // Save conversation
    await thread.save();

    return res.status(200).json({
      reply,
    });

  } catch (error) {
    console.error(
      "Authenticated Chat Error:",
      error
    );

    return res.status(500).json({
      message: "Failed to generate response",
    });
  }
};