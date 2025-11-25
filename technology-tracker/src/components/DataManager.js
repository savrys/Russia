import React, { useState, useRef } from 'react';
import { useTechnologies } from '../hooks/useTechnologies';
import Modal from './Modal';
import './DataManager.css';

function DataManager() {
  const { technologies, allTechnologies, setTechnologies } = useTechnologies();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');
  const fileInputRef = useRef(null);

  // Экспорт данных в JSON файл
  const handleExport = () => {
    const exportData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      technologies: allTechnologies,
      stats: {
        total: allTechnologies.length,
        completed: allTechnologies.filter(t => t.status === 'completed').length,
        inProgress: allTechnologies.filter(t => t.status === 'in-progress').length
      }
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `technology-tracker-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setImportSuccess(`Данные успешно экспортированы (${allTechnologies.length} технологий)`);
  };

  // Импорт данных из JSON файла
  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const fileContent = e.target.result;
        const importedData = JSON.parse(fileContent);
        
        // Проверяем структуру файла
        if (!importedData.technologies || !Array.isArray(importedData.technologies)) {
          throw new Error('Неверный формат файла: отсутствует массив technologies');
        }

        // Валидация каждой технологии
        const validTechnologies = importedData.technologies.filter(tech => 
          tech && tech.id && tech.title && tech.description
        );

        if (validTechnologies.length === 0) {
          throw new Error('В файле нет валидных технологий');
        }

        // Добавляем импортированные технологии (исключая дубликаты по ID)
        setTechnologies(prev => {
          const newTech = validTechnologies.filter(newTech => 
            !prev.some(existingTech => existingTech.id === newTech.id)
          );
          const mergedTechnologies = [...prev, ...newTech];
          return mergedTechnologies;
        });

        setImportError('');
        setImportSuccess(`Успешно импортировано ${validTechnologies.length} технологий`);
        
      } catch (error) {
        setImportError(`Ошибка импорта: ${error.message}`);
        setImportSuccess('');
      }
    };

    reader.onerror = () => {
      setImportError('Ошибка чтения файла');
      setImportSuccess('');
    };

    reader.readAsText(file);
    
    // Сбрасываем input чтобы можно было выбрать тот же файл снова
    event.target.value = '';
  };

  // Очистка всех данных
  const handleClearAll = () => {
    if (window.confirm('Вы уверены, что хотите удалить все данные? Это действие нельзя отменить.')) {
      setTechnologies([]);
      setImportSuccess('Все данные успешно очищены');
      setImportError('');
    }
  };

  // Сброс уведомлений
  const resetNotifications = () => {
    setImportError('');
    setImportSuccess('');
  };

  return (
    <div className="data-manager">
      <button 
        onClick={() => setIsModalOpen(true)}
        className="btn btn-secondary"
      >
        📁 Управление данными
      </button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetNotifications();
        }}
        title="Управление данными"
      >
        <div className="data-manager-content">
          {/* Уведомления */}
          {importError && (
            <div className="alert alert-error" role="alert">
              ❌ {importError}
            </div>
          )}
          
          {importSuccess && (
            <div className="alert alert-success" role="alert">
              ✅ {importSuccess}
            </div>
          )}

          {/* Статистика */}
          <div className="data-stats">
            <h4>Текущая статистика:</h4>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">{allTechnologies.length}</span>
                <span className="stat-label">Всего технологий</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{allTechnologies.filter(t => t.status === 'completed').length}</span>
                <span className="stat-label">Завершено</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{allTechnologies.filter(t => t.status === 'in-progress').length}</span>
                <span className="stat-label">В процессе</span>
              </div>
            </div>
          </div>

          {/* Действия */}
          <div className="data-actions">
            <div className="action-group">
              <h4>Экспорт данных</h4>
              <p>Скачайте резервную копию ваших данных в формате JSON</p>
              <button 
                onClick={handleExport}
                disabled={allTechnologies.length === 0}
                className="btn btn-primary export-btn"
              >
                📥 Экспортировать в JSON
              </button>
            </div>

            <div className="action-group">
              <h4>Импорт данных</h4>
              <p>Загрузите ранее экспортированные данные из JSON файла</p>
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleImport}
                ref={fileInputRef}
                id="file-import"
                className="file-input"
              />
              <label htmlFor="file-import" className="btn btn-secondary import-btn">
                📤 Выбрать файл для импорта
              </label>
            </div>

            <div className="action-group">
              <h4>Очистка данных</h4>
              <p>Полностью удалите все данные из приложения</p>
              <button 
                onClick={handleClearAll}
                disabled={allTechnologies.length === 0}
                className="btn btn-danger clear-btn"
              >
                🗑️ Очистить все данные
              </button>
            </div>
          </div>

          {/* Информация о формате */}
          <div className="format-info">
            <h4>Формат данных:</h4>
            <ul>
              <li>Поддерживается только формат JSON</li>
              <li>Файл должен содержать массив technologies</li>
              <li>Каждая технология должна иметь id, title и description</li>
              <li>Дубликаты по ID будут пропущены</li>
            </ul>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default DataManager;