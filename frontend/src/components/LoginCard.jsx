// src/components/LoginCard.jsx
import React from "react";

function LoginCard({ title, children }) {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-bold mb-4 text-center">{title}</h2>
      {children}
    </div>
  );
}

export default LoginCard;
