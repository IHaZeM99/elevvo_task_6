import { ChartBarDecreasing  } from "lucide-react";

export const BasicStatsCard = ({ stats }) => {
  return (
    <div className="flex flex-col justify-between gap-4 bg-gradient-to-br from-white to-blue-50 rounded-xl border-none shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 py-10 ">
      <div className="flex justify-center items-center gap-4">
        <ChartBarDecreasing  size={40} />
        <h2 className="font-semibold text-xl text-center min-w-0 max-w-[200px] overflow-hidden whitespace-nowrap truncate">
          Basic Stats{" "}
        </h2>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="text-lg text-start min-w-0 max-w-[600px] overflow-hidden whitespace-nowrap truncate pl-3">Total Projects: {stats.totalProjects} </h4>
        <h4 className="text-lg text-start min-w-0 max-w-[600px] overflow-hidden whitespace-nowrap truncate pl-3">Completed Projects: {stats.completed}</h4>
        <h4 className="text-lg text-start min-w-0 max-w-[600px] overflow-hidden whitespace-nowrap truncate pl-3">Ongoing Projects: {stats.inProgress}</h4>
        <h4 className="text-lg text-start min-w-0 max-w-[600px] overflow-hidden whitespace-nowrap truncate pl-3">Pending projects: {stats.pending}</h4>
      </div>
    </div>
  );
};
