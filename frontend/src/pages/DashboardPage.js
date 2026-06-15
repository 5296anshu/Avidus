import { useContext, useEffect, useState } from 'react';
import apiClient from '../apiClient';
import { AuthContext } from '../contexts/AuthContext';
import Sidebar from '../components/Sidebar';

const DashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState({ users: 0, tasks: 0, completed: 0, pending: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const tasksRes = await apiClient.get('/api/tasks');
        const usersRes = user.role === 'Admin' ? await apiClient.get('/api/users') : null;
        const tasks = tasksRes.data;
        setSummary({
          users: usersRes?.data.length || 0,
          tasks: tasks.length,
          completed: tasks.filter((task) => task.status === 'Completed').length,
          pending: tasks.filter((task) => task.status === 'Pending').length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />
      <main className="ml-72 p-8">
        <div className="rounded-3xl bg-white shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">Welcome back, {user?.name}</h1>
              <p className="text-slate-500 mt-2">A modern admin dashboard for role-based task management.</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          <div className="rounded-3xl bg-slate-900 text-white p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Total users</p>
            <p className="mt-4 text-4xl font-semibold">{summary.users}</p>
          </div>
          <div className="rounded-3xl bg-slate-900 text-white p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Total tasks</p>
            <p className="mt-4 text-4xl font-semibold">{summary.tasks}</p>
          </div>
          <div className="rounded-3xl bg-slate-900 text-white p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Completed</p>
            <p className="mt-4 text-4xl font-semibold">{summary.completed}</p>
          </div>
          <div className="rounded-3xl bg-slate-900 text-white p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Pending</p>
            <p className="mt-4 text-4xl font-semibold">{summary.pending}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
