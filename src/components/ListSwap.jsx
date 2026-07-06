import { useEffect, useState } from "react";

const ListSwap = () => {
  const [box1, setBox1] = useState([]);
  const [box2, setBox2] = useState([]);
  const [selectedBox1, setSelectedBox1] = useState([]);
  const [selectedBox2, setSelectedBox2] = useState([]);

  const fetchStudentsAPI1 = () =>
    Promise.resolve([
      { regId: "101", name: "Alice", marks: 85 },
      { regId: "102", name: "Bob", marks: 90 },
      { regId: "103", name: "Charlie", marks: 75 },
    ]);

  const fetchStudentsAPI2 = () =>
    Promise.resolve([
      { regId: "102", name: "Bob", marks: 90 },
      { regId: "104", name: "David", marks: 82 },
      { regId: "105", name: "Eva", marks: 88 },
    ]);

  useEffect(() => {
    Promise.all([fetchStudentsAPI1(), fetchStudentsAPI2()]).then(
      ([data1, data2]) => {
        const merged = [...data1, ...data2];
        const unique = Array.from(
          new Map(merged.map((item) => [item.regId, item])).values(),
        );
        setBox1(unique);
      },
    );
  }, []);

  const handleSelection = (regId, fromBox) => {
    if (fromBox === "box1") {
      setSelectedBox1((prev) =>
        prev.includes(regId)
          ? prev.filter((id) => id !== regId)
          : [...prev, regId],
      );
    } else {
      setSelectedBox2((prev) =>
        prev.includes(regId)
          ? prev.filter((id) => id !== regId)
          : [...prev, regId],
      );
    }
  };

  const moveToBox2 = () => {
    const selectedStudents = box1.filter((s) => selectedBox1.includes(s.regId));
    setBox2([...box2, ...selectedStudents]);
    setBox1(box1.filter((s) => !selectedBox1.includes(s.regId)));
    setSelectedBox1([]);
  };

  const moveToBox1 = () => {
    const selectedStudents = box2.filter((s) => selectedBox2.includes(s.regId));
    setBox1([...box1, ...selectedStudents]);
    setBox2(box2.filter((s) => !selectedBox2.includes(s.regId)));
    setSelectedBox2([]);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "20px",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      {/* Box 1 */}
      <div>
        <div>Box 1</div>
        {box1.map((student) => (
          <div key={student.regId}>
            <label>
              <input
                type="checkbox"
                checked={selectedBox1.includes(student.regId)}
                onChange={() => handleSelection(student.regId, "box1")}
              />
            </label>
            {student.name} ({student.marks})
          </div>
        ))}
      </div>

      {/* Arrows */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <button onClick={moveToBox2}>{">>"}</button>
        <button onClick={moveToBox1}>{"<<"}</button>
      </div>

      {/* Box 2 */}
      <div>
        <div>Box 2</div>
        {box2.map((student) => (
          <div key={student.regId}>
            <label>
              <input
                type="checkbox"
                checked={selectedBox2.includes(student.regId)}
                onChange={() => handleSelection(student.regId, "box2")}
              />
            </label>
            {student.name} ({student.marks})
          </div>
        ))}
      </div>
    </div>
  );
};
export default ListSwap;
