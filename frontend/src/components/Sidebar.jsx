export function Sidebar({ filters, setFilters }) {
  return (
    <aside className="w-full md:w-72 bg-white border-b md:border-b-0 md:border-r border-gray-200 p-6 md:p-8 shadow-lg md:shadow-none">
      <div className="mb-8 pb-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
          <span>🎯</span>
          Filters & Search
        </h2>
        <p className="text-gray-500 text-sm">Organize your tasks</p>
      </div>

      <div className="space-y-8">
        {/* Search */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <span className="text-lg">🔍</span>
            Quick Search
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) =>
              setFilters({ ...filters, search: e.target.value })
            }
            placeholder="Search by title or description..."
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none text-sm font-medium transition"
          />
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <span className="text-lg">📊</span>
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) =>
              setFilters({ ...filters, status: e.target.value })
            }
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none text-sm font-medium transition"
          >
            <option value="">All Status</option>
            <option value="Pending">⏳ Pending</option>
            <option value="In Progress">🔄 In Progress</option>
            <option value="Completed">✅ Completed</option>
          </select>
        </div>

        {/* Priority Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <span className="text-lg">⚡</span>
            Priority
          </label>
          <select
            value={filters.priority}
            onChange={(e) =>
              setFilters({ ...filters, priority: e.target.value })
            }
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none text-sm font-medium transition"
          >
            <option value="">All Priority</option>
            <option value="Low">🟢 Low</option>
            <option value="Medium">🟡 Medium</option>
            <option value="High">🔴 High</option>
          </select>
        </div>

        {/* Clear Filters Button */}
        <button
          onClick={() =>
            setFilters({ status: '', priority: '', search: '' })
          }
          className="w-full py-3 px-4 bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 text-red-700 font-bold rounded-lg transition text-sm border border-red-200 transform hover:scale-105"
        >
          🔄 Clear All Filters
        </button>
      </div>

      {/* Filter Info */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200 text-xs text-blue-700">
        <p className="font-semibold mb-1">💡 Pro Tip</p>
        <p>Use filters and search to quickly find your tasks. Combine multiple filters for more specific results.</p>
      </div>
    </aside>
  );
}
