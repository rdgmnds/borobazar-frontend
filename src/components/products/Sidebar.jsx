"use client"

import React, { useState } from "react";

import { Button } from "@mui/material";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

import { FaAngleDown, FaAngleUp } from "react-icons/fa6";

import { Collapse } from 'react-collapse';

import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';

const Sidebar = () => {

    const [isOpenCatFilter, setIsOpenCatFilter] = useState(true);
    const [price, setPrice] = useState([0, 500]);

    return (
        <aside className="sticky">
            <div className="box">
                <div className="flex items-center justify-between">
                    <h3 className="text-[18px] text-gray-700 font-semibold">Filtrar por categoria</h3>
                    <Button className="!min-w-[40px] !w-[40px] !rounded-full hover:!bg-gray-200" onClick={() => setIsOpenCatFilter(!isOpenCatFilter)}>
                        {isOpenCatFilter !== true ? <FaAngleDown className="text-gray-700" size={20} /> : <FaAngleUp className="text-gray-700" size={20} />}
                    </Button>
                </div>

                <Collapse isOpened={isOpenCatFilter}>
                    <div className="scroll overflow-scroll max-h-[250px] mt-3">
                        <FormGroup>
                            <FormControlLabel control={<Checkbox />} label="Frutas e Vegetais" />
                            <FormControlLabel control={<Checkbox />} label="Carnes e Frutos do Mar" />
                            <FormControlLabel control={<Checkbox />} label="Café da Manhã" />
                            <FormControlLabel control={<Checkbox />} label="Almoço e Jantar" />
                            <FormControlLabel control={<Checkbox />} label="Pães e Padaria" />
                            <FormControlLabel control={<Checkbox />} label="Bebidas" />
                            <FormControlLabel control={<Checkbox />} label="Congelados" />
                        </FormGroup>
                    </div>
                </Collapse>
            </div>

            <div className="box mt-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-gray-700 font-semibold text-[18px]">Filtrar por preço</h3>
                </div>

                <RangeSlider
                    min={0}
                    max={500}
                    onInput={setPrice}
                    defaultValue={price}
                    className="mt-3"
                />
                <div className="flex items-center justify-between mt-2">
                    <span className="text-gray-700">R${price[0]}</span>
                    <span className="text-gray-700">R${price[1]}</span>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar;