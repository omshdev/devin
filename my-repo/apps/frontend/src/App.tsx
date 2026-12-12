import { Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import AuthCallback from './pages/AuthCallback'
import DashboardPage from './pages/DashboardPage'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return <Routes>
    <Route path="/" element={<LandingPage/>}/>
    <Route path="/login" element={<AuthPage mode="login"/>}/>
    <Route path="/signup" element={<AuthPage mode="signup"/>}/>
    <Route path="/auth/callback" element={<AuthCallback/>}/>
    <Route element={<ProtectedRoute/>}><Route path="/dashboard" element={<DashboardPage/>}/></Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>
}
