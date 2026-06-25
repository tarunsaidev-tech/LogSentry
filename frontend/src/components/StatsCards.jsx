import {
  AlertTriangle,
  FileText,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import { stats } from "../data/stats";

const icons = {
  blue: <FileText className="h-7 w-7 text-blue-400" />,
  red: <AlertTriangle className="h-7 w-7 text-red-400" />,
  yellow: <ShieldAlert className="h-7 w-7 text-yellow-400" />,
  green: <ShieldCheck className="h-7 w-7 text-green-400" />,
};

function StatsCards() {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((card) => (
        <div
          key={card.title}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10"
        >
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-800">
            {icons[card.color]}
          </div>

          <p className="text-sm text-slate-400">
            {card.title}
          </p>

          <h2 className="mt-2 text-4xl font-bold text-white">
            {card.value}
          </h2>
        </div>
      ))}
    </section>
  );
}

export default StatsCards;