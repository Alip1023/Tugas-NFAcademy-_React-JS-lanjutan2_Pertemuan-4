import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Team from './pages/Team.jsx'
import Contact from './pages/Contact.jsx'
import Register from './pages/Register.jsx'
import AdminLayout from './admin/AdminLayout.jsx'
import Dashboard from './admin/pages/Dashboard.jsx'
import Genres from './admin/pages/Genres.jsx'
import Authors from './admin/pages/Authors.jsx'
import { AdminDataProvider } from './admin/AdminDataContext.jsx'
import './index.css'
import { AuthProvider } from './auth/AuthContext.jsx'
import ProtectedRoute from './auth/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import Profile from './pages/Profile.jsx'
import Forbidden from './pages/Forbidden.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
      <Routes>
        <Route element={<App />}>
          <Route index element={<Home />} />
          <Route path="team" element={<Team />} />
          <Route path="contact" element={<Contact />} />
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
          <Route path="forbidden" element={<Forbidden />} />
          <Route element={<ProtectedRoute roles={["admin", "user"]} />}><Route path="profile" element={<Profile />} /></Route>
        </Route>
        <Route element={<ProtectedRoute roles={["admin"]} />}>
        <Route path="admin" element={<AdminDataProvider><AdminLayout /></AdminDataProvider>}>
          <Route index element={<Dashboard />} />
          <Route path="genres" element={<Genres />} />
          <Route path="authors" element={<Authors />} />
        </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
