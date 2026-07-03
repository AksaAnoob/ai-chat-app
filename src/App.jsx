import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const getBotReply = (message) => {
    const msg = message.toLowerCase();

    if (msg.includes("hello")) return "Hi there! 👋";
    if (msg.includes("how are you")) return "I'm just code, but I'm doing great 😄";
    if (msg.includes("name")) return "I'm your AI assistant 🤖";
    if (msg.includes("bye")) return "Goodbye! 👋";

    return "I am still learning... 🤖";
  };

  const sendMessage = () => {
    if (input.trim() === "") return;

    const userMsg = { text: input, sender: "user" };
    const botTypingMsg = { text: "Typing...", sender: "bot" };

    const newMessages = [...messages, userMsg, botTypingMsg];
    setMessages(newMessages);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          text: getBotReply(input),
          sender: "bot",
        };
        return updated;
      });
    }, 1000);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>AI Chat Assistant 💬</h2>

      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              backgroundColor: msg.sender === "user" ? "#2563eb" : "#334155",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputBox}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={styles.input}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "#0f172a",
    color: "white",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "Arial",
  },

  title: {
    marginTop: "20px",
  },

  chatBox: {
    flex: 1,
    width: "80%",
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    overflowY: "auto",
    padding: "10px",
    border: "1px solid #334155",
    borderRadius: "10px",
  },

  message: {
    padding: "10px",
    borderRadius: "10px",
    maxWidth: "60%",
    color: "white",
  },

  inputBox: {
    display: "flex",
    width: "80%",
    marginTop: "10px",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    outline: "none",
  },

  button: {
    padding: "10px 20px",
    background: "#22c55e",
    border: "none",
    borderRadius: "5px",
    color: "white",
    cursor: "pointer",
  },
};

export default App;