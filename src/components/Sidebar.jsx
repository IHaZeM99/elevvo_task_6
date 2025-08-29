import {
  ChevronLeft,
  ChevronRight,
  User,
  EllipsisVertical,
  AppWindow,
  FolderDot,
} from "lucide-react";
import { SidebarItem } from "./SidebarItem.jsx";
import { useState} from "react";
import { useNavigate, useLocation } from "react-router-dom";


export const Sidebar = () => {
  const [expanded , setExpanded] = useState(true)
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="min-h-screen">
      <nav className="h-full flex flex-col bg-white gap-4 justify-center border-r-1 shadow-lg">
        {/* icon */}
        <div className="p-4 pb-2 flex justify-between items-center">
          <div className={`flex gap-4 items-center cursor-pointer overflow-hidden transition-all ${expanded ? "w-32" : "w-0"} `}>  {/*onclick navigate to home */}
            <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`lucide lucide-frame-icon lucide-frame text-indigo-600 `}
          >
            <line x1="22" x2="2" y1="6" y2="6" />
            <line x1="22" x2="2" y1="18" y2="18" />
            <line x1="6" x2="6" y1="2" y2="22" />
            <line x1="18" x2="18" y1="2" y2="22" />
          </svg>
          <h4 className="font-semibold text-indigo-600 text-lg">Freelancer</h4>
          </div>
          <button className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
          onClick={() => setExpanded(prev => !prev)}>
            {expanded? <ChevronLeft /> : <ChevronRight />}
          </button>
        </div>

        {/* links */}
        <ul className="flex-1 px-3 flex flex-col justify-start gap-4 mt-5">
          <SidebarItem 
            icon={<AppWindow size={20} />} 
            text={"Overview"} 
            expanded={expanded} 
            active={location.pathname === '/'} 
            onClick={() => navigate('/')}
          />
          <SidebarItem 
            icon={<FolderDot size={20} />} 
            text={"Projects"} 
            expanded={expanded} 
            active={location.pathname === '/projects'} 
            onClick={() => navigate('/projects')}
          />
        </ul>

        {/* profile */}

        <div className="flex p-3">
          <User className="w-10 h-10" />

          <div className={`flex justify-between items-center overflow-hidden transition-all ${expanded ? "w-40 md:w-45 lg:w-50 ml-3" : "w-0"}`}>
            <div className="leading-3">
              <h4 className="font-semibold">Hazem Ahmed</h4>
              <span className="text-gray-500 text-xs">hazem@gmail.com</span>  {/* need to be dynamic later*/}
            </div>
            <EllipsisVertical size={20} className="rounded-full hover:bg-indigo-200 transition-colors duration-300"/>
          </div>
        </div>
      </nav>
    </aside>
  );
};
