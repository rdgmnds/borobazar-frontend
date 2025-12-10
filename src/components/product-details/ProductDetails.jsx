"use client"

import { FaRegHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import Tooltip from '@mui/material/Tooltip';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

import Rating from '@mui/material/Rating';
import { useRef, useState } from 'react';
import { Button } from '@mui/material';

const ProductDetails = () => {

    const [slideIndex, setSlideIndex] = useState(0);
    const zoomSliderBig = useRef();
    const zoomSliderSml = useRef();

    const goToSlide = (index) => {
        setSlideIndex(index);
        zoomSliderBig.current.swiper.slideTo(index);
        zoomSliderSml.current.swiper.slideTo(index);
    };

    return (
        <div className="flex gap-10 mt-5">
            <div className="imageWrapper overflow-hidden w-7xl">
                <div className='bigSliderWrapper border border-gray-200 rounded-lg p-2'>
                    <Swiper className="bigSlider" ref={zoomSliderBig}>
                        <SwiperSlide>
                            <div className='item'>
                                <img src={'/product-image01.webp'} alt='Produto' />
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className='item'>
                                <img src={'/product-image02.webp'} alt='Produto' />
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>

                <div className='smallSliderWrapper mt-3 overflow-hidden'>
                    <Swiper
                        slidesPerView={5}
                        spaceBetween={10}
                        pagination={{
                            clickable: true,
                        }}
                        modules={Pagination}
                        className="smallSlider"
                        ref={zoomSliderSml}
                    >
                        <SwiperSlide>
                            <div className={`item p-2 border ${slideIndex === 0 ? 'border-gray-400' : 'border-gray-200'} rounded-md cursor-pointer`} onClick={() => goToSlide(0)}>
                                <img src={"/product-image01.webp"} alt='Produto' width={90} height={80} />
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className={`item p-2 border ${slideIndex === 1 ? 'border-gray-400' : 'border-gray-200'} rounded-md cursor-pointer`} onClick={() => goToSlide(1)}>
                                <img src={"/product-image02.webp"} alt='Produto' width={90} height={80} />
                            </div>
                        </SwiperSlide>

                    </Swiper>
                </div>
            </div>

            <div className='textDetails flex flex-col ml-4 gap-3'>
                <div className='productTitle'>
                    <h1 className='text-gray-700 font-semibold text-2xl'>Lay's Batata Chips Cream & Onion 82g</h1>
                </div>

                <div className='flex flex-row items-center gap-3'>
                    <span className='text-gray-400'>Brand: <span className='text-gray-700'>Lay's</span></span>
                    <Rating
                        name="simple-controlled"
                        value={5}
                        readOnly
                    />
                    <span className='text-gray-700'>Avaliações (5)</span>
                </div>

                <div className='flex flex-row items-center gap-5'>
                    <span className='text-primary font-semibold text-[20px]'>R$29,90</span>
                    <span className='text-red-700 font-semibold line-through'>R$39,90</span>
                    <span className='text-gray-700'>Em estoque: <span className='text-primary'>36 restantes</span></span>
                </div>

                <div>
                    <p className='text-gray-700'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
                        standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make
                        va type specimen book. Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took
                        a galley of type and scrambled it to make a type specimen book</p>
                </div>

                <div className='flex items-center gap-5'>
                    <input
                        type='number'
                        defaultValue={1}
                        min={1}
                        className='border border-gray-200 rounded-md p-2 pl-4 text-gray-700 text-[16px] w-[90px] outline-none'
                    />

                    <Button className='btn-border-g !bg-primary !text-white flex gap-2 hover:scale-105 transition'>
                        <FiShoppingCart size={20} />
                        Adicionar
                    </Button>

                    <Tooltip title="Adicionar aos favoritos">
                        <Button className="!bg-gray-200 !w-[35px] !min-w-[35px] !h-[35px] !rounded-full !border !border-gray-300 !text-gray-500 hover:!bg-primary hover:!text-white transition">
                            <FaRegHeart size={20} />
                        </Button>
                    </Tooltip>



                </div>

            </div>


        </div>
    )
}

export default ProductDetails;