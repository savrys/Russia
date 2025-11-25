import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTechnologies } from '../hooks/useTechnologies';
import ProgressHeader from '../components/ProgressHeader';
import QuickActions from '../components/QuickActions';
import MuiDashboard from '../components/MuiDashboard'; // Исправлено: было MulDashboard
import DataManager from '../components/DataManager';
import './Home.css';

function Home() {
  const { isLoggedIn } = useAuth();
  const { allTechnologies, markAllCompleted, resetAll, progress } = useTechnologies();

  const handleRandomNext = () => {
    const notStartedTech = allTechnologies.filter(tech => tech.status === 'not-started');
    if (notStartedTech.length > 0) {
      const randomIndex = Math.floor(Math.random() * notStartedTech.length);
      alert(`Следующая технология для изучения: ${notStartedTech[randomIndex].title}`);
    } else {
      alert('Все технологии изучены! 🎉');
    }
  };

  return (
    <div className="home-page">
      <ProgressHeader technologies={allTechnologies} />
      
      <QuickActions 
        onMarkAllCompleted={markAllCompleted}
        onResetAll={resetAll}
        onRandomNext={handleRandomNext}
        technologies={allTechnologies}
      />

      {/* Заменяем старый Statistics на MUI Dashboard */}
      <MuiDashboard technologies={allTechnologies} />

      <div className="home-actions">
        <div className="action-cards">
          <div className="action-card">
            <h3>📚 Все технологии</h3>
            <p>Просмотрите полный список технологий для изучения</p>
            <Link to="/technologies" className="btn btn-primary">
              Перейти к технологиям
            </Link>
          </div>

          <div className="action-card">
            <h3>📊 Статистика</h3>
            <p>Подробная статистика вашего прогресса</p>
            <Link to="/statistics" className="btn btn-secondary">
              Смотреть статистику
            </Link>
          </div>

          {isLoggedIn && (
            <>
              <div className="action-card">
                <h3>➕ Добавить технологию</h3>
                <p>Добавьте новую технологию для изучения</p>
                <Link to="/add-technology" className="btn btn-success">
                  Добавить технологию
                </Link>
              </div>

              <div className="action-card">
                <h3>📁 Управление данными</h3>
                <p>Экспорт, импорт и резервное копирование</p>
                <DataManager />
              </div>
            </>
          )}
        </div>
      </div>

      <div className="progress-summary">
        <h2>Ваш прогресс: {progress}%</h2>
        <div className="progress-bar-large">
          <div 
            className="progress-fill-large"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p>Изучено {allTechnologies.filter(t => t.status === 'completed').length} из {allTechnologies.length} технологий</p>
      </div>
    </div>
  );
}

export default Home;