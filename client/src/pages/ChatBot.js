import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./ChatBot.css";

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Welcome to StudyMatePlus! I'm StudyMate AI, your academic companion. 🚀"
    },
    {
      sender: "ai",
      text: "It looks like you're new here! Let me help you navigate our platform. What would you like to do first?"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to the bottom of the chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: "user", text }];
    setMessages(newMessages);
    setInputValue("");

    // Trigger AI response with a slight delay for realism
    setTimeout(() => {
      let aiText = "";
      const lowerText = text.toLowerCase();

      if (
        lowerText.includes("tour") ||
        lowerText.includes("new") ||
        lowerText.includes("start") ||
        lowerText.includes("explore")
      ) {
        aiText =
          "StudyMatePlus is a free, open-source platform built by students, for students! 🎓 Here is a quick overview of what you can explore:\n\n• 📋 [Syllabus](/syllabus): Search and browse your department syllabus.\n• 📝 [PYQs](/pyqs): Download past years' exam papers.\n• 📈 [Feedback](/feedback): Read senior reviews of exams to know what to expect.\n• 🤝 [Contact](/contact): Ask seniors for guidance.\n• ✍️ [Contribute](/contribute): Help fellow students by uploading study notes.\n\nJust click any option in the top navigation bar or the links above to get started!";
      } else if (
        lowerText.includes("syllabus") ||
        lowerText.includes("subject") ||
        lowerText.includes("branch")
      ) {
        aiText =
          "You can view your branch's syllabus by visiting the [Syllabus](/syllabus) page. You can search by subject or filter by department easily!";
      } else if (
        lowerText.includes("pyq") ||
        lowerText.includes("paper") ||
        lowerText.includes("exam")
      ) {
        aiText =
          "We have a comprehensive collection of past exam papers! Head over to the [Previous Papers](/pyqs) page to browse and download them.";
      } else if (
        lowerText.includes("mentor") ||
        lowerText.includes("senior") ||
        lowerText.includes("guide") ||
        lowerText.includes("help")
      ) {
        aiText =
          "Need advice or tips from seniors who have taken these courses? Check out resources or reach out to us on our [Contact](/contact) page!";
      } else if (
        lowerText.includes("contribute") ||
        lowerText.includes("upload") ||
        lowerText.includes("submit")
      ) {
        aiText =
          "StudyMatePlus thrives on community contributions! 🤝 You can upload notes or PYQs to help others by visiting the [Contribute](/contribute) page.";
      } else if (
        lowerText.includes("hello") ||
        lowerText.includes("hi") ||
        lowerText.includes("hey")
      ) {
        aiText =
          "Hello! 👋 I'm ready to guide you. Feel free to ask about Syllabus, PYQs, Mentorship, or how to Contribute!";
      } else {
        aiText =
          "I want to make sure I guide you perfectly! 📚 You can use the quick menu above or visit our [Syllabus](/syllabus) and [PYQs](/pyqs) sections to prepare for your exams. Let me know if you need anything else!";
      }

      setMessages((prev) => [...prev, { sender: "ai", text: aiText }]);
    }, 600);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend(inputValue);
    }
  };

  // Helper to render text with React Router Links
  const renderMessageText = (text) => {
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      // Add text before the link
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }

      // Add the React Router Link
      parts.push(
        <Link
          key={match.index}
          to={match[2]}
          onClick={() => setIsOpen(false)} // Close chatbot when navigating
          className="chat-link"
        >
          {match[1]}
        </Link>
      );

      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  const quickSuggestions = [
    { text: "🚀 Quick Tour", action: "Quick Tour of StudyMatePlus" },
    { text: "📋 Syllabus", action: "How to find my Syllabus?" },
    { text: "📝 PYQs & Papers", action: "Where can I get PYQs?" },
    { text: "🤝 Mentorship", action: "How to get Senior Guidance?" },
    { text: "✍️ Contribute", action: "How do I Contribute resources?" }
  ];

  return (
    <div className="chatbot-wrapper">
      {/* Floating AI Button */}
      <div
        className={`ai-button ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        title="StudyMate AI"
      >
        <span className="bot-emoji">🤖</span>
      </div>

      {/* Popup Chat Window */}
      {isOpen && (
        <div className="chat-popup">
          <div className="chat-header">
            <div className="header-info">
              <span className="chat-dot"></span>
              <h3>StudyMate AI</h3>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              &times;
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message-bubble ${msg.sender}`}>
                <div className="message-text">
                  {msg.sender === "ai" ? (
                    <div style={{ whiteSpace: "pre-line" }}>
                      {renderMessageText(msg.text)}
                    </div>
                  ) : (
                    msg.text
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="quick-suggestions">
            {quickSuggestions.map((suggestion, i) => (
              <button
                key={i}
                className="suggestion-tag"
                onClick={() => handleSend(suggestion.action)}
              >
                {suggestion.text}
              </button>
            ))}
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask me anything..."
            />
            <button className="send-btn" onClick={() => handleSend(inputValue)}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatBot;