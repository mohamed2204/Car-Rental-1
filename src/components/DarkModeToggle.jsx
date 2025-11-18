import { useEffect, useState } from "react";

export default function DarkModeToggle() {
  const [dark, setDark] = useState(() => {
    try { return JSON.parse(localStorage.getItem("theme")) === "dark"; } catch { return false; }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark"); else root.classList.remove("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button onClick={() => setDark(d => !d)} className="px-3 py-1 rounded-md border hover:bg-gray-100 dark:hover:bg-gray-700 transition">
      {dark ? "☾ Dark" : "☼ Light"}
    </button>
  );
}
