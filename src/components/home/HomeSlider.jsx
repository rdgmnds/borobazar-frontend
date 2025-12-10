"use client"

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import Image from 'next/image';

const HomeSlider = () => {
    return (
        <div className='homeSlider bg-[#FAFAFA] py-4'>
            <div className='container'>
                <Swiper
                    spaceBetween={30}
                    autoplay={{ delay: 2500 }}
                    navigation={true}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="mySwiper">
                    <SwiperSlide>
                        <div className='item flex items-center justify-center'>
                            <Image src="/slide01.png" alt="Slide 1" width={1344} height={514} className='w-full' />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className='item flex items-center justify-center'>
                            <Image src="/slide01.png" alt="Slide 1" width={1344} height={514} className='w-full' />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className='item flex items-center justify-center'>
                            <Image src="/slide01.png" alt="Slide 1" width={1344} height={514} className='w-full' />
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className='item flex items-center justify-center'>
                            <Image src="/slide01.png" alt="Slide 1" width={1344} height={514} className='w-full' />
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    )
}

export default HomeSlider;