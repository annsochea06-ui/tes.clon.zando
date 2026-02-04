import { MdOutlineAccountCircle } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { IoMdMenu } from "react-icons/io";

function Header({user}){
    return (
        <header className='flex items-center justify-between bg-gray-100 h-[70px] lg:px-[10%] px-5'>
            <div className='text-3xl font-bold'>
                logo
            </div>
            <nav className='lg:flex hidden items-center gap-10 text-xl'>
                <a href="#">Home</a>
                <a href="#">Category</a>
                <a href="#">Delivery</a>
                <a href="#">Deals</a>
            </nav>

            <div className='hidden md:flex items-center gap-10 text-xl'>
                <div className='relative flex items-center justify-end'>
                    <input type="text" className='bg-gray-200 border border-gray-300 px-5 py-2 rounded-full' placeholder='Search products here'/>
                    <FaSearch className='absolute mr-3'/>
                </div>
                <div className='flex gap-3 items-center relative'>
                    <IoCartOutline className='text-3xl'/>
                    <p>Cart</p>
                    <span className='absolute -top-2.5 bg-red-700 text-gray-50 flex justify-center items-center w-4 h-4 rounded-full text-xs right-10'>3</span>
                </div>
                <div className='flex gap-3 items-center'>
                    <MdOutlineAccountCircle className='text-3xl'/>
                    <div>
                        <p className="text-xs font-bold">{user.name}</p>
                        <p className="text-[10px]">{user.tell}</p>
                    </div>
                </div>
            </div>
            <div className="flex md:hidden">
                <IoMdMenu className="text-3xl"/>
            </div>
      </header>
    )
}

export default Header;