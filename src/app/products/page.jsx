"use client"

import { Button } from "@mui/material";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Pagination from '@mui/material/Pagination';

import React, { useState } from "react";

import Sidebar from "../../components/products/Sidebar";
import ProductItem from "@/components/home/ProductItem";


const ProductPage = () => {

    const [sortOption, setSortOption] = useState('Nome, A-Z');
    const [anchorEl, setAnchorEl] = React.useState(null);

    const open = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = (event) => {
        if (!event.target.innerText) {
            setAnchorEl(null);
            return;
        }
        setSortOption(event.target.innerText);
        setAnchorEl(null);
    };

    return (
        <section className="py-5 bg-white">
            <div className="container flex gap-4">
                <div className="sidebarWrapper w-[18%]">
                    <Sidebar />
                </div>

                <div className="rightContent w-[82%] pl-5">
                    <div className="top-strip w-full bg-gray-200 p-4 rounded-md h-12 flex items-center justify-between">
                        <span className="text-gray-600">25 produtos encontrados</span>

                        <div className="flex items-center gap-3">
                            <span className="text-gray-800 font-semibold text-nowrap">Ordenar por</span>
                            <div className="relative">
                                <Button className="!bg-white !w-full !h-full !px-4 !text-[14px] !capitalize !text-gray-700" onClick={handleClick}>{sortOption}</Button>
                                <Menu
                                    id="basic-menu"
                                    anchorEl={anchorEl}
                                    open={open}
                                    onClose={handleClose}
                                    disableScrollLock={true}
                                    slotProps={{
                                        list: {
                                            'aria-labelledby': 'basic-button',
                                        },
                                    }}
                                >
                                    <MenuItem onClick={handleClose}>Nome (A - Z)</MenuItem>
                                    <MenuItem onClick={handleClose}>Nome (Z - A)</MenuItem>
                                    <MenuItem onClick={handleClose}>Preço (Maior - Menor)</MenuItem>
                                    <MenuItem onClick={handleClose}>Preço (Menor - Maior)</MenuItem>
                                </Menu>
                            </div>
                        </div>


                    </div>

                    <div className="grid grid-cols-5 gap-5 py-5">
                        <ProductItem />
                        <ProductItem />
                        <ProductItem />
                        <ProductItem />
                        <ProductItem />
                        <ProductItem />
                        <ProductItem />
                        <ProductItem />
                        <ProductItem />
                        <ProductItem />
                    </div>

                    <div className="pagination flex justify-center mt-5">
                        <Pagination count={10} shape="rounded" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProductPage;