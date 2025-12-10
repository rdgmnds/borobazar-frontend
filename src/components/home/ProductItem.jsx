import Rating from '@mui/material/Rating';
import Link from 'next/link';
import { Button } from '@mui/material';

const ProductItem = () => {
    return (
        <div className="productItem shadow-md w-full p-3 gap-1.5 bg-white rounded-md flex justify-center flex-col">
            <Link href="#" className='img overflow-hidden group'>
                <img src="/product01.png" alt="Product" className='group-hover:scale-105' />
            </Link>

            <span className='text-gray-500 text-[14px]'>Marca</span>

            <Link href={"#"}>
                <h3 className='text-gray-700 font-semibold hover:text-primary transition'>Suco de Maçã 100% - 1 Litro</h3>
            </Link>

            <div className='rating flex items-center gap-2'>
                <Rating name="read-only" value={4.7} readOnly size="small" precision={0.5} />
                <span className='text-sm text-gray-500'>(120)</span>
            </div>

            <div className='flex justify-between'>
                <span className='text-green-700 font-semibold'>R$22,99</span>
                <span className='text-red-500 font-semibold line-through'>R$29,90</span>
            </div>

            <Button className='btn-border-g'>Adicionar</Button>
            
        </div>
    )
}

export default ProductItem;