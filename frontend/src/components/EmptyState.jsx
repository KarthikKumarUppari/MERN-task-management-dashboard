export function EmptyState({ onCreateTask, hasAnyTasks = false }) {
  return (
    <div className="flex flex-col items-center justify-center h-96 text-gray-500 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border-2 border-dashed border-blue-300 p-8 text-center">
      <svg className="w-32 h-32 mb-6 text-blue-200 animate-bounce" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 2C7.89543 2 7 2.89543 7 4V20C7 21.1046 7.89543 22 9 22H15C16.1046 22 17 21.1046 17 20V4C17 2.89543 16.1046 2 15 2H9ZM9 4H15V20H9V4Z" />
      </svg>
      
      <h3 className="text-2xl font-bold text-gray-800 mb-2">
        {hasAnyTasks ? 'No tasks match your filters' : 'No tasks yet'}
      </h3>
      
      <p className="text-gray-600 mb-8 max-w-sm">
        {hasAnyTasks
          ? 'Try adjusting your filters or search terms to find what you\'re looking for.'
          : 'Create your first task to get started on your journey to productivity!'}
      </p>
      
      {!hasAnyTasks && (
        <button
          onClick={onCreateTask}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-xl transition shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
        >
          <span>✨</span>
          Create Your First Task
        </button>
      )}
    </div>
  );
}
