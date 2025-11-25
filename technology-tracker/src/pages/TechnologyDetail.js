import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTechnologies } from '../hooks/useTechnologies';
import Modal from '../components/Modal';
import './TechnologyDetail.css';

function TechnologyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allTechnologies, updateStatus, updateNotes } = useTechnologies();
  const [technology, setTechnology] = useState(null);
  const [isNotesModalOpen, setIsNotesModalOpen] = useState(false);
  const [localNotes, setLocalNotes] = useState('');

  useEffect(() => {
    const tech = allTechnologies.find(t => t.id === parseInt(id));
    if (tech) {
      setTechnology(tech);
      setLocalNotes(tech.notes || '');
    }
  }, [id, allTechnologies]);

  const handleStatusChange = (newStatus) => {
    if (technology) {
      updateStatus(technology.id, newStatus);
      setTechnology({ ...technology, status: newStatus });
    }
  };

  const handleSaveNotes = () => {
    if (technology) {
      updateNotes(technology.id, localNotes);
      setIsNotesModalOpen(false);
    }
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case 'not-started':
        return { text: 'Не начато', color: '#ff6b6b', icon: '🔴' };
      case 'in-progress':
        return { text: 'В процессе', color: '#4ecdc4', icon: '⏳' };
      case 'completed':
        return { text: 'Завершено', color: '#45b7d1', icon: '✅' };
      default:
        return { text: status, color: '#666', icon: '❓' };
    }
  };

  if (!technology) {
    return (
      <div className="technology-detail-page">
        <div className="not-found">
          <h1>Технология не найдена</h1>
          <p>Технология с ID {id} не существует.</p>
          <Link to="/technologies" className="btn btn-primary">
            ← Назад к списку
          </Link>
        </div>
      </div>
    );
  }

  const statusInfo = getStatusInfo(technology.status);

  return (
    <div className="technology-detail-page">
      <div className="detail-header">
        <Link to="/technologies" className="back-link">
          ← Назад к списку
        </Link>
        <h1>{technology.title}</h1>
        <div className="status-badge" style={{ backgroundColor: statusInfo.color }}>
          {statusInfo.icon} {statusInfo.text}
        </div>
      </div>

      <div className="detail-content">
        <div className="detail-section">
          <h3>Описание</h3>
          <p>{technology.description}</p>
        </div>

        <div className="detail-section">
          <h3>Категория</h3>
          <span className="category-tag">{technology.category}</span>
        </div>

        <div className="detail-section">
          <h3>Управление статусом</h3>
          <div className="status-controls">
            <button
              onClick={() => handleStatusChange('not-started')}
              className={`status-btn ${technology.status === 'not-started' ? 'active' : ''}`}
              style={{ borderColor: '#ff6b6b' }}
            >
              🔴 Не начато
            </button>
            <button
              onClick={() => handleStatusChange('in-progress')}
              className={`status-btn ${technology.status === 'in-progress' ? 'active' : ''}`}
              style={{ borderColor: '#4ecdc4' }}
            >
              ⏳ В процессе
            </button>
            <button
              onClick={() => handleStatusChange('completed')}
              className={`status-btn ${technology.status === 'completed' ? 'active' : ''}`}
              style={{ borderColor: '#45b7d1' }}
            >
              ✅ Завершено
            </button>
          </div>
        </div>

        <div className="detail-section">
          <div className="notes-header">
            <h3>Мои заметки</h3>
            <button 
              onClick={() => setIsNotesModalOpen(true)}
              className="edit-notes-btn"
            >
              {technology.notes ? '✏️ Редактировать' : '📝 Добавить заметки'}
            </button>
          </div>
          {technology.notes ? (
            <div className="notes-preview">
              <p>{technology.notes}</p>
            </div>
          ) : (
            <p className="no-notes">Заметки пока не добавлены</p>
          )}
        </div>
      </div>

      <Modal
        isOpen={isNotesModalOpen}
        onClose={() => setIsNotesModalOpen(false)}
        title="Редактирование заметок"
      >
        <div className="notes-modal-content">
          <textarea
            value={localNotes}
            onChange={(e) => setLocalNotes(e.target.value)}
            placeholder="Записывайте сюда важные моменты, ссылки, примеры кода..."
            rows="8"
            className="notes-textarea"
          />
          <div className="notes-actions">
            <button onClick={handleSaveNotes} className="save-notes-btn">
              💾 Сохранить заметки
            </button>
            <span className="notes-counter">
              {localNotes.length} символов
            </span>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default TechnologyDetail;