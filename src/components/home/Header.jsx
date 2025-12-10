import Image from 'next/image';
import Link from 'next/link';
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineShoppingBag } from "react-icons/md";

import  Search  from './Search';
import  Nav  from './Nav';

const Header = () => {
    return (
        <>
            <div className='headerWrapper fixed top-0 left-0 w-full z-50 bg-white'>
                <header className='py-5 border-b border-b-gray-200 w-[96%] flex items-center mx-auto'>
                    <div className="container flex items-center justify-between">
                        <div className="logo">
                            <Link href={"/"}>
                                <Image src="/borobazar-logo.png" alt="Logo" width={180} height={50} />
                            </Link>
                        </div>

                        <Search />

                        <div className='flex items-center gap-5'>
                            <div className='flex items-center gap-3'>
                                <Link href={"/login"} className=' font-medium hover:text-primary transition-all'>Login</Link>
                                <span>|</span>
                                <Link href={"/register"} className='font-medium hover:text-primary transition-all'>Register</Link>
                            </div>
                        </div>  

                            <div className='flex items-center gap-10'>
                                <Link href={"/wishlist"} className='relative flex hover:text-primary transition-all'>
                                    <span className='bg-[#DC2626] text-white w-5 h-5 rounded-full flex items-center justify-center absolute bottom-2 left-4'>3</span>
                                    <FaRegHeart size={23} />
                                </Link>

                                <Link href={"/cart"} className='relative flex hover:text-primary transition-all'>
                                    <span className='bg-[#DC2626] text-white w-5 h-5 rounded-full flex items-center justify-center absolute bottom-2 left-4'>5</span>
                                    <MdOutlineShoppingBag size={25} />
                                </Link>
                            </div>
                    </div>
                </header>

                <Nav />
                
            </div>
 
        </>
    )
}

export default Header;