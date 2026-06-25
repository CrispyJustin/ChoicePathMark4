import { Link } from "@tanstack/react-router";

export function AppNav() {
  const linkCls = "px-4 py-2 rounded-md font-semibold text-sm sm:text-base transition-colors";
  return (
    <nav className="w-full border-b bg-card sticky top-0 z-10">
      <div className="max-w-screen-2xl mx-auto flex items-center gap-2 p-3 flex-wrap">
        <Link to="/" className="text-xl font-extrabold mr-auto">🎯 ChoicePath</Link>
        <Link
          to="/"
          className={linkCls}
          activeProps={{ className: `${linkCls} bg-primary text-primary-foreground` }}
          inactiveProps={{ className: `${linkCls} hover:bg-muted` }}
          activeOptions={{ exact: true }}
        >
          Class Board
        </Link>
        <Link
          to="/attendance"
          className={linkCls}
          activeProps={{ className: `${linkCls} bg-primary text-primary-foreground` }}
          inactiveProps={{ className: `${linkCls} hover:bg-muted` }}
        >
          Attendance
        </Link>
        <Link
          to="/settings"
          className={linkCls}
          activeProps={{ className: `${linkCls} bg-primary text-primary-foreground` }}
          inactiveProps={{ className: `${linkCls} hover:bg-muted` }}
        >
          Settings
        </Link>
      </div>
    </nav>
  );
}
