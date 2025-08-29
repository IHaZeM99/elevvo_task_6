import { Activity } from "lucide-react";

export const RecentActivityCard = ({ data }) => {
  return (
    <div className="flex flex-col justify-between gap-4 bg-gradient-to-br from-white to-blue-50 rounded-xl border-none shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 py-10 ">
      <div className="flex justify-center items-center gap-4">
        <Activity size={40} />
        <h2 className="font-semibold text-xl text-center min-w-0 max-w-[200px] overflow-hidden whitespace-nowrap truncate">
          Recent Activity{" "}
        </h2>
      </div>
      <div className="flex flex-col gap-6">
        {/*first message*/}
        <h3 className="text-lg text-start min-w-0 max-w-[600px] overflow-hidden whitespace-nowrap truncate pl-3">
          To:<span className="text-blue-400">{data[0].client}</span>, It was a good oppertunity working on that project
        </h3>
        {/*second message* */}
        <h3 className="text-lg text-start min-w-0 max-w-[600px] overflow-hidden whitespace-nowrap truncate pl-3">
          You withdrew 200$ to your paypal account
        </h3>
      </div>
    </div>
  );
};
