import React, { useState } from 'react';
import './QuickActions.css';
import Modal from './Modal';

function QuickActions({ onMarkAllCompleted, onResetAll, onRandomNext, technologies }) {
  const [showExportModal, setShowExportModal] = useState(false);

  const handleExport = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      totalTechnologies: technologies.length,
      completed: technologies.filter(t => t.status === 'completed').length,
      technologies: technologies
    };
    const dataStr = JSON.stringify(data, null, 2);
    
    // Создаем blob и скачиваем файл
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `technology-tracker-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setShowExportModal(true);
  };

  return (
    <div className="quick-actions">
      <h3>Быстрые действия</h3>
      <div className="action-buttons">
        <button onClick={onMarkAllCompleted} className="action-btn completed">
          ✅ Отметить все как выполненные
        </button>
        <button onClick={onResetAll} className="action-btn reset">
          🔄 Сбросить все статусы
        </button>
        <button onClick={onRandomNext} className="action-btn random">
          🎲 Случайный выбор
        </button>
        <button onClick={handleExport} className="action-btn export">
          📤 Экспорт данных
        </button>
      </div>

      <Modal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        title="Экспорт данных"
      >
        <div className="export-modal-content">
          <p>✅ Данные успешно экспортированы!</p>
          <p>Файл с вашим прогрессом скачан на компьютер.</p>
          <button 
            onClick={() => setShowExportModal(false)}
            className="close-export-btn"
          >
            Закрыть
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default QuickActions;