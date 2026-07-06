
// TODO: incomplete

const Chess = () => {
  const rows = 8; // Number of rows
  const cols = 8; // Number of columns

  const boolArray = Array(rows)
    .fill(null)
    .map((_, rowIndex) =>
      Array(cols)
        .fill(null)
        .map((_, colIndex) => (rowIndex + colIndex) % 2 === 0)
    );

  console.log(boolArray, "boolArray");
  return (
    <div>
      Chess
      {boolArray.map((row, rowIndex) => (
        <div
          key={rowIndex}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(8, 1fr)",
            gap: "5px",
          }}
        >
          {row.map((cell, colIndex) => (
            <div
              key={colIndex}
              style={{
                width: "100px",
                height: "100px",
                backgroundColor: cell ? "green" : "red",
              }}
            >
              {/* Render value (optional) */}
              {cell.toString()}
            </div>
          ))}
        </div>
      ))}
      {/* // <div
    //   style={{
    //     display: "grid",
    //     gridTemplateColumns: "repeat(8, 1fr)",
    //     gap: "1rem",
    //   }}
    // >
    //   {Array.from(Array(64), (_, i) => {
    //     const isBlack = i % 2 === 0;
    //     console.log(`${i + 1} => `, (i % 2 === 0) % 8);

    //     return (
    //       <div
    //         key={i}
    //         style={{
    //           width: "10px",
    //           height: "10px",
    //           backgroundColor: `${isBlack ? "black" : "gray"}`,
    //           color: "red"
    //         }}
    //       >
    //         {/* {i + 1} 
    //       </div>
    //     );
    //   })}
    // </div> */}
    </div>
  );
};
export default Chess;
