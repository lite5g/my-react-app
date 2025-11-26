import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = ({ login }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "123") {
      login(username, password);
      navigate("/");
      return;
    }

  
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {                                                                                                                                                                                                                                                                                    
      login(username, password);
      navigate("/");
    } else {
      alert("Неверное имя пользователя или пароль");
    }
  };

  return (
    <main className="bg-[#0a0a0f] min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-[#141414] p-8 rounded-2xl shadow-lg w-80 flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-yellow-400 text-center">Вход</h1>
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
          Войти
        </button>
      </form>
    </main>
  );
};

export default LoginPage;

