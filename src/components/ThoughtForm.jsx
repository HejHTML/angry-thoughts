import { useState } from "react";

export default function ThoughtForm({ onSubmit }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    onSubmit(value);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Vad är du arg på?"
        maxLength={200}
        autoFocus
      />
      <button className="send" type="submit" disabled={!text.trim()}>
        Skicka
      </button>
    </form>
  );
}
