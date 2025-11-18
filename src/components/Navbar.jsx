export default function Navbar({ toggleSidebar, children }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-800 shadow flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar} className="text-2xl dark:text-white">☰</button>
        <h1 className="text-xl font-bold dark:text-white">Mon Catalogue</h1>
      </div>

      <div className="flex items-center gap-3">
        {children}
      </div>
    </div>
  );
}
