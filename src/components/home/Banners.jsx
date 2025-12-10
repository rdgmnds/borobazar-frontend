"use client"

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

import Link from 'next/link';


const Banners = () => {
    return (
        <section className="bg-white py-5 pt-0">
            <div className="container">
                <Swiper
                    slidesPerView={3}
                    spaceBetween={25}
                    modules={[Navigation]}
                    className='mySwiper'
                >
                    <SwiperSlide>
                        <Link href={"#"} className='group'>
                            <div>
                                <img src="/banner01.png" alt="Banner 1" className='transition group-hover:scale-105 rounded-md' />
                            </div>
                        </Link>
                    </SwiperSlide>                        

                    <SwiperSlide>    
                        <Link href={"#"} className='group'>
                            <div>
                                <img src="/banner02.png" alt="Banner 1" className='transition group-hover:scale-105 rounded-md' />
                            </div>
                        </Link>                        
                    </SwiperSlide>

                    <SwiperSlide>  
                        <Link href={"#"} className='group'>
                            <div>
                                <img src="/banner03.png" alt="Banner 1" className='transition group-hover:scale-105 rounded-md' />
                            </div>
                        </Link>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    )
}

export default Banners;