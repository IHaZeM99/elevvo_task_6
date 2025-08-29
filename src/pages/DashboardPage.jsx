import { TotalProjectsCard } from '../components/TotalProjectsCard'
import { EarningCard } from '../components/EarningCard'
import { TasksDueCard } from '../components/TasksDueCard'
import { RecentActivityCard } from '../components/RecentActivityCard'
import { BasicStatsCard } from '../components/BasicStatsCard'

export const DashboardPage = ({stats , projects}) => {
    return(
        <div className="flex flex-col gap-4 px-6 py-10 bg-gray-100 min-h-screen">
            {/*summary cards*/}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-4">
                <TotalProjectsCard totalNum={stats.totalProjects}/>
                <EarningCard data={projects} stats={stats}/>
                <TasksDueCard data={projects}/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                {/* recent activity Card*/}
                <RecentActivityCard data={projects} />
                <BasicStatsCard stats={stats} />
                {/* basic stats~ */}
            </div>
        </div>
    )
}