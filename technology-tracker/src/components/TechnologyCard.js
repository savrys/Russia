import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material'; // Исправлено: было @hui/material
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Notes as NotesIcon
} from '@mui/icons-material'; // Исправлено: было @hui/icons-material

function MuiTechnologyCard({ technology, onStatusChange, onNotesChange, onEdit, onDelete }) {
  const [isNotesDialogOpen, setIsNotesDialogOpen] = useState(false);
  const [localNotes, setLocalNotes] = useState(technology.notes);

  const handleStatusChange = () => {
    const statusOrder = ['not-started', 'in-progress', 'completed'];
    const currentIndex = statusOrder.indexOf(technology.status);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    onStatusChange(technology.id, statusOrder[nextIndex]);
  };

  const handleSaveNotes = () => {
    onNotesChange(technology.id, localNotes);
    setIsNotesDialogOpen(false);
  };

  const getStatusColor = () => {
    switch (technology.status) {
      case 'completed': return 'success';
      case 'in-progress': return 'warning';
      default: return 'default';
    }
  };

  const getStatusText = () => {
    switch (technology.status) {
      case 'completed': return 'Завершено';
      case 'in-progress': return 'В процессе';
      default: return 'Не начато';
    }
  };

  const getStatusIcon = () => {
    switch (technology.status) {
      case 'completed': return '✅';
      case 'in-progress': return '⏳';
      default: return '🔴';
    }
  };

  return (
    <>
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ flexGrow: 1 }}>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
            <Typography variant="h6" component="h3" sx={{ flex: 1 }}>
              {technology.title}
            </Typography>
            <Chip 
              label={technology.category} 
              size="small" 
              variant="outlined"
              sx={{ ml: 1 }}
            />
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {technology.description}
          </Typography>

          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Chip 
              label={getStatusText()}
              color={getStatusColor()}
              size="small"
            />
            <Typography variant="body2" sx={{ ml: 1 }}>
              {getStatusIcon()}
            </Typography>
          </Box>

          {technology.notes && (
            <Box 
              sx={{ 
                bgcolor: 'grey.50', 
                p: 1, 
                borderRadius: 1,
                cursor: 'pointer'
              }}
              onClick={() => setIsNotesDialogOpen(true)}
            >
              <Typography variant="body2" color="text.secondary">
                📝 Есть заметки
              </Typography>
            </Box>
          )}
        </CardContent>

        <CardActions sx={{ justifyContent: 'space-between' }}>
          <Button 
            size="small" 
            onClick={handleStatusChange}
            variant={technology.status === 'completed' ? 'outlined' : 'contained'}
          >
            Сменить статус
          </Button>
          
          <Box>
            <IconButton 
              size="small" 
              onClick={() => setIsNotesDialogOpen(true)}
              title="Редактировать заметки"
            >
              <NotesIcon />
            </IconButton>
            {onEdit && (
              <IconButton 
                size="small" 
                onClick={() => onEdit(technology)}
                title="Редактировать"
              >
                <EditIcon />
              </IconButton>
            )}
            {onDelete && (
              <IconButton 
                size="small" 
                onClick={() => onDelete(technology.id)}
                title="Удалить"
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            )}
          </Box>
        </CardActions>
      </Card>

      {/* Диалог заметок */}
      <Dialog 
        open={isNotesDialogOpen} 
        onClose={() => setIsNotesDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Заметки: {technology.title}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Заметки"
            multiline
            rows={6}
            fullWidth
            variant="outlined"
            value={localNotes}
            onChange={(e) => setLocalNotes(e.target.value)}
            placeholder="Записывайте сюда важные моменты, ссылки, примеры кода..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsNotesDialogOpen(false)}>
            Отмена
          </Button>
          <Button onClick={handleSaveNotes} variant="contained">
            Сохранить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default MuiTechnologyCard;