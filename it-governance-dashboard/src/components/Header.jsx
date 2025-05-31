export default function Header({ user, onSidebarToggle }) {
  return (
    <header className="bg-white shadow-sm p-4 flex items-center justify-between">
      <div className="flex items-center">
        <button
          onClick={onSidebarToggle}
          className="mr-4 text-gray-500 hover:text-gray-700"
        >
          <i className="fas fa-bars"></i>
        </button>
        <h1 className="text-xl font-semibold text-gray-800">
          IT Governance Dashboard
        </h1>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full">
          <i className="fas fa-bell"></i>
        </button>
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full">
          <i className="fas fa-envelope"></i>
        </button>
        <div className="flex items-center">
          <img
            src={user?.avatar || "/avatar.png"}
            alt="User"
            className="w-8 h-8 rounded-full mr-2"
          />
          <span className="font-medium text-gray-700 hidden md:inline">
            {user?.name}
          </span>
        </div>
      </div>
    </header>
  );
}
