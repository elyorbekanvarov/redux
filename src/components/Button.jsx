import React from "react";

function Button({ onClick, children }) {
  return (
    <button onClick={onClick} className="btn btn-primary w-full">
      Primary
    </button>
  );
}

export default Button;
