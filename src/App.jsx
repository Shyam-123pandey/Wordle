// src/App.jsx
import { useEffect, useState } from "react";
import "./App.css";
import Grid from "./components/Grid";
import getDailyword from "./utils/getDailyword";
import ShowingAnswer from "./components/Showinganswer";

function App() {
  const [board, setBoard] = useState(
    Array.from({ length: 6 }, () => Array(5).fill(""))
  );

  const [status, setStatus] = useState(
    Array.from({ length: 6 }, () => Array(5).fill(""))
  );

  const [requiredword, setRequiredword] = useState("");

  const [currentRow, setCurrentRow] = useState(0);
  const [currentCol, setCurrentCol] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [animateRow, setAnimateRow] = useState(-1);

  useEffect(() => {
    const word = getDailyword();
    setRequiredword(word);
  },[]) //this will render on first render only, because of the empty dependency array
  
  function checkguess(curr, required) {
    const result = Array(5).fill("gray");
    const wordarr = required.split("");

    // Step 1: Green
    for (let i = 0; i < 5; i++) {
      if (curr[i] === required[i]) {
        result[i] = "green";
        wordarr[i] = null;
      }
    }

    // Step 2: Yellow
    for (let i = 0; i < 5; i++) {
      if (result[i] === "green") continue;

      const index = wordarr.indexOf(curr[i]);
      if (index !== -1) {
        result[i] = "yellow";
        wordarr[index] = null;
      }
    }

    const newStatus = status.map((row) => [...row]);
    newStatus[currentRow] = result;

    setStatus(newStatus);
  }

  useEffect(() => {
    const handleKey = (e) => {
      const key = e.key;
      if (/^[a-zA-Z]$/.test(key)) {
        if (currentCol < 5 && currentRow < 6) {
          const newBoard = board.map((row) => [...row]);
          newBoard[currentRow][currentCol] = key.toUpperCase();

          setBoard(newBoard);
          setCurrentCol((prev) => prev + 1);
        }
      }

      else if (key === "Backspace") {
        if (currentCol > 0) {
          const newBoard = board.map((row) => [...row]);
          newBoard[currentRow][currentCol - 1] = "";

          setBoard(newBoard);
          setCurrentCol((prev) => prev - 1);
        }
      }

      else if (key === "Enter") {
        if(currentRow >= 5){
          // alert("Game Over! Please refresh to play again." + " The correct word was: " + requiredword);;
          // <ShowingAnswer requiredword={requiredword} />
          // setShowPopup(true);

          setShowPopup(false); // Ensure the popup is closed before showing it again
          setTimeout(() => (
            setShowPopup(true)
          ), 0); // Show the popup immediately after closing it
          return;
        }

        if (currentCol === 5) {
          const currval = board[currentRow].join("");
          checkguess(currval, requiredword);
          // at the time of submitting apply animation also and then move to next row and reset column to 0
          setAnimateRow(currentRow);
          setTimeout(() => {
            setCurrentRow((prev) => prev + 1);
            setCurrentCol(0);
            setAnimateRow(-1);
        }, 1500); // 1500ms for animation duration
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [board, currentRow, currentCol, status]);

  return (
    <div className="app">
      <h1>Wordle Clone</h1>
      <Grid board={board} status={status}  animateRow={animateRow} />
      {showPopup && <ShowingAnswer requiredword={requiredword} />}
    </div>
  );
}

export default App;