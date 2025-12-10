"use client"

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

import Link from 'next/link';

const CategorySlider = () => {
    return (
        <div>
            <div className="container">
                <h3 className='font-semibold text-[24px] text-gray-700 mb-3'>Categorias mais procuradas</h3>
                <Swiper
                    slidesPerView={10}
                    spaceBetween={20}
                    modules={[Navigation]}
                    className='mySwiper'
                >
                    <SwiperSlide>
                        <Link href={"/frozen-foods"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide01.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-gray-700 transition group-hover:text-primary'>Congelados</h4>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link href={"/biscuits"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide02.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-center text-gray-700 transition group-hover:text-primary'>Biscoitos</h4>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link href={"/lunch-dinner"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide03.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-center text-gray-700 transition group-hover:text-primary'>Almoço e Jantar</h4>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link href={"/baby-products"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide04.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-center text-gray-700 transition group-hover:text-primary'>Infantil</h4>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link href={"/health-products"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide05.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-center text-gray-700 transition group-hover:text-primary'>Saúde</h4>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link href={"/fruits-vegetables"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide06.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-center text-gray-700 transition group-hover:text-primary'>Frutas e Vegetais</h4>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link href={"/meat-seafood"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide07.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-center text-gray-700 transition group-hover:text-primary'>Carnes e Frutos do Mar</h4>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link href={"/breakfast"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide08.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-center text-gray-700 transition group-hover:text-primary'>Café da Manhã</h4>
                        </Link>
                    </SwiperSlide>
                    
                    <SwiperSlide>
                        <Link href={"/bread-bakery"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide09.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-center text-gray-700 transition group-hover:text-primary'>Pães e Padaria</h4>
                        </Link>
                    </SwiperSlide>

                    <SwiperSlide>
                        <Link href={"/fast-food"} className='group'>
                            <div className='bg-white p-3 w-full h-[90px] rounded-md shadow-md flex items-center justify-center'>
                                <img src="/cat-slide10.png" alt="Category 1" className='transition group-hover:scale-105' />
                            </div>
                            <h4 className='text-[15px] font-semibold flex items-center justify-center p-2 text-center text-gray-700 transition group-hover:text-primary'>Fast Food</h4>
                        </Link>
                    </SwiperSlide>                    

                </Swiper>
            </div>
        </div>
    )
}

export default CategorySlider;