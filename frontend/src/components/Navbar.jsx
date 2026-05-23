import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 px-4 sm:px-6 lg:px-8 py-4 shadow-lg border-b border-blue-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white rounded-lg flex items-center justify-center font-bold text-blue-600 text-lg shadow-lg">
            ✓
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold text-white block">TaskFlow</span>
            <span className="text-xs text-blue-100">Task Management Dashboard</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold shadow-lg ring-2 ring-blue-400">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col hidden sm:flex">
              <span className="text-white font-semibold text-sm">{user?.name}</span>
              <span className="text-blue-100 text-xs">{user?.email}</span>
            </div>
          </div>
          <div className="w-px h-6 bg-blue-400 hidden sm:block"></div>
          <button
            onClick={handleLogout}
            className="text-blue-100 hover:text-white hover:bg-blue-600 px-4 py-2 rounded-lg transition font-semibold text-sm border border-blue-400 hover:border-white"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
}
