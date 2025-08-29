import { ProjectCard } from '../components/ProjectCard'


export const ProjectPage = ({projects}) => {
    return(
        <div className="flex flex-col gap-4 px-6 py-10 bg-gray-100 min-h-screen">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-4">
                {projects.map((project,index) => (
                    <ProjectCard key={index} project={project}/>
                ))}
            </div>
        </div>
    )
}