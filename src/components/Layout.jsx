import { Sidebar } from "./Sidebar"

export const Layout = ({ children }) => {
    return(
        <div className="flex w-full">
            <Sidebar />
            <main className="flex-grow">{children}</main>
        </div>
    )
}