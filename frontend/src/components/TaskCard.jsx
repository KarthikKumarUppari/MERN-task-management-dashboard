import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { formatDistanceToNow } from 'date-fns';

function getStatusColor(status) {
  switch (status) {
    case 'Completed':
      return 'bg-green-50 border-green-200 text-green-800';
    case 'In Progress':
      return 'bg-blue-50 border-blue-200 text-blue-800';
    default:
      return 'bg-amber-50 border-amber-200 text-amber-800';
  }
}

function getStatusIcon(status) {
  switch (status) {
    case 'Completed':
      return '✅';
    case 'In Progress':
      return '🔄';
    default:
      return '⏳';
  }
}

function getPriorityColor(priority) {
  switch (priority) {
    case 'High':
      return 'bg-red-50 border-red-200 text-red-800';
    case 'Medium':
      return 'bg-amber-50 border-amber-200 text-amber-800';
    default:
      return 'bg-gray-50 border-gray-200 text-gray-800';
  }
}

function getPriorityIcon(priority) {
  switch (priority) {
    case 'High':
      return '🔴';
    case 'Medium':
      return '🟡';
    default:
      return '🟢';
  }
}

export function TaskCard({ task, onEdit, layout = 'grid' }) {
  const { deleteTask } = useContext(TaskContext);

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      try {
        await deleteTask(task._id);
      } catch (error) {
        alert('Failed to delete task: ' + error.message);
      }
    }
  };

  if (layout === 'list') {
    return (
      <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">📌</span>
            <h3 className="text-lg font-bold text-gray-900 truncate">
              {task.title}
            </h3>
          </div>
          {task.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-1">
              {task.description}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <span
              className={`text-xs font-bold px-3 py-1.5 rounded-full border flex items-center gap-1.5 ${getStatusColor(
                task.status
              )}`}
            >
              <span>{getStatusIcon(task.status)}</span>
              {task.status}
            </span>
            <span
              className={`text-xs font-bold px-3 py-1.5 rounded-full border flex items-center gap-1.5 ${getPriorityColor(
                task.priority
              )}`}
            >
              <span>{getPriorityIcon(task.priority)}</span>
              {task.priority}
            </span>
            {task.dueDate && (
              <span className="text-xs text-gray-500 px-3 py-1.5 flex items-center gap-1.5">
                <span>📅</span>
                Due {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <button
            onClick={() => onEdit(task)}
            className="w-full sm:w-auto px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold rounded-lg transition text-sm border border-blue-200 flex items-center justify-center gap-2"
          >
            <span>✏️</span>
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="w-full sm:w-auto px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 font-bold rounded-lg transition text-sm border border-red-200 flex items-center justify-center gap-2"
          >
            <span>🗑️</span>
            Delete
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 p-6 border border-gray-100 hover:border-blue-200 group h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition flex-1">
          {task.title}
        </h3>
        <div className="text-2xl ml-2">📌</div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Status and Priority Badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span
          className={`text-xs font-bold px-3 py-1.5 rounded-full border flex items-center gap-1.5 ${getStatusColor(
            task.status
          )}`}
        >
          <span>{getStatusIcon(task.status)}</span>
          {task.status}
        </span>
        <span
          className={`text-xs font-bold px-3 py-1.5 rounded-full border flex items-center gap-1.5 ${getPriorityColor(
            task.priority
          )}`}
        >
          <span>{getPriorityIcon(task.priority)}</span>
          {task.priority}
        </span>
      </div>

      {/* Due Date */}
      {task.dueDate && (
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-auto pb-4 border-b border-gray-200">
          <span>📅</span>
          <p>
            Due{' '}
            {formatDistanceToNow(new Date(task.dueDate), {
              addSuffix: true,
            })}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button
          onClick={() => onEdit(task)}
          className="w-full sm:flex-1 py-2.5 px-3 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 text-blue-700 font-bold rounded-lg transition text-sm border border-blue-200 flex items-center justify-center gap-2"
        >
          <span>✏️</span>
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="w-full sm:flex-1 py-2.5 px-3 bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 text-red-700 font-bold rounded-lg transition text-sm border border-red-200 flex items-center justify-center gap-2"
        >
          <span>🗑️</span>
          Delete
        </button>
      </div>
    </div>
  );
}
