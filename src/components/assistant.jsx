
import React, { useEffect, useRef, useState } from "react";
import "../styles/assistant.css";
import ReactMarkdown from "react-markdown";
// TailVerse color palette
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
  const [showSuggestions, setShowSuggestions] = useState(true);

  const messagesEndRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isThinking]);

  // Send user's question to backend controller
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

    // Show user message immediately
    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ]);

    setInputValue("");
    setShowSuggestions(false);
    setIsThinking(true);

    try {
      // Every question goes through your backend controller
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
    }
  }

  // Handle Enter key
  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  // Handle suggested question
  function handleSuggestionClick(question) {
    sendMessage(question);
  }

  return (
    <div className="ai-page">

      {/* Page Header */}
      <section className="ai-hero">
        <div className="ai-hero-icon">🐾</div>

        <h1 className="ai-hero-title">
          TailVerse AI Assistant
        </h1>

        <p className="ai-hero-subtitle">
          Your smart companion for better pet care.
        </p>
      </section>

      {/* Chat Container */}
      <section className="ai-chat-section">
        <div className="ai-chat-card">

          {/* Chat Header */}
          <div className="ai-chat-header">
            <div className="ai-chat-header-left">

              <div className="ai-avatar">
                🐾
              </div>

              <div>
                <h2 className="ai-chat-title">
                  TailVerse AI
                </h2>

                <div className="ai-status">
                  <span className="ai-status-dot"></span>
                  <span>Online</span>
                </div>
              </div>

            </div>
          </div>

          {/* Messages */}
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
                    <ReactMarkdown>
                       {message.text}
                    </ReactMarkdown>
                  
                </div>
              </div>
            ))}

            {/* Typing indicator */}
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

            {/* Suggested questions */}
            {showSuggestions && !isThinking && (
              <div className="ai-suggestions">

                <p className="ai-suggestions-title">
                  Try asking
                </p>

                <div className="ai-suggestions-grid">
                  {SUGGESTED_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      className="ai-suggestion-button"
                      onClick={() =>
                        handleSuggestionClick(question)
                      }
                    >
                      {question}
                    </button>
                  ))}
                </div>

              </div>
            )}

            <div ref={messagesEndRef}></div>
          </div>

          {/* Message Input */}
          <div className="ai-input-container">

            <input
              type="text"
              value={inputValue}
              onChange={(event) =>
                setInputValue(event.target.value)
              }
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
            >
              {isThinking ? "..." : "Send"}
            </button>

          </div>

        </div>
      </section>

      {/* Disclaimer */}
      <footer className="ai-disclaimer">
        TailVerse AI provides general pet-care information and is
        not a substitute for professional veterinary advice.
      </footer>

    </div>
  );
}


