import { useState, useRef, useEffect } from "react";
import axios from "axios";
// import "./App.css";

// ✅ CUSTOMIZE THESE
const BOT_NAME = "MyBot";
const WELCOME_MESSAGE = "Hi! I'm your assistant. How can I help you today?";
const THEME_COLOR = "#6366f1"; // Change to any hex color

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    const updatedMessages = [...messages.slice(1), userMessage]; // exclude welcome msg from API
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3001/api/chat", {
        messages: updatedMessages,
      });

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: res.data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, something went wrong. Please try again!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.chatBox}>
        {/* Header */}
        <div style={{ ...styles.header, background: THEME_COLOR }}>
          <span style={styles.dot} />
          <h2 style={styles.headerTitle}>{BOT_NAME}</h2>
        </div>

        {/* Messages */}
        <div style={styles.messages}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.bubble,
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                background: msg.role === "user" ? THEME_COLOR : "#f0f0f0",
                color: msg.role === "user" ? "#fff" : "#333",
              }}
            >
              {msg.content}
            </div>
          ))}
          {loading && (
            <div style={{ ...styles.bubble, background: "#f0f0f0", color: "#999" }}>
              Typing...
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={styles.inputRow}>
          <textarea
            rows={1}
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Type a message..."
          />
          <button
            onClick={sendMessage}
            style={{ ...styles.sendBtn, background: THEME_COLOR }}
            disabled={loading}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#e8e8f0" },
  chatBox: { width: "400px", height: "600px", display: "flex", flexDirection: "column", borderRadius: "16px", overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.15)", background: "#fff" },
  header: { padding: "16px 20px", display: "flex", alignItems: "center", gap: "10px" },
  dot: { width: "10px", height: "10px", borderRadius: "50%", background: "#90ff90" },
  headerTitle: { margin: 0, color: "#fff", fontSize: "18px" },
  messages: { flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "10px" },
  bubble: { maxWidth: "75%", padding: "10px 14px", borderRadius: "18px", fontSize: "14px", lineHeight: "1.5", wordBreak: "break-word" },
  inputRow: { display: "flex", padding: "12px", borderTop: "1px solid #eee", gap: "8px" },
  input: { flex: 1, padding: "10px", borderRadius: "10px", border: "1px solid #ddd", resize: "none", fontSize: "14px", outline: "none" },
  sendBtn: { padding: "10px 18px", color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer", fontWeight: "bold" },
};