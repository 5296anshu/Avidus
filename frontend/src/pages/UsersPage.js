import { useEffect, useState } from 'react';
import apiClient from '../apiClient';
import Sidebar from '../components/Sidebar';

const UsersPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await apiClient.get('/api/users');
        setUsers(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await apiClient.patch(`/api/users/${id}/status`, { status });
      setUsers(users.map((user) => (user._id === id ? response.data : user)));
    } catch (err) {
      console.error(err);
    }
  };

  const deleteUser = async (id) => {
    try {
      await apiClient.delete(`/api/users/${id}`);
      setUsers(users.filter((user) => user._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />
      <main className="ml-72 p-8">
        <div className="rounded-3xl bg-white shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-slate-900">User Management</h2>
          <p className="mt-2 text-slate-500">Admins can view, deactivate, and remove users.</p>
        </div>

        <div className="rounded-3xl bg-white shadow-lg p-6 overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="text-slate-500 text-sm uppercase tracking-[0.16em]">
                <th className="py-4">Name</th>
                <th className="py-4">Email</th>
                <th className="py-4">Role</th>
                <th className="py-4">Status</th>
                <th className="py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((item) => (
                <tr key={item._id} className="border-t border-slate-200">
                  <td className="py-4">{item.name}</td>
                  <td className="py-4">{item.email}</td>
                  <td className="py-4">{item.role}</td>
                  <td className="py-4">{item.status}</td>
                  <td className="py-4 space-x-2">
                    <button
                      className="rounded-full bg-slate-900 text-white px-4 py-2 text-sm"
                      onClick={() => updateStatus(item._id, item.status === 'Active' ? 'Inactive' : 'Active')}
                    >
                      {item.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      className="rounded-full bg-rose-500 text-white px-4 py-2 text-sm"
                      onClick={() => deleteUser(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default UsersPage;
