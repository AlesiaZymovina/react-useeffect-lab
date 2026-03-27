import React, { useState, useEffect } from "react";

function ColorBlock() {
  const colors = ["pink", "purple", "orange", "cyan"];
  const [index, setIndex] = useState(0);

  const changeColor = () => {
    setIndex((prev) => (prev + 1) % colors.length);
  };

  useEffect(() => {
    console.log("Поточний колір:", colors[index]);
  }, [index]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <div
        style={{
          width: "150px",
          height: "150px",
          margin: "0 auto",
          borderRadius: "50%",
          backgroundColor: colors[index],
          transition: "0.4s",
          boxShadow: "0 0 25px rgba(0,0,0,0.2)",
          transform: "scale(1)",
        }}
      ></div>

      <button
        onClick={changeColor}
        style={{
          marginTop: "30px",
          padding: "10px 25px",
          borderRadius: "20px",
          border: "none",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Змінити колір
      </button>
    </div>
  );
}

export default ColorBlock;