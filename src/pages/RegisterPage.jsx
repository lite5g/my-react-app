import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterPage = ({ login }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert("Введите имя и пароль");
      return;
    }

   
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.username === username)) {
      alert("Такой пользователь уже существует!");
      return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    
    login(username, password);
    navigate("/");
  };

  return (
    <main className="bg-[#0a0a0f] min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleRegister}
        className="bg-[#141414] p-8 rounded-2xl shadow-lg w-80 flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-yellow-400 text-center">Регистрация</h1>
        <input
          type="text"
          placeholder="Имя пользователя"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="px-4 py-2 rounded-md bg-[#1e1e1e] text-gray-200 outline-none"
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="px-4 py-2 rounded-md bg-[#1e1e1e] text-gray-200 outline-none"
        />
        <button
          type="submit"
          className="bg-yellow-400 text-black py-2 rounded-md font-semibold hover:bg-yellow-300 transition"
        >
          Зарегистрироваться
        </button>
      </form>
    </main>
  );
};

export default RegisterPage;
