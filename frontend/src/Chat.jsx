
import React, { useContext, useState, useEffect } from "react";

import "./Chat.css";
import MyContext from "./MyContext";

import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";

export default function Chat() {
  const { newChat, prevChats, reply } = useContext(MyContext);

  const [latestReply, setLatestReply] = useState(null);

  // Typing animation for latest AI reply
  useEffect(() => {
    if (!reply) {
      setLatestReply(null);
      return;
    }

    const content = reply.split(" ");

    let idx = 0;

    // Reset previous animation
    setLatestReply("");

    const interval = setInterval(() => {
      setLatestReply(content.slice(0, idx + 1).join(" "));

      idx++;

      if (idx >= content.length) {
        clearInterval(interval);
      }
    }, 20);

    return () => {
      clearInterval(interval);
    };
  }, [reply]);

  return (
    <>
      <div className="chats">

      {newChat && (
        <div className="newChatWelcome">
          <h1>How can I help you today?</h1>
          <p>Ask SigmaGPT anything to get started.</p>
        </div>
      )}


        {prevChats?.slice(0, -1).map((chat, idx) => (
          <div
            className={chat.role === "user" ? "userDiv" : "gptDiv"}
            key={idx}
          >
            {chat.role === "user" ? (
              <p className="userMessage">{chat.content}</p>
            ) : (
              <div className="markdownWrapper">
  <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
    {chat.content}
  </ReactMarkdown>
</div>
            )}
          </div>
        ))}

        {/* Latest AI response with animation */}

        {latestReply !== null && prevChats.length > 0 && (
          <div className="gptDiv">
            <div className="markdownWrapper">
  <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
    {latestReply}
  </ReactMarkdown>
</div>
          </div>
        )}

        {/* 
          If there is no new reply animation,
          show the last message normally.
          Useful when loading an old thread.
        */}

        {latestReply === null && prevChats.length > 0 && (
          <div
            className={
              prevChats[prevChats.length - 1].role === "user"
                ? "userDiv"
                : "gptDiv"
            }
          >
            {prevChats[prevChats.length - 1].role === "user" ? (
              <p className="userMessage">
                {prevChats[prevChats.length - 1].content}
              </p>
            ) : (
              <div className="markdownWrapper">
  <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
    {prevChats[prevChats.length - 1].content}
  </ReactMarkdown>
</div>
            )}
          </div>
        )}
      </div>
     
    </>
  );
}
