import Link from "next/link";

import { IoIosArrowDown } from "react-icons/io";


const Nav = () => {
    return (
        <nav>
            <div className="container flex items-center justify-between gap-3 p-5 ">
                <Link href={"/"} className="hover:text-primary transition-all">Início</Link>
                <Link href={"/fruits-vegetables"} className="hover:text-primary transition-all">Frutas e Vegetais</Link>
                <Link href={"/meats-seafood"} className="hover:text-primary transition-all">Carnes e Frutos do Mar</Link>
                <Link href={"/lunch-dinner"} className="hover:text-primary transition-all">Almoço e Jantar</Link>
                <Link href={"/bread-bakery"} className="hover:text-primary transition-all">Pães e Padaria</Link>
                <Link href={"/beverage"} className="hover:text-primary transition-all">Bebidas</Link>
                <Link href={"/frozen-foods"} className="hover:text-primary transition-all">Congelados</Link>
                <Link href={"/biscuits"} className="hover:text-primary transition-all">Biscoitos</Link>
                <Link href={"/grocery"} className="hover:text-primary transition-all">Doces</Link>
                <div className="relative group">
                    <span className="flex items-center hover:text-primary transition-all cursor-pointer relative">
                        <IoIosArrowDown size={18} className="absolute left-9" />
                        Mais
                    </span>

                    <div className='dropdown-menu flex flex-col p-3 gap-3 pt-3 absolute top-8 right-0 z-50 bg-white shadow-md rounded-md overflow-hidden w-[200px] invisible transition group-hover:opacity-100 group-hover:visible'>
                        <Link href={"/spices"} className="hover:text-primary transition-all">Temperos</Link>
                        <Link href={"/sauces"} className="hover:text-primary transition-all">Molhos</Link>
                        <Link href={"/bbq"} className="hover:text-primary transition-all">Churrasco</Link>
                        <Link href={"/no-sugar"} className="hover:text-primary transition-all">Sem açúcar</Link>

                    </div>
                </div>

            </div>
        </nav>
    )
}

export default Nav;