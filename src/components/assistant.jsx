import React, { useContext, useEffect, useRef, useState } from "react";
import "../styles/assistant.css";
import { AuthContext } from "../context/AuthContext";

import ReactMarkdown from "react-markdown";

const SUGGESTED_QUESTIONS = [
  "What food is best for my dog?",
  "How often should I groom my pet?",
  "How much exercise does my dog need?",
  "Can you help me understand my pet's behavior?",
  "Guess my dog's breed",
];

const INITIAL_MESSAGE = {
  id: "initial",
  sender: "ai",
  text: "Hi! I'm your TailVerse AI Assistant 🐾 How can I help you and your pet today?",
};

export default function AIAssistant() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { login } = useContext(AuthContext);

  if (!login) {
    throw new Error(
      "AuthContext is not available. Make sure you are using the AuthProvider."
    );
  }

  // Once the user has sent at least one message, we're in "conversation"
  // mode: slim top bar + scrolling transcript + input pinned to the bottom.
  // Before that, everything is centered, the way Claude/ChatGPT open.
  const hasStarted = messages.some((m) => m.sender === "user");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isThinking]);

  async function sendMessage(rawText) {
    const text = (rawText ?? inputValue).trim();

    if (!text || isThinking) {
      return;
    }

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ]);

    setInputValue("");
    setIsThinking(true);

    try {
      const response = await fetch(
        "http://localhost:5172/api/ai/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: text,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "AI request failed"
        );
      }

      const aiMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.answer,
      };

      setMessages((previousMessages) => [
        ...previousMessages,
        aiMessage,
      ]);
    } catch (error) {
      console.error("AI Assistant Error:", error);

      const errorMessage = {
        id: `error-${Date.now()}`,
        sender: "ai",
        text:
          "Sorry, I couldn't connect to the AI assistant right now. Please try again.",
      };

      setMessages((previousMessages) => [
        ...previousMessages,
        errorMessage,
      ]);
    } finally {
      setIsThinking(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  function handleSuggestionClick(question) {
    sendMessage(question);
  }

  // The composer is shared between the centered "empty" state and the
  // bottom-pinned "conversation" state, so its behavior stays identical.
  const composer = (
    <div className="ai-input-bar">
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything about your pet..."
        className="ai-input"
        disabled={isThinking}
      />

      <button
        type="button"
        onClick={() => sendMessage()}
        disabled={!inputValue.trim() || isThinking}
        className="ai-send-button"
        aria-label="Send message"
      >
        {isThinking ? (
          <span className="ai-send-spinner" />
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M4 12L20 4L13 20L11 13L4 12Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </div>
  );

  return (
    <div className="ai-page">
      {/* Top bar only appears once the conversation has started */}
      {hasStarted && (
        <header className="ai-topbar">
          <div className="ai-topbar-icon">🐾</div>
          <div className="ai-topbar-text">
            <span className="ai-topbar-title">TailVerse AI</span>
            <span className="ai-topbar-status">
              <span className="ai-status-dot"></span>
              Online
            </span>
          </div>
        </header>
      )}

      {!hasStarted ? (
        /* ---------------- Empty / welcome state ---------------- */
        <div className="ai-welcome">
          <div className="ai-welcome-icon">🐾</div>

          <h1 className="ai-welcome-title">
            TailVerse AI Assistant
          </h1>

          <p className="ai-welcome-subtitle">
            {INITIAL_MESSAGE.text}
          </p>

          <div className="ai-welcome-composer">{composer}</div>

          <div className="ai-suggestions">
            {SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                className="ai-suggestion-chip"
                onClick={() => handleSuggestionClick(question)}
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* ---------------- Conversation state ---------------- */
        <>
          <div className="ai-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`ai-message-row ${
                  message.sender === "user"
                    ? "user-message-row"
                    : "assistant-message-row"
                }`}
              >
                <div
                  className={`ai-message ${
                    message.sender === "user"
                      ? "user-message"
                      : "assistant-message"
                  }`}
                >
                  <ReactMarkdown>{message.text}</ReactMarkdown>
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="ai-message-row assistant-message-row">
                <div className="ai-message assistant-message ai-thinking">
                  <span>TailVerse AI is thinking</span>
                  <div className="ai-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef}></div>
          </div>

          <div className="ai-composer-dock">
            {composer}
            <p className="ai-disclaimer">
              TailVerse AI provides general pet-care information and is
              not a substitute for professional veterinary advice.
            </p>
          </div>
        </>
      )}
    </div>
  );
}