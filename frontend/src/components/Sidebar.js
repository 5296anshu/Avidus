import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const Sidebar = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('avidusToken');
    localStorage.removeItem('avidusUser');
    setUser(null);
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-72 bg-slate-950 text-white px-6 py-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Avidus</p>
        <h2 className="mt-4 text-2xl font-semibold">{user?.role} Panel</h2>
        <p className="mt-2 text-sm text-slate-400">{user?.role}</p>
      </div>
      <nav className="space-y-3">
        <NavLink className={({ isActive }) => `block rounded-3xl px-5 py-4 text-sm ${isActive ? 'bg-slate-800' : 'hover:bg-slate-800'}`} to="/">
          Dashboard
        </NavLink>
        <NavLink className={({ isActive }) => `block rounded-3xl px-5 py-4 text-sm ${isActive ? 'bg-slate-800' : 'hover:bg-slate-800'}`} to="/tasks">
          Tasks
        </NavLink>
        {user?.role === 'Admin' && (
          <>
            <NavLink className={({ isActive }) => `block rounded-3xl px-5 py-4 text-sm ${isActive ? 'bg-slate-800' : 'hover:bg-slate-800'}`} to="/users">
              Users
            </NavLink>
            <NavLink className={({ isActive }) => `block rounded-3xl px-5 py-4 text-sm ${isActive ? 'bg-slate-800' : 'hover:bg-slate-800'}`} to="/logs">
              Activity Logs
            </NavLink>
          </>
        )}
        <button onClick={handleLogout} className="w-full rounded-3xl bg-rose-500 px-5 py-4 text-sm font-semibold text-white mt-8">
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
