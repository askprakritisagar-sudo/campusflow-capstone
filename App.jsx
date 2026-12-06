import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import { Login, Register } from './pages/Auth';
import Dashboard from './pages/Dashboard';
import { Courses, Announcements, Attendance, People } from './pages/DataPages';
import './styles.css';
function AppRoutes(){const {user,loading}=useAuth();if(loading)return <div className="loading">Loading CampusFlow...</div>;return <Routes><Route path="/login" element={user?<Navigate to="/dashboard"/>:<Login/>}/><Route path="/register" element={user?<Navigate to="/dashboard"/>:<Register/>}/><Route element={<ProtectedRoute/>}><Route element={<Layout/>}><Route path="/dashboard" element={<Dashboard/>}/><Route path="/courses" element={<Courses/>}/><Route path="/attendance" element={<Attendance/>}/><Route path="/announcements" element={<Announcements/>}/><Route element={<ProtectedRoute roles={['admin']}/> }><Route path="/users" element={<People/>}/></Route></Route></Route><Route path="*" element={<Navigate to={user?'/dashboard':'/login'} replace/>}/></Routes>}
export default function App(){return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>}
