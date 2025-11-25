import React from 'react';
import { useTechnologies } from '../hooks/useTechnologies';
import ProgressBar from '../components/ProgressBar';
import './Statistics.css';

function Statistics() {
  const { allTechnologies } = useTechnologies();

  const total = allTechnologies.length;
  const completed = allTechnologies.filter(t => t.status === 'completed').length;
  const inProgress = allTechnologies.filter(t => t.status === 'in-progress').length;
  const notStarted = allTechnologies.filter(t => t.status === 'not-started').length;
  
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const categoryStats = allTechnologies.reduce((acc, tech) => {
    acc[tech.category] = (acc[tech.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="statistics-page">
      <div className="page-header">
        <h1>Статистика изучения</h1>
        <p>Подробная аналитика вашего прогресса</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Общий прогресс</h3>
          <ProgressBar 
            progress={progressPercent}
            height={30}
            animated={true}
            showPercentage={true}
          />
          <div className="stat-details">
            <span>{completed} из {total} завершено</span>
          </div>
        </div>

        <div className="stats-cards">
          <div className="stat-item">
            <div className="stat-number">{total}</div>
            <div className="stat-label">Всего технологий</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{completed}</div>
            <div className="stat-label">Завершено</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{inProgress}</div>
            <div className="stat-label">В процессе</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{notStarted}</div>
            <div className="stat-label">Не начато</div>
          </div>
        </div>

        <div className="category-stats">
          <h3>Распределение по категориям</h3>
          <div className="category-list">
            {Object.entries(categoryStats).map(([category, count]) => (
              <div key={category} className="category-item">
                <span className="category-name">{category}</span>
                <span className="category-count">{count}</span>
                <div className="category-bar">
                  <div 
                    className="category-fill"
                    style={{ width: `${(count / total) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Statistics;