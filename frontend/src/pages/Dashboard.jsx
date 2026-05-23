import { useContext, useEffect, useState } from 'react';
import { TaskContext } from '../context/TaskContext';
import { AuthContext } from '../context/AuthContext';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { TaskCard } from '../components/TaskCard';
import { TaskForm } from '../components/TaskForm';
import { StatsCard } from '../components/StatsCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { EmptyState } from '../components/EmptyState';
import { Toast } from '../components/Toast';

export function Dashboard() {
  const { tasks, fetchTasks, loading } = useContext(TaskContext);
  const { user } = useContext(AuthContext);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: '',
  });

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = !filters.status || task.status === filters.status;
    const priorityMatch = !filters.priority || task.priority === filters.priority;
    const searchMatch =
      !filters.search ||
      task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(filters.search.toLowerCase()));
    return statusMatch && priorityMatch && searchMatch;
  });

  // Calculate stats
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    pending: tasks.filter(t => t.status === 'Pending').length,
  };

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar filters={filters} setFilters={setFilters} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 overflow-auto">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                    Welcome back, {user?.name}! 👋
                  </h1>
                  <p className="text-blue-100 text-lg">
                    You're {completionRate}% done with your tasks
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-blue-200 text-sm">Total Tasks</p>
                  <p className="text-4xl font-bold text-white">{tasks.length}</p>
                </div>
              </div>

              {/* Completion Bar */}
              <div className="mt-6 bg-blue-500 bg-opacity-30 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-white h-full transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <StatsCard
                  title="Total Tasks"
                  value={stats.total}
                  icon="📋"
                  color="blue"
                  total={stats.total}
                />
                <StatsCard
                  title="In Progress"
                  value={stats.inProgress}
                  icon="🔄"
                  color="amber"
                  total={stats.total}
                />
                <StatsCard
                  title="Pending"
                  value={stats.pending}
                  icon="⏳"
                  color="red"
                  total={stats.total}
                />
                <StatsCard
                  title="Completed"
                  value={stats.completed}
                  icon="✅"
                  color="green"
                  total={stats.total}
                  subtitle={`${completionRate}% complete`}
                />
              </div>

              {/* Analytics Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
                {/* Priority Breakdown */}
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>⚡</span> Priority Breakdown
                  </h3>
                  <div className="space-y-3">
                    {[
                      { label: 'High', emoji: '🔴', color: 'bg-red-100', textColor: 'text-red-700', count: tasks.filter(t => t.priority === 'High').length },
                      { label: 'Medium', emoji: '🟡', color: 'bg-amber-100', textColor: 'text-amber-700', count: tasks.filter(t => t.priority === 'Medium').length },
                      { label: 'Low', emoji: '🟢', color: 'bg-green-100', textColor: 'text-green-700', count: tasks.filter(t => t.priority === 'Low').length },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <span className={`font-medium text-sm ${item.textColor}`}>
                          {item.emoji} {item.label}
                        </span>
                        <div className="flex items-center gap-2">
                          <div className={`${item.color} rounded-full px-3 py-1`}>
                            <span className={`font-bold text-sm ${item.textColor}`}>{item.count}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status Distribution */}
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>📊</span> Status Distribution
                  </h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Completed', emoji: '✅', color: 'bg-green-100', textColor: 'text-green-700', percent: stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0 },
                      { label: 'In Progress', emoji: '🔄', color: 'bg-blue-100', textColor: 'text-blue-700', percent: stats.total > 0 ? Math.round((stats.inProgress / stats.total) * 100) : 0 },
                      { label: 'Pending', emoji: '⏳', color: 'bg-red-100', textColor: 'text-red-700', percent: stats.total > 0 ? Math.round((stats.pending / stats.total) * 100) : 0 },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center justify-between mb-1">
                          <span className={`font-medium text-sm ${item.textColor}`}>
                            {item.emoji} {item.label}
                          </span>
                          <span className={`font-bold text-sm ${item.textColor}`}>{item.percent}%</span>
                        </div>
                        <div className={`${item.color} h-2 rounded-full overflow-hidden`}>
                          <div
                            className={`h-full transition-all duration-500`}
                            style={{
                              width: `${item.percent}%`,
                              backgroundColor: item.label === 'Completed' ? '#10b981' : item.label === 'In Progress' ? '#3b82f6' : '#ef4444',
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6 shadow-sm hover:shadow-lg transition">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>💡</span> Insights
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-lg">⚙️</span>
                      <div>
                        <p className="font-semibold text-gray-900">Productivity Level</p>
                        <p className="text-gray-600">{completionRate >= 80 ? '🚀 Excellent' : completionRate >= 50 ? '👍 Good' : completionRate > 0 ? '💪 Keep Going' : '📌 Get Started'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-lg">🎯</span>
                      <div>
                        <p className="font-semibold text-gray-900">Focus Area</p>
                        <p className="text-gray-600">
                          {stats.pending > stats.inProgress ? 'Complete pending tasks' : stats.inProgress > 0 ? 'Finish in-progress tasks' : 'All caught up! 🎉'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-lg">📈</span>
                      <div>
                        <p className="font-semibold text-gray-900">Next Goal</p>
                        <p className="text-gray-600">
                          {stats.total === 0 ? 'Create your first task' : `Reach ${completionRate >= 80 ? 100 : completionRate + 20}% completion`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tasks Section Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Your Tasks</h2>
                  <p className="text-gray-600 mt-1">
                    {filteredTasks.length} of {tasks.length} tasks
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <div className="flex gap-2 bg-white rounded-lg p-1 shadow-sm border border-gray-200">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`px-4 py-2 rounded-md transition font-medium text-sm ${
                        viewMode === 'grid'
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      ⊞ Grid
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`px-4 py-2 rounded-md transition font-medium text-sm ${
                        viewMode === 'list'
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      ≡ List
                    </button>
                  </div>
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2.5 px-6 rounded-xl transition shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 text-sm"
                  >
                    <span>➕</span>
                    Add Task
                  </button>
                </div>
              </div>

              {showForm && (
                <TaskForm
                  task={editingTask}
                  onClose={handleCloseForm}
                  onSuccess={(msg) => {
                    showToast(msg);
                    handleCloseForm();
                  }}
                />
              )}

              {loading ? (
                <LoadingSkeleton />
              ) : filteredTasks.length === 0 ? (
                <EmptyState
                  onCreateTask={() => setShowForm(true)}
                  hasAnyTasks={tasks.length > 0}
                />
              ) : (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                      : 'space-y-4'
                  }
                >
                  {filteredTasks.map((task) => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onEdit={handleEditTask}
                      layout={viewMode}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        </div>
      )}
    </div>
  );
}
