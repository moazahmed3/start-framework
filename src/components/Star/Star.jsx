import React from "react";

export default function Star({ color }) {
  return (
    <div className="star my-4 d-flex align-items-center gap-3 justify-content-center">
      <div
        style={{ height: "4px", width: "70px", background: color }}
        className="line"
      ></div>
      <i class="fa-solid fa-star "></i>
      <div
        style={{ height: "4px", width: "70px", background: color }}
        className="line"
      ></div>
    </div>
  );
}
