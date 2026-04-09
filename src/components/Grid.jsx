import Row from "./Row";

const Grid = ({ board, status , animateRow}) => {
  return (
    <div className="grid">
      {board.map((row, i) => (
        <Row key={i} row={row} status={status[i]} isanimating = {i === animateRow} />
      ))}
    </div>
  );
};

export default Grid;