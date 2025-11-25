import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useTechnologies } from '../hooks/useTechnologies';
import './UserProfile.css';

function UserProfile() {
  const { user } = useAuth();
  const { allTechnologies } = useTechnologies();

  const completedCount = allTechnologies.filter(t => t.status === 'completed').length;
  const inProgressCount = allTechnologies.filter(t => t.status === 'in-progress').length;
  const favoriteCategory = allTechnologies.reduce((acc, tech) => {
    acc[tech.category] = (acc[tech.category] || 0) + 1;
    return acc;
  }, {});

  const mostCommonCategory = Object.entries(favoriteCategory).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="user-profile-page">
      <div className="page-header">
        <h1>Профиль пользователя</h1>
        <p>Информация о вашем аккаунте и прогрессе</p>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-header">
            <div className="avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <h2>{user?.username}</h2>
              <p className="user-email">{user?.email}</p>
            </div>
          </div>

          <div className="profile-stats">
            <h3>Статистика обучения</h3>
            <div className="stats-grid">
              <div className="stat">
                <div className="stat-value">{allTechnologies.length}</div>
                <div className="stat-label">Всего технологий</div>
              </div>
              <div className="stat">
                <div className="stat-value">{completedCount}</div>
                <div className="stat-label">Завершено</div>
              </div>
              <div className="stat">
                <div className="stat-value">{inProgressCount}</div>
                <div className="stat-label">В процессе</div>
              </div>
              <div className="stat">
                <div className="stat-value">
                  {mostCommonCategory ? mostCommonCategory[0] : 'Нет данных'}
                </div>
                <div className="stat-label">Любимая категория</div>
              </div>
            </div>
          </div>

          <div className="recent-activity">
            <h3>Недавняя активность</h3>
            {allTechnologies
              .filter(tech => tech.status === 'completed' || tech.status === 'in-progress')
              .slice(0, 5)
              .map(tech => (
                <div key={tech.id} className="activity-item">
                  <span className="activity-tech">{tech.title}</span>
                  <span className={`activity-status status-${tech.status}`}>
                    {tech.status === 'completed' ? '✅ Завершено' : '⏳ В процессе'}
                  </span>
                </div>
              ))}
            
            {allTechnologies.filter(tech => tech.status === 'completed' || tech.status === 'in-progress').length === 0 && (
              <p className="no-activity">Активность пока отсутствует</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;