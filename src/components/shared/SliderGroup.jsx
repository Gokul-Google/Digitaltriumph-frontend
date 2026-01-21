import React, { useEffect, useState } from "react";
import {AutoSlider1, AutoSlider2} from "./AutoSlider";
import webimg1 from "../../assets/images/wacanva1.png";
import webimg2 from "../../assets/images/wacanva2.png";
import webimg3 from "../../assets/images/wacanva3.png";

import loimg1 from '../../assets/images/locanva1.png';
import loimg2 from '../../assets/images/locanva2.png';
import loimg3 from '../../assets/images/locanva3.png';

import hrimg1 from '../../assets/images/hrcanva1.png';
import hrimg2 from '../../assets/images/hrcanva2.png';
import hrimg3 from '../../assets/images/hrcanva3.png';

import primg1 from '../../assets/images/prcanva1.png';
import primg2 from '../../assets/images/prcanva2.png';
import primg3 from '../../assets/images/prcanva3.png';

import carimg1 from '../../assets/images/carcanva1.png';
import carimg2 from '../../assets/images/carcanva2.png';
import carimg3 from '../../assets/images/carcanva3.png';

import menimg1 from '../../assets/images/mencanva1.png';
import menimg2 from '../../assets/images/mencanva2.png';
import menimg3 from '../../assets/images/mencanva3.png';
import menimg4 from '../../assets/images/mencanva4.png';
import menimg5 from '../../assets/images/mencanva5.png';

import medimg1 from '../../assets/images/medcanva1.png';
import medimg2 from '../../assets/images/medcanva2.png';
import medimg3 from '../../assets/images/medcanva3.png';
import medimg4 from '../../assets/images/medcanva4.png';
import medimg5 from '../../assets/images/medcanva5.png';

const slides1 = [webimg1, webimg2, webimg3];
const slides2 = [loimg1, loimg2, loimg3];
const slides3 = [hrimg1, hrimg2, hrimg3];
const slides4 = [primg1, primg2, primg3];
const slides5 = [carimg1, carimg2, carimg3];
const slides6 = [menimg1, menimg2, menimg3, menimg4, menimg5];
const slides7 = [medimg1, medimg2, medimg3, medimg4, medimg5];


export const WebSlide = () => <AutoSlider1 images={slides1}/>;
export const LogSlide = () => <AutoSlider1 images={slides2}/>; 
export const HrSlide = () => <AutoSlider1 images={slides3}/>; 
export const PrSlide = () => <AutoSlider2 images={slides4}/>; 
export const CarSlide = () => <AutoSlider2 images={slides5}/>; 
export const MenSlide = () => <AutoSlider2 images={slides6}/>; 
export const MedSlide = () => <AutoSlider2 images={slides7}/>; 

