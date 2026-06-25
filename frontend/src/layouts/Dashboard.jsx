import StatsCards from "../components/StatsCards";
import UploadCard from "../components/UploadCard";
import LogsTable from "../components/LogsTable";
import { user } from "../data/user";

function Dashboard() {
  return (
    <main className="mx-auto max-w-7xl px-8 py-10">

      {/* Welcome Section */}
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h2 className="text-4xl font-bold text-white">
            👋 Welcome back, {user.name}
          </h2>

          <p className="mt-3 max-w-2xl text-slate-400">
            Monitor your Linux infrastructure, analyze system logs,
            and detect issues in real time.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-5">
          <p className="text-sm text-slate-500">
            System Status
          </p>

          <p className="mt-2 text-lg font-semibold text-green-400">
            🟢 Healthy
          </p>

          <p className="mt-1 text-xs text-slate-500">
            No critical alerts detected
          </p>
        </div>

      </div>

      {/* Statistics */}
      <StatsCards />

      {/* Upload */}
      <UploadCard />

      {/* Logs Table */}
      <LogsTable />

    </main>
  );
}

export default Dashboard;