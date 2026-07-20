const API_URL =
  "https://sigmagptbackend.vercel.app/api";


export const sendAuthenticatedMessage =
  async (
    message,
    threadId,
    token
  ) => {

    const response = await fetch(
      `${API_URL}/user-chat`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          message,
          threadId,
        }),
      }
    );


    const data =
      await response.json();


    if (!response.ok) {

      throw new Error(
        data.message ||
        "Failed to generate response"
      );

    }


    return data;
  };



export const sendGuestMessage =
  async (message) => {

    const response = await fetch(
      `${API_URL}/guest-chat`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          message,
        }),
      }
    );


    const data =
      await response.json();


    if (!response.ok) {

      throw new Error(
        data.message ||
        "Failed to generate response"
      );

    }


    return data;
  };