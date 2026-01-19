import { useEffect, useState } from "react";

//TODO: prevent userclick when resetting is in porgress

const GridLight = () => {
  const [grid, setGrid] = useState([
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
    { bg: "gray" },
  ]);
  const [orders, setOrders] = useState([]);
  const allGreen = grid.every((val) => val.bg === "green");

  const handleClick = (idx) => {
    if (allGreen) return;
    if (grid[idx].bg === "green") return;

    setOrders((prev) => [...prev, idx]);
    setGrid((prev) => {
      return prev.map((d, i) => {
        return {
          ...d,
          bg: idx === i ? "green" : d.bg,
        };
      });
    });
  };

  useEffect(() => {
    if (grid.length === orders.length) {
      orders.forEach((order, i) => {
        const interval = setTimeout(
          () =>
            setGrid((prev) => {
              return prev.map((d, idx) => ({
                ...d,
                bg: idx === order ? "gray" : d.bg,
              }));
            }),
          (i + 1) * 1000, // bug : was using order number instead of index
        );

        return () => clearTimeout(interval);
      });
      setOrders([]);
    }
  }, [allGreen]);

  return (
    <div className="grid grid-cols-2 gap-1">
      {grid.map((item, idx) => (
        <button
          key={idx}
          style={{
            backgroundColor: item.bg,
          }}
          className={`h-36 w-36 cursor-pointer rounded-md`}
          onClick={() => handleClick(idx)}
        ></button>
      ))}
    </div>
  );
};
export default GridLight;
