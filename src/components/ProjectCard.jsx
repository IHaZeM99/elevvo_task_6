import { FolderOpenDot, Dot } from "lucide-react";

export const ProjectCard = ({ project }) => {
  return (
    <div className="flex flex-col justify-between gap-4 bg-gradient-to-br from-white to-blue-50 rounded-xl border-none shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 py-10">
      <div className="flex items-center gap-4 ml-3">
        {/* <FolderOpenDot size={40} className='rounded-full text-white bg-yellow-400'/> */}
        <FolderOpenDot size={40} />
        <h2 className="font-semibold text-xl text-center min-w-0 max-w-[600px] overflow-hidden whitespace-nowrap truncate">
          {project.name}
        </h2>
      </div>

      <div className="flex justify-start items-center gap-4 ml-3">
        <h4 className="text-gray-600">Status</h4>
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

      <div>
        <p className="text-xs text-gray-500 font-medium truncate overflow-hidden whitespace-nowrap ml-3">DeadLine: {project.deadline}</p>
      </div>
    </div>
  );
};
