import React, { useContext, useEffect } from "react";
import "./Sidebar.css";

import MyContext from "./MyContext";
import AuthContext from "./context/AuthContext.jsx";
import logo from "./assets/logo.png";
import { v1 as uuidv1 } from "uuid";

import {
  getUserThreads,
  getUserThreadById,
  deleteUserThread,
} from "./api/threadApi.js";

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}) {
  // ==============================
  // AUTH CONTEXT
  // ==============================

  const { isLoggedIn, token } = useContext(AuthContext);

  // ==============================
  // CHAT CONTEXT
  // ==============================

  const {
    allThreads,
    setAllThreads,
    currThreadId,
    setNewChat,
    setCurrThreadId,
    setPrevChats,
    setPrompt,
    setReply,
  } = useContext(MyContext);

  // ==============================
  // LOAD USER CHAT HISTORY
  // ==============================

  useEffect(() => {
    const loadThreads = async () => {
      if (!isLoggedIn) {
        setAllThreads([]);
        return;
      }

      try {
        const threads = await getUserThreads(token);
        setAllThreads(threads);
      } catch (err) {
        console.error(
          "Failed to load user conversations:",
          err
        );
      }
    };

    loadThreads();
  }, [isLoggedIn, token, setAllThreads]);

  // ==============================
  // CREATE NEW CHAT
  // ==============================

  const createNewChat = () => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setCurrThreadId(uuidv1());
    setPrevChats([]);

    // Close sidebar on mobile
    setSidebarOpen(false);
  };

  // ==============================
  // OPEN EXISTING CHAT
  // ==============================

  const changeThread = async (newThreadId) => {
    if (!isLoggedIn) return;

    setCurrThreadId(newThreadId);
    setReply(null);

    try {
      const messages = await getUserThreadById(
        newThreadId,
        token
      );

      console.log(
        "Loaded conversation:",
        messages
      );

      setPrevChats(messages);
      setNewChat(false);

      // Close sidebar on mobile
      setSidebarOpen(false);

    } catch (err) {
      console.error(
        "Error loading conversation:",
        err
      );
    }
  };

  // ==============================
  // DELETE THREAD
  // ==============================

  const handleDeleteThread = async (threadId) => {
    if (!isLoggedIn) return;

    try {
      await deleteUserThread(
        threadId,
        token
      );

      setAllThreads((prev) =>
        prev.filter(
          (thread) =>
            thread.threadId !== threadId
        )
      );

      if (threadId === currThreadId) {
        createNewChat();
      }

    } catch (err) {
      console.error(
        "Failed to delete conversation:",
        err
      );
    }
  };

  // ==============================
  // UI
  // ==============================

  return (
    <>
      {sidebarOpen && (
        <div
          className="sidebarOverlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <section
        className={`sidebar ${
          sidebarOpen ? "open" : ""
        }`}
      >

        {/* ==========================
            NEW CHAT
        ========================== */}

        <button
          className="button"
          onClick={createNewChat}
        >
          <img
            src={logo}
            alt="GPT logo"
            className="logo"
          />

          <span>
            <i className="fa-solid fa-pen-to-square"></i>
          </span>
        </button>

        {/* ==========================
            HISTORY
        ========================== */}

        <ul className="history">
          {isLoggedIn &&
            allThreads?.map((thread) => (
              <li
                key={thread.threadId}
                onClick={() =>
                  changeThread(thread.threadId)
                }
              >
                {thread.title}

                <i
                  className="fa-solid fa-trash"
                  onClick={(e) => {
                    e.stopPropagation();

                    handleDeleteThread(
                      thread.threadId
                    );
                  }}
                ></i>
              </li>
            ))}
        </ul>

        {/* ==========================
            FOOTER
        ========================== */}

        <div className="sign">
          <p>
            By Team - The Ascenders ♥
          </p>
        </div>

      </section>
    </>
  );
}