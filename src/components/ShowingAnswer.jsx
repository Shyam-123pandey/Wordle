// ShowingAnswer.jsx
import React, { useState } from "react";

const ShowingAnswer = ({ requiredword }) => {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="popup">
      <div className="popup-box">
        <h3>Game Over</h3>
        <p>Correct Word: {requiredword}</p>
        <button onClick={() => setOpen(false)}>Close</button>
      </div>
    </div>
  );
};

export default ShowingAnswer;