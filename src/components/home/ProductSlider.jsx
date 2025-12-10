import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules';

import ProductItem from './ProductItem';

const ProductSlider = () => {
    return (
        <div className='productSlider py-5 pb-0'>
            <Swiper
                slidesPerView={6}
                spaceBetween={5}
                navigation={true}
                modules={[Navigation]}
                className="mySwiper"
            >
                <SwiperSlide className='py-3 px-2'>
                    <ProductItem />
                </SwiperSlide>

                <SwiperSlide className='py-3 px-2'>
                    <ProductItem />
                </SwiperSlide>

                <SwiperSlide className='py-3 px-2'>
                    <ProductItem />
                </SwiperSlide>

                <SwiperSlide className='py-3 px-2'>
                    <ProductItem />
                </SwiperSlide>

                <SwiperSlide className='py-3 px-2'>
                    <ProductItem />
                </SwiperSlide>

                <SwiperSlide className='py-3 px-2'>
                    <ProductItem />
                </SwiperSlide>

                <SwiperSlide className='py-3 px-2'>
                    <ProductItem />
                </SwiperSlide>

            </Swiper>
        </div>
    )
}

export default ProductSlider;