import { logs } from "../data/logs";

function getBadge(level) {
  switch (level) {
    case "ERROR":
      return "bg-red-500/20 text-red-400";
    case "WARNING":
      return "bg-yellow-500/20 text-yellow-400";
    default:
      return "bg-green-500/20 text-green-400";
  }
}

function LogsTable() {
  return (
    <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Recent Log Entries
          </h2>

          <p className="mt-1 text-slate-400">
            Latest Linux system logs
          </p>
        </div>

        <input
          type="text"
          placeholder="Search logs..."
          className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-white outline-none focus:border-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-slate-800 text-left text-slate-400">
              <th className="pb-4">Time</th>
              <th className="pb-4">Level</th>
              <th className="pb-4">Service</th>
              <th className="pb-4">Message</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log, index) => (
              <tr
                key={index}
                className="border-b border-slate-800 hover:bg-slate-800/40"
              >
                <td className="py-4 text-slate-300">
                  {log.time}
                </td>

                <td className="py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${getBadge(
                      log.level
                    )}`}
                  >
                    {log.level}
                  </span>
                </td>

                <td className="py-4 text-blue-400">
                  {log.service}
                </td>

                <td className="py-4 text-slate-300">
                  {log.message}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default LogsTable;