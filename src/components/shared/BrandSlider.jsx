import React from 'react';
import './brandslider.css';

// Domestic images
import brand1 from '../../assets/images/brand-01.png';
import brand2 from '../../assets/images/brand-02.png';
import brand3 from '../../assets/images/brand-03.png';
import brand4 from '../../assets/images/brand-04.png';
import brand5 from '../../assets/images/brand-05.png';
import brand6 from '../../assets/images/brand-06.png';
import brand7 from '../../assets/images/brand-07.png';
import brand8 from '../../assets/images/brand-08.png';
import brand9 from '../../assets/images/brand-09.png';
import brand10 from '../../assets/images/brand-10.png';
import brand11 from '../../assets/images/brand-11.png';
import brand12 from '../../assets/images/brand-12.png';
import brand13 from '../../assets/images/brand-13.png';
import brand14 from '../../assets/images/brand-14.png';
import brand15 from '../../assets/images/brand-15.png';
import brand16 from '../../assets/images/brand-16.png';

// International images
import inter1 from '../../assets/images/inter-01.png';
import inter2 from '../../assets/images/inter-02.png';
import inter3 from '../../assets/images/inter-03.png';
import inter4 from '../../assets/images/inter-04.jpg';
import inter5 from '../../assets/images/inter-05.jpg';

// Technology images
import tech1 from '../../assets/images/brand/bootstrap.png';
import tech2 from '../../assets/images/brand/codeigniter.png';
import tech3 from '../../assets/images/brand/cpanel.png';
import tech4 from '../../assets/images/brand/css.png';
import tech5 from '../../assets/images/brand/dart.png';
import tech6 from '../../assets/images/brand/diango.png';
import tech7 from '../../assets/images/brand/html5.png';
import tech8 from '../../assets/images/brand/react.png';
import tech9 from '../../assets/images/brand/javascript.png';
import tech10 from '../../assets/images/brand/jquery.png';
import tech11 from '../../assets/images/brand/node-js.png';
import tech12 from '../../assets/images/brand/oracle.png';
import tech13 from '../../assets/images/brand/peoplesoft.png';
import tech14 from '../../assets/images/brand/postgresql.png';
import tech15 from '../../assets/images/brand/react.png';
import tech16 from '../../assets/images/brand/redux.png';
import tech17 from '../../assets/images/brand/salesforce.png';
import tech18 from '../../assets/images/brand/saptech.png';
import tech19 from '../../assets/images/brand/servicenow.png';
import tech20 from '../../assets/images/brand/tailwind.png';
import tech21 from '../../assets/images/brand/typescript.png';
import tech22 from '../../assets/images/brand/vue.png';
import tech23 from '../../assets/images/brand/wordpress.png';
import tech24 from '../../assets/images/brand/zoho.png';

const sliderData = {
  domestic: [brand1, brand2, brand3, brand4, brand5, brand6, brand7, brand8, brand9, brand10, brand11, brand12, brand13, brand14, brand15, brand16],
  international: [inter1, inter2, inter3, inter4, inter5],
  technology: [tech1, tech2, tech3, tech4, tech5, tech6, tech7, tech8, tech9, tech10, tech11, tech12, tech13, tech14, tech15, tech16, tech17, tech18, tech19, tech20, tech21, tech22, tech23, tech24],
};

const BrandSlider = ({ title, count, images }) => {
  return (
    <section className="py-10">
      <div className="w-full flex justify-center mt-10">
        <h3 className="px-3 py-2 font-bold  text-black/90 shadow-md rounded-3xl bg-lime-400/90">
          Our {""}
          {/* <span className="mx-2 bg-lime-500 font-bold text-black px-3 py-1 rounded-3xl">{count}+</span>  */}
          {title}
        </h3>
      </div>
      <div className="section-gradient overflow-hidden w-full py-10 mb-10 mt-6">
        <div className="slidebrand flex gap-4 items-center whitespace-nowrap animate-slide">
          {images.concat(images).map((img, index) => (
            <div key={index} className="object-contain min-w-[100px] flex-shrink-0">
              <img src={img} alt={`brand-${index}`} className="w-full h-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Wrap components
export const DomesticSlider = () => <BrandSlider title="Domestic Clients" count={15} images={sliderData.domestic} />;
export const InternationalSlider = () => <BrandSlider title="International Clients" count={5} images={sliderData.international} />;
export const TechnologySlider = () => <BrandSlider title="Technologies" count={24} images={sliderData.technology} />;
