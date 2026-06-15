import { useEffect, useState } from 'react';
import apiClient from '../apiClient';
import Sidebar from '../components/Sidebar';

const LogsPage = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await apiClient.get('/api/logs');
        setLogs(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />
      <main className="ml-72 p-8">
        <div className="rounded-3xl bg-white shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-slate-900">Activity Logs</h2>
          <p className="mt-2 text-slate-500">Track login, task, and user management activity.</p>
        </div>

        <div className="rounded-3xl bg-white shadow-lg p-6 overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="text-slate-500 text-sm uppercase tracking-[0.16em]">
                <th className="py-4">User</th>
                <th className="py-4">Action</th>
                <th className="py-4">Entity</th>
                <th className="py-4">Details</th>
                <th className="py-4">Time</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log._id} className="border-t border-slate-200">
                  <td className="py-4">{log.user?.name || 'System'}</td>
                  <td className="py-4">{log.action}</td>
                  <td className="py-4">{log.entity}</td>
                  <td className="py-4">{log.details}</td>
                  <td className="py-4">{new Date(log.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default LogsPage;
