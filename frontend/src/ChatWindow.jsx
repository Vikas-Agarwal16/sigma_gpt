import React, { useContext, useState } from "react";
import "./ChatWindow.css";

import Chat from "./Chat.jsx";
import MyContext from "./MyContext.jsx";
import AuthContext from "./context/AuthContext.jsx";
import useTextToSpeech from "./hooks/useTextToSpeech.js";

// Voice Recognition Hook
import useSpeechRecognition from "./hooks/useSpeechRecognition.js";

import { ScaleLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";

import { sendAuthenticatedMessage, sendGuestMessage } from "./api/chatApi.js";

export default function ChatWindow({
  sidebarOpen,
  setSidebarOpen,
}) {
  // ==================================
  // AUTH CONTEXT
  // ==================================

  const { isLoggedIn, token, user, logout } = useContext(AuthContext);

  // ==================================
  // MAIN CHAT CONTEXT
  // ==================================

  const {
    prompt,
    setPrompt,
    setReply,
    currThreadId,
    setPrevChats,
    setNewChat,
    setAllThreads,
  } = useContext(MyContext);

  // ==================================
  // NAVIGATION
  // ==================================

  const navigate = useNavigate();

  // ==================================
  // VOICE INPUT
  // ==================================

  // Important:
  // setPrompt must exist before
  // passing it to this hook

  const { isListening, startListening, stopListening } =
    useSpeechRecognition(setPrompt);

  const { isSpeaking, speak, stopSpeaking } = useTextToSpeech();

  // ==================================
  // STATES
  // ==================================

  // Loading state
  const [loading, setLoading] = useState(false);

  // Profile dropdown state
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // ==================================
  // GET AI RESPONSE
  // ==================================

  const getReply = async () => {
    // Don't send empty messages
    if (!prompt.trim()) {
      return;
    }

    // Store prompt before clearing input
    const currentPrompt = prompt;

    // Clear input immediately
    setPrompt("");

    // Start loading
    setLoading(true);

    // Remove "Start New Chat" screen
    setNewChat(false);

    console.log(
      "Message:",
      currentPrompt,
      "Thread ID:",
      currThreadId,
      "Logged In:",
      isLoggedIn,
    );

    try {
      let res;

      // ==================================
      // LOGGED-IN USER
      // ==================================

      if (isLoggedIn) {
        // Protected API
        // JWT is sent
        // Conversation saved in MongoDB

        res = await sendAuthenticatedMessage(
          currentPrompt,
          currThreadId,
          token,
        );
      }

      // ==================================
      // GUEST USER
      // ==================================
      else {
        // Guest API
        // No JWT
        // Conversation not saved

        res = await sendGuestMessage(currentPrompt);
      }

      // ==================================
      // STORE LATEST AI RESPONSE
      // ==================================

      setReply(res.reply);

      speak(res.reply);
      // ==================================
      // UPDATE CURRENT CHAT UI
      // ==================================

      setPrevChats((prev) => [
        ...prev,

        {
          role: "user",
          content: currentPrompt,
        },

        {
          role: "assistant",
          content: res.reply,
        },
      ]);

      // ==================================
      // UPDATE SIDEBAR
      // ONLY LOGGED-IN USERS
      // ==================================

      if (isLoggedIn) {
        setAllThreads((prev) => {
          // Check if thread already exists
          const threadExists = prev.some(
            (thread) => thread.threadId === currThreadId,
          );

          // Don't create duplicate
          if (threadExists) {
            return prev;
          }

          // Add new thread
          // to top of sidebar

          return [
            {
              threadId: currThreadId,

              title: currentPrompt,
            },

            ...prev,
          ];
        });
      }
    } catch (err) {
      console.error("Chat API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ==================================
  // LOGOUT
  // ==================================

  const handleLogout = () => {
    // Remove authentication
    logout();

    // Clear current conversation
    setPrevChats([]);

    // Clear sidebar
    setAllThreads([]);

    // Clear latest AI reply
    setReply(null);

    // Clear input
    setPrompt("");

    // Return to new chat state
    setNewChat(true);

    // Close profile menu
    setShowProfileMenu(false);

    // Navigate to main page
    navigate("/");
  };

  // ==================================
  // UI
  // ==================================

  return (
    <>
      <div className="chatWindow">
        {/* ==============================
            NAVBAR
        ============================== */}

       <div className="navbar">

  <div className="navbarLeft">

    <button
      className="menuButton"
      onClick={() => setSidebarOpen(true)}
    >
      <i className="fa-solid fa-bars"></i>
    </button>

    <span>
      SigmaGPT
      <i className="fa-solid fa-chevron-down"></i>
    </span>

  </div>

  <div className="userIconDiv">
            <span
              className="userIcon"
              onClick={() => setShowProfileMenu((prev) => !prev)}
            >
              <i className="fa-solid fa-user"></i>
            </span>

            {/* ==============================
                PROFILE DROPDOWN
            ============================== */}

            {showProfileMenu && (
              <div className="profileDropdown">
                {/* ==========================
                    LOGGED-IN USER INFO
                ========================== */}

                {isLoggedIn && (
                  <>
                    <div className="profileMenuItem">
                      <i className="fa-solid fa-user"></i>

                      <span>{user?.name || "User"}</span>
                    </div>

                    <div className="profileMenuItem">
                      <i className="fa-solid fa-envelope"></i>

                      <span>{user?.email}</span>
                    </div>

                    <div className="profileMenuDivider"></div>
                  </>
                )}

                {/* ==========================
                    GUEST OPTIONS
                ========================== */}

                {!isLoggedIn && (
                  <>
                    {/* SIGN UP */}

                    <div
                      className="profileMenuItem"
                      onClick={() => {
                        setShowProfileMenu(false);

                        navigate("/signup");
                      }}
                    >
                      <i className="fa-solid fa-user-plus"></i>

                      <span>Sign up</span>
                    </div>

                    {/* LOGIN */}

                    <div
                      className="profileMenuItem"
                      onClick={() => {
                        setShowProfileMenu(false);

                        navigate("/login");
                      }}
                    >
                      <i className="fa-solid fa-right-to-bracket"></i>

                      <span>Log in</span>
                    </div>

                    <div className="profileMenuDivider"></div>
                  </>
                )}

                {/* ==========================
                    SETTINGS
                ========================== */}

                <div className="profileMenuItem">
                  <i className="fa-solid fa-gear"></i>

                  <span>Settings</span>
                </div>

                {/* ==========================
                    LOGOUT
                ========================== */}

                {isLoggedIn && (
                  <div className="profileMenuItem" onClick={handleLogout}>
                    <i className="fa-solid fa-right-from-bracket"></i>

                    <span>Log out</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ==============================
            CHAT MESSAGES
        ============================== */}

        <Chat />

        {/* ==============================
            LOADING
        ============================== */}

        <ScaleLoader color="#fff" loading={loading} />

        {/* ==============================
            CHAT INPUT
        ============================== */}

        <div className="chatInput">
         <div className="userInput">

  <input
    placeholder="Ask anything"
    value={prompt}
    onChange={(e) =>
      setPrompt(e.target.value)
    }
    onKeyDown={(e) => {
      if (
        e.key === "Enter" &&
        !loading
      ) {
        getReply();
      }
    }}
  />


  {/* STOP SPEAKING */}

  {isSpeaking && (
    <div
      className="stopVoiceButton"
      onClick={stopSpeaking}
      title="Stop speaking"
    >
      <i className="fa-solid fa-volume-xmark"></i>
    </div>
  )}


  {/* MICROPHONE */}

  <div
    className={`voiceButton ${
      isListening ? "listening" : ""
    }`}
    onClick={
      isListening
        ? stopListening
        : startListening
    }
    title={
      isListening
        ? "Stop listening"
        : "Voice input"
    }
  >
    <i
      className={
        isListening
          ? "fa-solid fa-microphone-lines"
          : "fa-solid fa-microphone"
      }
    ></i>
  </div>


  {/* SEND */}

  <div
    id="submit"
    onClick={() => {
      if (!loading) {
        getReply();
      }
    }}
  >
    <i className="fa-solid fa-paper-plane"></i>
  </div>

</div>

          {/* ==============================
              DISCLAIMER
          ============================== */}

          <p className="info">
            SigmaGPT can make mistakes. Check important info.
          </p>
        </div>
      </div>
    </>
  );
}
