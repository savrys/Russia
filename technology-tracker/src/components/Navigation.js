import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import DataManager from './DataManager';
import './Navigation.css';

function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Функция для открытия DataManager
  const handleDataManagerClick = () => {
    // Поскольку DataManager использует свою собственную модалку,
    // мы не можем открыть её напрямую из навигации.
    // Вместо этого покажем сообщение или можем переделать логику
    alert('Управление данными доступно на главной странице в разделе "Управление данными"');
  };

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <Link to="/">
          <h1>🚀 Трекер технологий</h1>
        </Link>
      </div>
      
      <ul className="nav-menu">
        <li>
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'active' : ''}
          >
            Главная
          </Link>
        </li>
        <li>
          <Link 
            to="/technologies" 
            className={location.pathname === '/technologies' ? 'active' : ''}
          >
            Технологии
          </Link>
        </li>
        <li>
          <Link 
            to="/statistics" 
            className={location.pathname === '/statistics' ? 'active' : ''}
          >
            Статистика
          </Link>
        </li>
        
        {isLoggedIn ? (
          <>
            <li>
              <Link 
                to="/add-technology" 
                className={location.pathname === '/add-technology' ? 'active' : ''}
              >
                Добавить
              </Link>
            </li>
            <li className="user-menu">
              <span>👤 {user?.username}</span>
              <div className="user-dropdown">
                <Link to="/profile">Профиль</Link>
                {/* Добавляем ссылку на управление данными */}
                <button onClick={handleDataManagerClick}>
                  Управление данными
                </button>
                <button onClick={handleLogout}>Выйти</button>
              </div>
            </li>
          </>
        ) : (
          <li>
            <Link 
              to="/login" 
              className={location.pathname === '/login' ? 'active' : ''}
            >
              Войти
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;