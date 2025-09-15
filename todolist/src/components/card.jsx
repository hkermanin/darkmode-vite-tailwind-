export default function Card({name}){
    return(
        <div className=" w-80 overflow-hidden border border-gray-200 dark:border-gray-600 rounded-lg">
            <img src="https://course.next1code.ir/tailwind/images/image1.jpg"/>
            <div className=" dark:bg-black p-5 space-y-4">
            <h2 className=" dark:text-white font-bold text-xl">{name}</h2>
            <p className="font-normal text-gray-600 dark:text-gray-300">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae pariatur repellendus</p>
            <a className="gap-2 text-white inline-flex items-center bg-blue-400 px-3 py-1 rounded-md" href="#">
                Read more
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>

            </a>
            </div>
        </div>
    )
}