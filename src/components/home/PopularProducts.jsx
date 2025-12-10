"use client"

import React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

import ProductSlider from './ProductSlider';

const PopularProducts = () => {

    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);

    };

    return (
        <section className="bg-white py-4">
            <div className="container">
                <div className='flex items-center justify-between mb-5'>
                    <div className='col1 w-[30%]'>
                        <h2 className="text-[24px] font-semibold text-gray-700">Produtos Populares</h2>
                        <p className="text-[16px] font-semibold text-gray-700">Não perca as ofertas temporárias</p>
                    </div>

                    <div className='col2 w-[70%] flex items-center justify-end'>
                           <Tabs
                                value={value}
                                onChange={handleChange}
                                variant="scrollable"
                                scrollButtons="auto"
                                aria-label="scrollable auto tabs example"
                            >
                                <Tab label="Frutas e Vegetais" />
                                <Tab label="Carnes e Frutos do Mar" />
                                <Tab label="Almoço e Jantar" />
                                <Tab label="Pães e Padaria" />
                                <Tab label="Bebidas" />
                                <Tab label="Congelados" />
                                <Tab label="Biscoitos" />
                                <Tab label="Doces" />
                                <Tab label="Infantil" />
                        </Tabs>
                    </div>

                </div>

                <ProductSlider />
            </div>
        </section>
    )
}

export default PopularProducts;