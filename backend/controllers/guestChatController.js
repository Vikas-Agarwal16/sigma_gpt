import getGeminiAPIResponse from "../utils/Gemini.js";

export const sendGuestMessage = async (
  req,
  res
) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        message: "Message is required",
      });
    }

    // Only ask Gemini.
    // Nothing is saved to MongoDB.

    const reply =
      await getGeminiAPIResponse(message);

    return res.status(200).json({
      reply,
    });

  } catch (error) {
    console.error(
      "Guest Chat Error:",
      error
    );

    return res.status(500).json({
      message:
        "Failed to generate response",
    });
  }
};