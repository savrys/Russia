import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTechnologies } from '../hooks/useTechnologies';
import Modal from '../components/Modal';
import './AddTechnology.css';

function AddTechnology() {
  const navigate = useNavigate();
  const { allTechnologies, setTechnologies } = useTechnologies();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'frontend',
    status: 'not-started',
    notes: '',
    deadline: '',
    difficulty: 'beginner',
    resources: ['']
  });
  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Валидация формы
  const validateForm = () => {
    const newErrors = {};

    // Валидация названия
    if (!formData.title.trim()) {
      newErrors.title = 'Название технологии обязательно';
    } else if (formData.title.trim().length < 2) {
      newErrors.title = 'Название должно содержать минимум 2 символа';
    } else if (formData.title.trim().length > 50) {
      newErrors.title = 'Название не должно превышать 50 символов';
    }

    // Валидация описания
    if (!formData.description.trim()) {
      newErrors.description = 'Описание технологии обязательно';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Описание должно содержать минимум 10 символов';
    } else if (formData.description.trim().length > 500) {
      newErrors.description = 'Описание не должно превышать 500 символов';
    }

    // Валидация дедлайна
    if (formData.deadline) {
      const deadlineDate = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (deadlineDate < today) {
        newErrors.deadline = 'Дедлайн не может быть в прошлом';
      }
    }

    // Валидация ресурсов
    formData.resources.forEach((resource, index) => {
      if (resource && resource.trim() !== '') {
        if (!isValidUrl(resource)) {
          newErrors[`resource_${index}`] = 'Введите корректный URL (начинается с http:// или https://)';
        }
      }
    });

    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  };

  // Проверка URL
  const isValidUrl = (string) => {
    try {
      const url = new URL(string);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
      return false;
    }
  };

  // Валидация при каждом изменении формы
  useEffect(() => {
    validateForm();
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isFormValid) {
      const newTechnology = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toISOString(),
        // Очищаем пустые ресурсы
        resources: formData.resources.filter(resource => resource.trim() !== '')
      };

      const updatedTechnologies = [...allTechnologies, newTechnology];
      setTechnologies(updatedTechnologies);
      
      setShowSuccessModal(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Обработчик изменения ресурсов
  const handleResourceChange = (index, value) => {
    const newResources = [...formData.resources];
    newResources[index] = value;
    setFormData(prev => ({
      ...prev,
      resources: newResources
    }));
  };

  // Добавление нового поля ресурса
  const addResourceField = () => {
    setFormData(prev => ({
      ...prev,
      resources: [...prev.resources, '']
    }));
  };

  // Удаление поля ресурса
  const removeResourceField = (index) => {
    if (formData.resources.length > 1) {
      const newResources = formData.resources.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        resources: newResources
      }));
    }
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    navigate('/technologies');
  };

  return (
    <div className="add-technology-page">
      <div className="page-header">
        <h1>Добавить новую технологию</h1>
        <p>Заполните информацию о технологии, которую хотите изучить</p>
      </div>

      <form onSubmit={handleSubmit} className="technology-form" noValidate>
        {/* Поле названия */}
        <div className="form-group">
          <label htmlFor="title" className="required">
            Название технологии *
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            className={errors.title ? 'error' : ''}
            placeholder="Например: React, Node.js, TypeScript"
            aria-describedby={errors.title ? 'title-error' : undefined}
            aria-required="true"
            aria-invalid={!!errors.title}
            required
          />
          {errors.title && (
            <span id="title-error" className="error-message" role="alert">
              {errors.title}
            </span>
          )}
        </div>

        {/* Поле описания */}
        <div className="form-group">
          <label htmlFor="description" className="required">
            Описание *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className={errors.description ? 'error' : ''}
            placeholder="Опишите, что это за технология и для чего используется"
            aria-describedby={errors.description ? 'description-error' : undefined}
            aria-required="true"
            aria-invalid={!!errors.description}
            required
          />
          {errors.description && (
            <span id="description-error" className="error-message" role="alert">
              {errors.description}
            </span>
          )}
          <div className="character-count">
            {formData.description.length}/500 символов
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Категория</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="database">Базы данных</option>
              <option value="devops">DevOps</option>
              <option value="mobile">Мобильная разработка</option>
              <option value="other">Другое</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="difficulty">Уровень сложности</label>
            <select
              id="difficulty"
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
            >
              <option value="beginner">Начинающий</option>
              <option value="intermediate">Средний</option>
              <option value="advanced">Продвинутый</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Статус изучения</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="not-started">Не начато</option>
              <option value="in-progress">В процессе</option>
              <option value="completed">Завершено</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="deadline">
              Планируемая дата освоения
            </label>
            <input
              id="deadline"
              name="deadline"
              type="date"
              value={formData.deadline}
              onChange={handleChange}
              className={errors.deadline ? 'error' : ''}
              aria-describedby={errors.deadline ? 'deadline-error' : undefined}
              aria-invalid={!!errors.deadline}
            />
            {errors.deadline && (
              <span id="deadline-error" className="error-message" role="alert">
                {errors.deadline}
              </span>
            )}
          </div>
        </div>

        {/* Поля ресурсов */}
        <div className="form-group">
          <label>Ресурсы для изучения</label>
          {formData.resources.map((resource, index) => (
            <div key={index} className="resource-field">
              <input
                type="url"
                value={resource}
                onChange={(e) => handleResourceChange(index, e.target.value)}
                placeholder="https://example.com"
                className={errors[`resource_${index}`] ? 'error' : ''}
                aria-describedby={errors[`resource_${index}`] ? `resource-${index}-error` : undefined}
                aria-invalid={!!errors[`resource_${index}`]}
              />
              {formData.resources.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeResourceField(index)}
                  className="remove-resource"
                  aria-label={`Удалить ресурс ${index + 1}`}
                >
                  ×
                </button>
              )}
              {errors[`resource_${index}`] && (
                <span 
                  id={`resource-${index}-error`} 
                  className="error-message" 
                  role="alert"
                >
                  {errors[`resource_${index}`]}
                </span>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addResourceField}
            className="add-resource"
          >
            + Добавить ещё ресурс
          </button>
        </div>

        <div className="form-group">
          <label htmlFor="notes">Заметки (необязательно)</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            placeholder="Дополнительные заметки, ссылки на ресурсы и т.д."
          />
        </div>

        {/* Информация о валидности формы */}
        {!isFormValid && (
          <div className="form-validation-info" role="status" aria-live="polite">
            ⚠️ Заполните все обязательные поля корректно
          </div>
        )}

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/technologies')} className="btn btn-secondary">
            Отмена
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={!isFormValid}
            aria-describedby={!isFormValid ? 'form-validation-info' : undefined}
          >
            Добавить технологию
          </button>
        </div>
      </form>

      {/* Модальное окно успеха */}
      <Modal
        isOpen={showSuccessModal}
        onClose={handleSuccessClose}
        title="Технология успешно добавлена!"
      >
        <div className="success-modal-content">
          <p>✅ Технология "{formData.title}" была успешно добавлена в ваш трекер.</p>
          <div className="success-actions">
            <button onClick={handleSuccessClose} className="btn btn-primary">
              Перейти к списку технологий
            </button>
            <button 
              onClick={() => {
                setShowSuccessModal(false);
                setFormData({
                  title: '',
                  description: '',
                  category: 'frontend',
                  status: 'not-started',
                  notes: '',
                  deadline: '',
                  difficulty: 'beginner',
                  resources: ['']
                });
              }} 
              className="btn btn-secondary"
            >
              Добавить ещё одну
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default AddTechnology;