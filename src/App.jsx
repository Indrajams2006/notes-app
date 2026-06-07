
import "./App.css";
import { useState, useEffect } from "react";


function App() {
  const [note, setNote] = useState("");
  const [deadline, setDeadline] = useState("");

  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  

useEffect(() => {
  localStorage.setItem("notes", JSON.stringify(notes));
}, [notes]);

const addNote = () => {
  if (note.trim() === "") return;

 const newNote = {
  text: note,
  createdAt: new Date().toLocaleString(),
  deadline: deadline
};

  setNotes([...notes, newNote]);
  setNote("");
  setDeadline("");
};
  const deleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  return (
    <div className="container">
      <h1>My Notes App</h1>
      <p>{notes.length} note(s)</p>

      <div className="input-section">
  <input
    type="text"
    placeholder="Write a note..."
    value={note}
    onChange={(e) => setNote(e.target.value)}
  />

  <input
    type="datetime-local"
    value={deadline}
    onChange={(e) => setDeadline(e.target.value)}
  />

  <button onClick={addNote}>Add Note</button>
</div>

      <ul>
       {notes.map((item, index) => (
  <li key={index}>
    <div>
  <p>{item.text}</p>

  <small>
    Created: {item.createdAt}
  </small>

  <br />

  <small>
  📅 Deadline: {item.deadline ? new Date(item.deadline).toLocaleString() : "No deadline"}
</small>
</div>

    <button onClick={() => deleteNote(index)}>
      Delete
    </button>
  </li>
))}
      </ul>
    </div>
  );

}
export default App;
