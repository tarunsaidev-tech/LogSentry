import { Bell, Shield, UserCircle } from "lucide-react";

function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">

        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-blue-600 p-3">
            <Shield className="h-7 w-7 text-white" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white">
              LogSentry
            </h1>

            <p className="text-sm text-slate-400">
              Enterprise Linux Log Monitoring & Analytics Platform
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Bell className="h-6 w-6 cursor-pointer text-slate-400 transition hover:text-blue-400" />

          <UserCircle className="h-9 w-9 cursor-pointer text-slate-300 transition hover:text-white" />
        </div>

      </div>
    </header>
  );
}

export default Header;