import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Technologies from './pages/Technologies';
import TechnologyDetail from './pages/TechnologyDetail';
import AddTechnology from './pages/AddTechnology';
import Statistics from './pages/Statistics';
import UserProfile from './pages/UserProfile';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './hooks/useAuth';
import './App.css';

function AppContent() {
  const { isLoggedIn } = useAuth();

  return (
    <div className="App">
      <Navigation />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/technology/:id" element={<TechnologyDetail />} />
          <Route 
            path="/add-technology" 
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <AddTechnology />
              </ProtectedRoute>
            } 
          />
          <Route path="/statistics" element={<Statistics />} />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <UserProfile />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<div className="page-not-found"><h1>404 - Страница не найдена</h1></div>} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;