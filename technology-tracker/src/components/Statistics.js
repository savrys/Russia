import React from 'react';
import './Statistics.css';

function Statistics({ technologies }) {
  const total = technologies.length;
  const completed = technologies.filter(t => t.status === 'completed').length;
  const inProgress = technologies.filter(t => t.status === 'in-progress').length;
  const notStarted = technologies.filter(t => t.status === 'not-started').length;

  const getMostCommonStatus = () => {
    const statusCounts = {
      'not-started': notStarted,
      'in-progress': inProgress,
      'completed': completed
    };
    
    return Object.keys(statusCounts).reduce((a, b) => 
      statusCounts[a] > statusCounts[b] ? a : b
    );
  };

  const statusText = {
    'not-started': 'Не начатые',
    'in-progress': 'В процессе',
    'completed': 'Завершенные'
  };

  return (
    <div className="statistics">
      <h3>Статистика изучения</h3>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{total}</div>
          <div className="stat-label">Всего технологий</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{completed}</div>
          <div className="stat-label">Завершено</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{inProgress}</div>
          <div className="stat-label">В процессе</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{notStarted}</div>
          <div className="stat-label">Не начато</div>
        </div>
      </div>
      <div className="most-common">
        Самая частая категория: <strong>{statusText[getMostCommonStatus()]}</strong>
      </div>
    </div>
  );
}

export default Statistics;