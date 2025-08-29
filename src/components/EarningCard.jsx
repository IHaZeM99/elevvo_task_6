import { useState } from "react";
import { PieChart, Pie, Tooltip, Cell } from "recharts";
import { CircleDollarSign } from 'lucide-react';

export const EarningCard = ({ data,stats }) => {
  const [activeIndex, setActiveIndex] = useState(-1);

  const COLORS = [
    "#0088FE", 
    "#00C49F",
    "#FFBB28", 
    "#FF8042", 
    "#A28BFF", 
    "#FF5C8A",
  ];

   const onPieEnter = (_, index) => {
        setActiveIndex(index);
    };

  return (
    <div className="flex flex-col justify-between gap-4 bg-gradient-to-br from-white to-blue-50 rounded-xl border-none shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 py-10">
      <div className="flex justify-center items-center gap-4">
        {/* <CircleDollarSign size={40} className="bg-green-400 text-white rounded-full"/> */}
        <CircleDollarSign size={40}/>
        <h2 className="font-semibold text-xl text-center min-w-0 max-w-[200px] overflow-hidden whitespace-nowrap truncate">Total Earning </h2>
      </div>

      {/* pie chart */}
      <div className="flex-1 flex justify-center items-center ">
        <PieChart width={100} height={100}>
            <Pie
                activeIndex={activeIndex}
                data={data}
                dataKey="earnings"
                outerRadius={50}
                fill="green"
                onMouseEnter={onPieEnter}
                style={{ cursor: 'pointer', outline: 'none' }} // Ensure no outline on focus
            >
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover:scale-105 transform-all duration-300" />
                ))}
            </Pie>
            <Tooltip />
        </PieChart>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-center ">{stats.totalEarnings}$</h3>
      </div>
    </div>
  );
};
