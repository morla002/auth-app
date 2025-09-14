import React, { useState } from "react";
import { registerUser } from "../api";
import InputField from "../components/InputField";
import LoginCard from "../components/LoginCard";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      setMessage("Registration successful ✅");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage("Registration failed ❌");
    }
  };

  return (
    <LoginCard title="Register">
      <form onSubmit={handleSubmit}>
        <InputField
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <InputField
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <InputField
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
        >
          Register
        </button>
      </form>
      <p className="mt-3 text-red-500">{message}</p>
    </LoginCard>
  );
}

export default RegisterPage;
