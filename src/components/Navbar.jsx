import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const Navbar = ({ cartItems, user, logout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const location = useLocation();

  // Проверяем, находимся ли в админке
  const isAdminPanel = location.pathname.startsWith("/admin");

  return (
    <header className="bg-[#0a0a0f]/90 text-white backdrop-blur-md fixed w-full top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* ЛОГОТИП */}
        <Link
          to={isAdminPanel ? "/admin" : "/"}
          className="text-2xl font-bold tracking-widest text-yellow-400 hover:text-yellow-300 transition"
        >
          B<span className="text-white">&</span>M
        </Link>

        {/* ДЕСКТОП МЕНЮ */}
        <nav className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-wide">
          {isAdminPanel ? (
            <>
              <NavLink
                to="/admin/products"
                className={({ isActive }) =>
                  isActive
                    ? "text-yellow-400"
                    : "hover:text-yellow-400 transition"
                }
              >
                Товары
              </NavLink>
              <NavLink
                to="/admin/orders"
                className={({ isActive }) =>
                  isActive
                    ? "text-yellow-400"
                    : "hover:text-yellow-400 transition"
                }
              >
                Заказы
              </NavLink>
              <NavLink
                to="/admin/settings"
                className={({ isActive }) =>
                  isActive
                    ? "text-yellow-400"
                    : "hover:text-yellow-400 transition"
                }
              >
                Настройки
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-yellow-400" : "hover:text-yellow-400 transition"
                }
              >
                Главная
              </NavLink>
              <NavLink
                to="/collections"
                className={({ isActive }) =>
                  isActive ? "text-yellow-400" : "hover:text-yellow-400 transition"
                }
              >
                Коллекции
              </NavLink>
              <NavLink
                to="/aboutpage"
                className={({ isActive }) =>
                  isActive ? "text-yellow-400" : "hover:text-yellow-400 transition"
                }
              >
                О нас
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive ? "text-yellow-400" : "hover:text-yellow-400 transition"
                }
              >
                Корзина ({cartItems.length})
              </NavLink>
            </>
          )}
        </nav>

        {/* АККАУНТ */}
        <div className="hidden md:flex items-center space-x-4 relative">
          {!user ? (
            <>
              <Link
                to="/register"
                className="border border-yellow-400 text-yellow-400 px-4 py-1 rounded-md hover:bg-yellow-400 hover:text-black transition"
              >
                Регистрация
              </Link>
              <Link
                to="/login"
                className="bg-yellow-400 text-black px-4 py-1 rounded-md font-semibold hover:bg-yellow-300 transition"
              >
                Войти
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="bg-yellow-400 text-black px-4 py-1 rounded-md font-semibold hover:bg-yellow-300 transition"
              >
                {user.username}
              </button>
              {accountOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-[#141414] border border-gray-700 rounded-lg shadow-lg py-2 flex flex-col">
                  {user.isAdmin && !isAdminPanel && (
                    <Link
                      to="/admin"
                      onClick={() => setAccountOpen(false)}
                      className="px-4 py-2 hover:bg-yellow-400 hover:text-black transition"
                    >
                      Админ панель
                    </Link>
                  )}
                  {isAdminPanel && (
                    <Link
                      to="/"
                      onClick={() => setAccountOpen(false)}
                      className="px-4 py-2 hover:bg-yellow-400 hover:text-black transition"
                    >
                      На сайт
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setAccountOpen(false);
                    }}
                    className="px-4 py-2 text-red-400 hover:bg-red-500/30 transition text-left"
                  >
                    Выйти
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* МОБИЛЬНОЕ МЕНЮ КНОПКА */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-yellow-400 text-2xl focus:outline-none"
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* МОБИЛЬНОЕ МЕНЮ */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0f] border-t border-gray-800 flex flex-col items-center space-y-4 py-4">
          {isAdminPanel ? (
            <>
              <NavLink
                to="/admin/products"
                onClick={() => setMenuOpen(false)}
                className="hover:text-yellow-400"
              >
                Товары
              </NavLink>
              <NavLink
                to="/admin/orders"
                onClick={() => setMenuOpen(false)}
                className="hover:text-yellow-400"
              >
                Заказы
              </NavLink>
              <NavLink
                to="/admin/settings"
                onClick={() => setMenuOpen(false)}
                className="hover:text-yellow-400"
              >
                Настройки
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/" onClick={() => setMenuOpen(false)} className="hover:text-yellow-400">
                Главная
              </NavLink>
              <NavLink
                to="/collections"
                onClick={() => setMenuOpen(false)}
                className="hover:text-yellow-400"
              >
                Коллекции
              </NavLink>
              <NavLink
                to="/aboutpage"
                onClick={() => setMenuOpen(false)}
                className="hover:text-yellow-400"
              >
                О нас
              </NavLink>
              <NavLink
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className="hover:text-yellow-400"
              >
                Корзина ({cartItems.length})
              </NavLink>
            </>
          )}

          {/* Авторизация / выход */}
          {!user ? (
            <div className="flex space-x-3 pt-4">
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="border border-yellow-400 text-yellow-400 px-3 py-1 rounded-md hover:bg-yellow-400 hover:text-black transition"
              >
                Регистрация
              </Link>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="bg-yellow-400 text-black px-3 py-1 rounded-md font-semibold hover:bg-yellow-300 transition"
              >
                Войти
              </Link>
            </div>
          ) : (
            <div className="flex flex-col pt-4 w-full items-center">
              {user.isAdmin && !isAdminPanel && (
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="w-full text-center px-4 py-2 hover:bg-yellow-400 hover:text-black transition rounded-md"
                >
                  Админ панель
                </Link>
              )}
              {isAdminPanel && (
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="w-full text-center px-4 py-2 hover:bg-yellow-400 hover:text-black transition rounded-md"
                >
                  На сайт
                </Link>
              )}
              <button
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="w-full text-center px-4 py-2 text-red-400 hover:bg-red-500/30 transition rounded-md"
              >
                Выйти
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
