import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Paper
} from '@mui/material'; // Исправлено: было @hui/material

function MuiDashboard({ technologies }) {
  const total = technologies.length;
  const completed = technologies.filter(t => t.status === 'completed').length;
  const inProgress = technologies.filter(t => t.status === 'in-progress').length;
  const notStarted = technologies.filter(t => t.status === 'not-started').length;
  
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    { label: 'Всего', value: total, color: 'primary' },
    { label: 'Завершено', value: completed, color: 'success' },
    { label: 'В процессе', value: inProgress, color: 'warning' },
    { label: 'Не начато', value: notStarted, color: 'text.secondary' }
  ];

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        📊 Обзор прогресса
      </Typography>

      {/* Статистические карточки */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography 
                  variant="h3" 
                  component="div" 
                  color={`${stat.color}.main`}
                  sx={{ fontWeight: 700, mb: 1 }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Прогресс бар */}
      <Paper sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Общий прогресс изучения
          </Typography>
          <Typography variant="h6" color="primary" sx={{ fontWeight: 600 }}>
            {progressPercent}%
          </Typography>
        </Box>
        
        <LinearProgress 
          variant="determinate" 
          value={progressPercent}
          sx={{ 
            height: 12, 
            borderRadius: 6,
            backgroundColor: 'grey.200',
            '& .MuiLinearProgress-bar': {
              borderRadius: 6,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            }
          }}
        />
        
        <Box display="flex" justifyContent="space-between" mt={1}>
          <Typography variant="body2" color="text.secondary">
            Изучено {completed} из {total} технологий
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {completed}/{total}
          </Typography>
        </Box>
      </Paper>

      {/* Дополнительная статистика */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Распределение по статусам
            </Typography>
            
            <Box sx={{ mt: 2 }}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2">Завершено</Typography>
                <Typography variant="body2" fontWeight="600">
                  {completed} ({progressPercent}%)
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={(completed / total) * 100} 
                color="success"
                sx={{ mb: 2, height: 8, borderRadius: 4 }}
              />
              
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2">В процессе</Typography>
                <Typography variant="body2" fontWeight="600">
                  {inProgress}
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={(inProgress / total) * 100} 
                color="warning"
                sx={{ mb: 2, height: 8, borderRadius: 4 }}
              />
              
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2">Не начато</Typography>
                <Typography variant="body2" fontWeight="600">
                  {notStarted}
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={(notStarted / total) * 100} 
                sx={{ 
                  mb: 2, 
                  height: 8, 
                  borderRadius: 4,
                  backgroundColor: 'grey.300',
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: 'grey.500'
                  }
                }}
              />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Категории технологий
            </Typography>
            
            <Box sx={{ mt: 2 }}>
              {Array.from(new Set(technologies.map(t => t.category))).map(category => {
                const count = technologies.filter(t => t.category === category).length;
                const percent = (count / total) * 100;
                
                return (
                  <Box key={category} sx={{ mb: 2 }}>
                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <Typography variant="body2" textTransform="capitalize">
                        {category}
                      </Typography>
                      <Typography variant="body2" fontWeight="600">
                        {count} ({Math.round(percent)}%)
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={percent}
                      sx={{ height: 6, borderRadius: 3 }}
                    />
                  </Box>
                );
              })}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default MuiDashboard;