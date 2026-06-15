import { useEffect, useState } from 'react';
import apiClient from '../apiClient';
import Sidebar from '../components/Sidebar';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await apiClient.get('/api/tasks');
      setTasks(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();
    try {
      const response = await apiClient.post('/api/tasks', { title, description });
      setTasks([response.data, ...tasks]);
      setTitle('');
      setDescription('');
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await apiClient.delete(`/api/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const updateTask = async (id, values) => {
    try {
      const response = await apiClient.patch(`/api/tasks/${id}`, values);
      setTasks(tasks.map((task) => (task._id === id ? response.data : task)));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />
      <main className="ml-72 p-8">
        <div className="rounded-3xl bg-white shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-slate-900">Task Monitoring</h2>
          <p className="mt-2 text-slate-500">Create and manage tasks with role-based permissions.</p>
        </div>

        <div className="rounded-3xl bg-white shadow-lg p-6 mb-8">
          <form className="space-y-4" onSubmit={createTask}>
            <div className="grid gap-4 lg:grid-cols-2">
              <input
                type="text"
                value={title}
                placeholder="Task title"
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-2xl border border-slate-200 px-4 py-3 w-full"
                required
              />
              <input
                type="text"
                value={description}
                placeholder="Task description"
                onChange={(e) => setDescription(e.target.value)}
                className="rounded-2xl border border-slate-200 px-4 py-3 w-full"
              />
            </div>
            <button className="rounded-2xl bg-slate-900 text-white px-6 py-3 text-base font-semibold hover:bg-slate-700 transition">
              Create task
            </button>
          </form>
        </div>

        <div className="rounded-3xl bg-white shadow-lg p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-4">Tasks</h3>
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task._id} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">{task.title}</h4>
                    <p className="text-slate-500">{task.description}</p>
                    <p className="mt-2 text-sm text-slate-500">Status: {task.status}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      className="rounded-full bg-emerald-500 text-white px-4 py-2 text-sm"
                      onClick={() => updateTask(task._id, { status: task.status === 'Pending' ? 'Completed' : 'Pending' })}
                    >
                      {task.status === 'Pending' ? 'Mark Completed' : 'Mark Pending'}
                    </button>
                    <button
                      className="rounded-full bg-rose-500 text-white px-4 py-2 text-sm"
                      onClick={() => deleteTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TasksPage;
