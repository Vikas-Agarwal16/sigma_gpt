const API_URL = "https://sigmagptbackend.vercel.app/api";

// Get all conversations belonging to logged-in user
export const getUserThreads = async (token) => {
  const response = await fetch(
    `${API_URL}/user-threads`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch conversations"
    );
  }

  return data;
};


// Get one specific conversation
export const getUserThreadById = async (
  threadId,
  token
) => {
  const response = await fetch(
    `${API_URL}/user-threads/${threadId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch conversation"
    );
  }

  return data;
};

export const deleteUserThread = async (
  threadId,
  token
) => {
  const response = await fetch(
    `${API_URL}/user-threads/${threadId}`,
    {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
      "Failed to delete conversation"
    );
  }

  return data;
};