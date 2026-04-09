import Tile from "./Tile";

const Row = ({ row, status, isanimating }) => {
  return (
    <div className="row">
      {row.map((letter, i) => (
        <Tile key={i} letter={letter} status={status[i]} isanimating={isanimating} />
      ))}
    </div>
  );
};

export default Row;