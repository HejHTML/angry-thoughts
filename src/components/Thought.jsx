export default function Thought({ thought, onBlast }) {
  const size = Math.min(280, 120 + thought.text.length * 2.5);

  return (
    <button
      className={"thought" + (thought.boom ? " boom" : "")}
      style={{ width: size }}
      onClick={(e) => onBlast(thought.id, e)}
    >
      {thought.text}
    </button>
  );
}
