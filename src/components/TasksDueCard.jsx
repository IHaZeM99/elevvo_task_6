import { Dot , BookCheck  } from "lucide-react";

export const TasksDueCard = ({ data }) => {
  const halfLength = Math.floor(data.length / 2);

  const firstHalf = data.slice(0, halfLength);
  const secondHalf = data.slice(halfLength, data.length);

  // Function to get first two words of project name
  const getShortName = (name) => {
    return name.split(' ').slice(0, 2).join(' ');
  };

  return (
    <div className="flex flex-col justify-between gap-4 bg-gradient-to-br from-white to-blue-50 rounded-2xl border border-blue-100 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 p-6">
      <div className="flex items-center justify-center gap-4">
        {/* <BookCheck size={40} className="bg-blue-400 text-white rounded-full"/> */}
        <BookCheck size={40} />
        <h2 className="font-semibold text-xl text-center min-w-0 max-w-[200px] overflow-hidden whitespace-nowrap truncate">Tasks Due</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1">
          {firstHalf.map((project, index) => (
            <div key={index} className="bg-white rounded-lg px-4 shadow-sm hover:shadow-md transition-shadow duration-200 border-l-4 border-blue-400">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 max-w-[200px]">
                  <p className="font-semibold text-gray-800 text-sm mb-1 truncate overflow-hidden whitespace-nowrap">{getShortName(project.name)}</p>
                  <p className="text-xs text-gray-500 font-medium truncate overflow-hidden whitespace-nowrap">{project.deadline}</p>
                  {project.status === "Completed" && (
                    <div className="flex items-center">
                      <Dot className="text-green-500" size={20} />
                      <span className="text-xs text-green-600 font-medium">Done</span>
                    </div>
                  )}
                  {project.status === "In Progress" && (
                    <div className="flex items-center">
                      <Dot className="text-blue-500" size={20} />
                      <span className="text-xs text-blue-600 font-medium">Active</span>
                    </div>
                  )}
                  {project.status === "Pending Review" && (
                    <div className="flex items-center">
                      <Dot className="text-yellow-500" size={20} />
                      <span className="text-xs text-yellow-600 font-medium">Review</span>
                    </div>
                  )}
                  {project.status === "On Hold" && (
                    <div className="flex items-center">
                      <Dot className="text-orange-500" size={20} />
                      <span className="text-xs text-orange-600 font-medium">Hold</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-1">
          {secondHalf.map((project, index) => (
            <div key={index} className="bg-white rounded-lg px-4 shadow-sm hover:shadow-md transition-shadow duration-200 border-l-4 border-blue-400">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 max-w-[200px]">
                  <p className="font-semibold text-gray-800 text-sm mb-1 truncate overflow-hidden whitespace-nowrap">{getShortName(project.name)}</p>
                  <p className="text-xs text-gray-500 font-medium truncate overflow-hidden whitespace-nowrap">{project.deadline}</p>
                  {project.status === "Completed" && (
                    <div className="flex items-center">
                      <Dot className="text-green-500" size={20} />
                      <span className="text-xs text-green-600 font-medium">Done</span>
                    </div>
                  )}
                  {project.status === "In Progress" && (
                    <div className="flex items-center">
                      <Dot className="text-blue-500" size={20} />
                      <span className="text-xs text-blue-600 font-medium">Active</span>
                    </div>
                  )}
                  {project.status === "Pending Review" && (
                    <div className="flex items-center">
                      <Dot className="text-yellow-500" size={20} />
                      <span className="text-xs text-yellow-600 font-medium">Review</span>
                    </div>
                  )}
                  {project.status === "On Hold" && (
                    <div className="flex items-center">
                      <Dot className="text-orange-500" size={20} />
                      <span className="text-xs text-orange-600 font-medium">Hold</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
