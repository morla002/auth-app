// src/components/InputField.jsx
import React from "react";

function InputField({ label, type = "text", name, value, onChange }) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
      />
    </div>
  );
}

export default InputField;
