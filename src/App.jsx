import { useState, useCallback } from 'react'

import BootstrapLayout from "./components/layout/Bootstrap";
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import { isAuthenticated, clearAuth } from './utils/auth'

function App() {
  const [authed, setAuthed] = useState(() => isAuthenticated());

  const handleLoginSuccess = useCallback(() => setAuthed(true), []);

  const handleLogout = useCallback(() => {
    clearAuth();
    setAuthed(false);
  }, []);

  return (
    <BootstrapLayout>
      {authed
        ? <Dashboard onLogout={handleLogout} />
        : <LoginPage onSuccess={handleLoginSuccess} />}
    </BootstrapLayout>
  )
}

export default App
