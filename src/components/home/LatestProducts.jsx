"use client"

import Link from 'next/link';
import ProductSlider from './ProductSlider';
import { FaLongArrowAltRight } from "react-icons/fa";

const LatestProducts = () => {
    return (
        <section className='bg-white '>
            <div className='container'>
                <div className='flex items-center justify-between'>
                    <h2 className="text-[24px] font-semibold text-gray-700">Último produtos adicionados</h2>
                    <Link href={"#"} className='text-gray-700 font-semibold text-[18px] flex items-center gap-1 hover:text-primary transition'>Ver todos <FaLongArrowAltRight/> </Link>
                </div>
                <ProductSlider />
            </div>
        </section>
    )
}

export default LatestProducts;