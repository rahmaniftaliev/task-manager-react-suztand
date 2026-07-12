import { useThemeStore } from "../store/useThemeStore";
import { useUserStore } from "../store/useUserStore";
import Button from "./Button";

const NavBar = () => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const users = useUserStore((state) => state.users);
  const currentUser = users[0];

  return (
    <header className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
      <div className="flex items-center gap-2">
        <span className="text-xl">✅</span>
        <span className="text-base font-semibold text-[var(--text-h)]">
          Task Manager
        </span>
      </div>
      <div className="flex items-center gap-3">
        {currentUser && (
          <span className="hidden text-sm text-[var(--text)] sm:inline">
            {currentUser.name}
          </span>
        )}
        <Button
          variant="secondary"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? "☀️ Light" : "🌙 Dark"}
        </Button>
      </div>
    </header>
  );
};

export default NavBar;
