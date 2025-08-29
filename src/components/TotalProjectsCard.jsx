import { CircleFadingArrowUp ,FolderOpenDot } from 'lucide-react';


export const TotalProjectsCard = ({totalNum}) => {

    return(
        <div className="flex flex-col justify-between gap-4 bg-gradient-to-br from-white to-blue-50 rounded-xl border-none shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 py-10">
            <div className='flex justify-center items-center gap-4'>
                {/* <FolderOpenDot size={40} className='rounded-full text-white bg-yellow-400'/> */}
                <FolderOpenDot size={40} />
                <h2 className="font-semibold text-xl text-center min-w-0 max-w-[200px] overflow-hidden whitespace-nowrap truncate">Total Projects</h2>
            </div>
            

            <div className='flex justify-center items-center '>
                <CircleFadingArrowUp size={40} className='text-green-600'/>
            </div>

            <div>
                {totalNum > 1 && (
                <h3 className='text-xl font-semibold text-center '>{totalNum} Projects</h3>
            )}
            {totalNum === 1 && (
                <h3 className='text-xl font-semibold text-center'>One project</h3>
            )}
            </div>
        </div>
    )
}