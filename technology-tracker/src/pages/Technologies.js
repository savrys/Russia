import React, { useState } from 'react';
import { useTechnologies } from '../hooks/useTechnologies';
import TechnologyCard from '../components/TechnologyCard';
import MuiTechnologyCard from '../components/MuiTechnologyCard';
import './Technologies.css';

function Technologies() {
  const { technologies, allTechnologies, searchQuery, setSearchQuery, updateStatus, updateNotes } = useTechnologies();
  const [filter, setFilter] = useState('all');
  const [useMuiCards, setUseMuiCards] = useState(false);

  const filteredTechnologies = technologies.filter(tech => {
    if (filter === 'all') return true;
    return tech.status === filter;
  });

  const statusCounts = {
    all: allTechnologies.length,
    'not-started': allTechnologies.filter(t => t.status === 'not-started').length,
    'in-progress': allTechnologies.filter(t => t.status === 'in-progress').length,
    completed: allTechnologies.filter(t => t.status === 'completed').length,
  };

  const TechnologyCardComponent = useMuiCards ? MuiTechnologyCard : TechnologyCard;

  return (
    <div className="technologies-page">
      <div className="page-header">
        <h1>Все технологии</h1>
        <p>Управляйте своим прогрессом изучения технологий</p>
        
        <div className="view-toggle">
          <button 
            className={!useMuiCards ? 'active' : ''}
            onClick={() => setUseMuiCards(false)}
          >
            Стандартный вид
          </button>
          <button 
            className={useMuiCards ? 'active' : ''}
            onClick={() => setUseMuiCards(true)}
          >
            MUI вид
          </button>
        </div>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Поиск по технологиям..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            Все ({statusCounts.all})
          </button>
          <button 
            className={filter === 'not-started' ? 'active' : ''}
            onClick={() => setFilter('not-started')}
          >
            Не начатые ({statusCounts['not-started']})
          </button>
          <button 
            className={filter === 'in-progress' ? 'active' : ''}
            onClick={() => setFilter('in-progress')}
          >
            В процессе ({statusCounts['in-progress']})
          </button>
          <button 
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Завершённые ({statusCounts.completed})
          </button>
        </div>
      </div>

      <div className={`technologies-grid ${useMuiCards ? 'mui-grid' : ''}`}>
        {filteredTechnologies.map(technology => (
          <TechnologyCardComponent
            key={technology.id}
            technology={technology}
            onStatusChange={updateStatus}
            onNotesChange={updateNotes}
          />
        ))}
      </div>

      {filteredTechnologies.length === 0 && (
        <div className="empty-state">
          <h3>😕 Технологии не найдены</h3>
          <p>Попробуйте изменить параметры поиска или фильтрации</p>
          <button onClick={() => { setSearchQuery(''); setFilter('all'); }}>
            Сбросить фильтры
          </button>
        </div>
      )}
    </div>
  );
}

export default Technologies;