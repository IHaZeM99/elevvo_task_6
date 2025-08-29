

export const SidebarItem = ({icon,text,active , expanded, onClick}) => {
    return(
        <li className={`flex items-center justify-between py-2 px-3 font-medium rounded-md cursor-pointer ${active ? "bg-gradient-to-tr from-indigo-200 to-indigo-100 text-indigo-800" : "hover:bg-indigo-50 text-gray-600"}`} onClick={onClick}>
            {icon}
            <span className={`overflow-hidden transition-all ${expanded ? "w-40 md:w-45 lg:w-50 ml-3" : "w-0"}`}>{text}</span>
        </li>
    )
}