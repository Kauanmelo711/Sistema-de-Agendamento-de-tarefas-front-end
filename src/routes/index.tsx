import { Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Home from '../pages/home';
import RegisterPage from '../pages/Register';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}