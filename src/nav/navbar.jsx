function Nav() {


    return (
        <>
            <div className="flex bg-[#001b23] items-center justify-between text-white h-[50px] font-[Quicksand] ">
                <ul className="flex ml-12 space-x-4  font-[600] ">
                    <li className="cursor-pointer"><a href="http://www.google.com">Home</a></li>
                    <li className="cursor-pointer">About</li>
                </ul>

                <div className="mr-12 font-[600] cursor-pointer">
                    Tick It
                </div>

            </div>
            <div className=" bg-black w-[100%] h-[5px]">
            </div>
        </>

    )
}

export default Nav