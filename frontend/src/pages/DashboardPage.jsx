import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const initialTask = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
};

const DashboardPage = () => {
  const { user, setUser } = useAuth();
  const [profileName, setProfileName] = useState(user?.name || '');
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ q: '', status: '', priority: '' });
  const [taskForm, setTaskForm] = useState(initialTask);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [message, setMessage] = useState('');

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.q) params.set('q', filters.q);
    if (filters.status) params.set('status', filters.status);
    if (filters.priority) params.set('priority', filters.priority);
    return params.toString();
  }, [filters]);

  const loadTasks = async () => {
    const response = await api.get(`/tasks${queryString ? `?${queryString}` : ''}`);
    setTasks(response.data);
  };

  useEffect(() => {
    loadTasks();
  }, [queryString]);

  const saveProfile = async (event) => {
    event.preventDefault();
    const response = await api.put('/profile', { name: profileName });
    setUser(response.data);
    setMessage('Profile updated successfully.');
  };

  const saveTask = async (event) => {
    event.preventDefault();
    if (taskForm.title.trim().length < 3) {
      setMessage('Task title must be at least 3 characters.');
      return;
    }

    if (editingTaskId) {
      await api.put(`/tasks/${editingTaskId}`, taskForm);
      setMessage('Task updated.');
    } else {
      await api.post('/tasks', taskForm);
      setMessage('Task created.');
    }

    setEditingTaskId(null);
    setTaskForm(initialTask);
    await loadTasks();
  };

  const onEditTask = (task) => {
    setEditingTaskId(task.id);
    setTaskForm({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.due_date || '',
    });
  };

  const onDeleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    setMessage('Task deleted.');
    await loadTasks();
  };

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h2 className="h5">Profile</h2>
            <form className="d-grid gap-2" onSubmit={saveProfile}>
              <input
                className="form-control"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
              />
              <button className="btn btn-outline-primary btn-sm">Update Name</button>
            </form>
          </div>
        </div>

        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5">{editingTaskId ? 'Edit Task' : 'Create Task'}</h2>
            <form className="d-grid gap-2" onSubmit={saveTask}>
              <input
                className="form-control"
                placeholder="Task title"
                value={taskForm.title}
                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              />
              <textarea
                className="form-control"
                rows="3"
                placeholder="Description"
                value={taskForm.description}
                onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
              />
              <div className="row g-2">
                <div className="col-6">
                  <select
                    className="form-select"
                    value={taskForm.status}
                    onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value })}
                  >
                    <option value="todo">Todo</option>
                    <option value="in_progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
                <div className="col-6">
                  <select
                    className="form-select"
                    value={taskForm.priority}
                    onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <input
                className="form-control"
                type="date"
                value={taskForm.dueDate}
                onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
              />
              <button className="btn btn-primary btn-sm">{editingTaskId ? 'Update Task' : 'Add Task'}</button>
            </form>
          </div>
        </div>
      </div>

      <div className="col-lg-8">
        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5 mb-3">Task Dashboard</h2>
            {message && <div className="alert alert-info py-2">{message}</div>}

            <div className="row g-2 mb-3">
              <div className="col-md-5">
                <input
                  className="form-control"
                  placeholder="Search tasks"
                  value={filters.q}
                  onChange={(e) => setFilters({ ...filters, q: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                >
                  <option value="">All status</option>
                  <option value="todo">Todo</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={filters.priority}
                  onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                >
                  <option value="">All priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id}>
                      <td>
                        <div className="fw-medium">{task.title}</div>
                        <div className="small text-muted">{task.description}</div>
                      </td>
                      <td>
                        <span className="badge text-bg-secondary">{task.status}</span>
                      </td>
                      <td>{task.priority}</td>
                      <td>{task.due_date || '—'}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button className="btn btn-sm btn-outline-primary" onClick={() => onEditTask(task)}>
                            Edit
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => onDeleteTask(task.id)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
