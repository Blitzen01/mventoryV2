import { Route, Routes } from 'react-router-dom'

import Login from './components/Login.jsx'
import SystemSettings from './pages/Settings.jsx'
import Profile from './pages/Profile.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Inventory from './pages/Inventory.jsx'
import AllocationLog from './pages/Allocation.jsx'
import DamageLog from './pages/Damage.jsx'
import Accounts from './pages/Accounts.jsx'
import UpdateLogs from './pages/UpdateLogs.jsx'
import SecurityLogs from './pages/SecurityLogs.jsx'
import SystemLogs from './pages/SystemLogs.jsx'
import FullSystemLogs from './pages/FullSystemLogs.jsx'

function App() {

  return (
    <Routes>
      <Route path="/Update_logs" element={<UpdateLogs />} />
      <Route path="/Security_logs" element={<SecurityLogs />} />
      <Route path="/System_logs" element={<SystemLogs />} />
      <Route path="/Full_system_logs" element={<FullSystemLogs />} />
      <Route path="/Damage" element={<DamageLog />} />
      <Route path="/Allocation" element={<AllocationLog />} />
      <Route path="/Settings" element={<SystemSettings />} />
      <Route path="/Profile" element={<Profile />} />
      <Route path="/Inventory" element={<Inventory />} />
      <Route path="/Dashboard" element={<Dashboard />} />
      <Route path="/Accounts" element={<Accounts />} />
      <Route path="/" element={<Login />} />
    </Routes>
  )
}

export default App
