import { useState } from "react";
import { useConfetti } from "./hooks/useConfetti";
import ThoughtForm from "./components/ThoughtForm";
import Thought from "./components/Thought";

export default function App() {
  const [thoughts, setThoughts] = useState([]);
  const { canvasRef, explode } = useConfetti();

  const addThought = (text) => {
    setThoughts((prev) => [{ id: crypto.randomUUID(), text, boom: false }, ...prev]);
  };

  const blast = (id, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    explode(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setThoughts((prev) => prev.map((t) => (t.id === id ? { ...t, boom: true } : t)));
    setTimeout(() => setThoughts((prev) => prev.filter((t) => t.id !== id)), 450);
  };

  return (
    <main>
      <h1>Angry thoughts 💥</h1>
      <p className="sub">Skriv av dig. Klicka sedan på tanken för att spränga den.</p>

      <ThoughtForm onSubmit={addThought} />

      <div className="list">
        {thoughts.length === 0 && <div className="empty">Inga arga tankar just nu 😌</div>}
        {thoughts.map((t) => (
          <Thought key={t.id} thought={t} onBlast={blast} />
        ))}
        {thoughts.length > 0 && <div className="hint">Klicka på en tanke för att spränga den</div>}
      </div>

      <canvas ref={canvasRef} />
    </main>
  );
}
