import React from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-creative";
import "swiper/css/effect-flip";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectCoverflow, EffectCreative  } from "swiper/modules";

import profile1 from "../../assets/images/srimotors.png";
import profile2 from "../../assets/images/steigen.png";
import profile3 from "../../assets/images/anicut.png";

import webappdesign1 from "../../assets/images/wacanva1.png";
import webappdesign2 from "../../assets/images/wacanva2.png";
import webappdesign3 from "../../assets/images/wacanva3.png";
import webappdesign4 from "../../assets/images/wacanva4.png";

const ClientSlide = () => {
  const loopSlides = [
    {
      img: profile1,
      name: "Sri Motors",
      role: "Founder",
      star:"★★★★★",
      text: "They helped me build our company website which enables car loans, insurance & service-oriented features they understood my requirement clearly and the output of website as expected.",
    },
    {
      img: profile2,
      name: "Steigen",
      role: "Marketing Head",
      star:"★★★★",
      text: "They build website for us in 4 days Awesome job.. Patience. Infinite patience. No shortcuts. Even if the client is being careless.  The best part...always solving problems with great original ideas!. Clear milestones, deadlines and fast work.",
    },
    {
      img: profile3,
      name: "ANICUT",
      role: "Product Manager",
      star:"★★★★★",
      text: "They helped me build our company website which enables car loans, insurance & service-oriented features they understood my requirement clearly and the output of website as expected.",
    },
     {
      img: profile2,
      name: "Steigen",
      role: "Marketing Head",
      star:"★★★★",
      text: "They build website for us in 4 days Awesome job.. Patience. Infinite patience. No shortcuts. Even if the client is being careless.  The best part...always solving problems with great original ideas!. Clear milestones, deadlines and fast work.",
    },
  ];

  return (
    <div className="w-full py-6 bg-bg shadow-md  rounded-xl text-text flex flex-col items-center">
<h1 className='text-2xl sm:text-2xl md:text-2xl lg:text-2xl max-w-full pb-4
 text-text mt-2 mb-1 font-bold landing-snug'>
            What Our Clients Say</h1>
      <Swiper
        modules={[ Autoplay, Pagination, EffectCreative ]}
        effect="creative"
  centeredSlides
  loop={true}
  grabCursor
  autoplay={{
    delay: 3000,
    pauseOnMouseEnter: true,
    disableOnInteraction: false,
  }}
  pagination={{ clickable: true }}
  slidesPerView={1.2}
  spaceBetween={20}
  speed={800}
  breakpoints={{
   640: { slidesPerView: 1.2 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 2.5 },
  }}
  creativeEffect={{
    prev: {
      translate: ["-120%", 0, -200],
      scale: 0.85,
      opacity: 0.1,
    },
    next: {
      translate: ["120%", 0, -200],
      scale: 0.85,
      opacity: 0.1,
    },
  }}
  className="w-full h-[430px] max-w-9xl px-2 rounded-xl"
>
   

        {loopSlides.map((t, index) => (
          // <SwiperSlide key={index}>
          //   <div className="flex flex-col text-center items-center">

          //     {/* ✔ CENTER AVATAR HIGHLIGHT */}
          //     <div className="flex gap-6 mb-6 justify-center">
          //       {loopSlides.map((u, i) => (
          //         <img
          //           key={i}
          //           src={u.img}
          //           className={`w-20 h-20 rounded-full border-4 transition-all duration-300 transform
          //             ${i === index
          //               ? "border-lime-400 scale-110"
          //               : "border-gray-600 opacity-10"
          //             }`}
          //         />
          //       ))}
          //     </div>

          //     {/* Name + Role */}
          //     <h3 className="text-2xl font-bold">{t.name}</h3>
          //     <p className="text-gray-400 mb-5">{t.role}</p>

          //     {/* Pointer */}
          //     <div className="w-4 h-4 bg-black rotate-45 mt-1"></div>

          //     {/* 3D Flip Card */}
          //     <div className="bg-black p-8 rounded-xl mt-[-10px] shadow-xl">
          //       <div className="text-lime-400 text-2xl mb-3">★★★★★</div>
          //       <p className="text-gray-300 text-lg leading-relaxed">{t.text}</p>
          //     </div>

          //   </div>
          // </SwiperSlide>

//           <SwiperSlide key={index}>
//   <div className="bg-black/40 p-8 rounded-xl shadow-xl text-center h-full transition-transform duration-300 hover:scale-105">

//     <img
//       src={t.img}
//       className="w-auto h-auto rounded-xl mx-auto mb-4"
//     />

//     {/* <h3 className="text-xl font-bold">{t.name}</h3> */}
//     <p className="text-gray-400 mb-4">{t.role}</p>

//     <div className="text-lime-400 text-2xl mb-3">{t.star}</div>
//     <p className="text-gray-300 text-sm leading-relaxed">
//       {t.text}
//     </p>
//   </div>
// </SwiperSlide>
<SwiperSlide key={index} className="group flex justify-center">
  <div
    className="
      w-full max-w-md
                h-[400px] sm:h-[350px]
                bg-bg
                rounded-2xl
                shadow-xl
                p-6
                text-center
                transition-all
                duration-700
                flex
                flex-col
                justify-center
                scale-90
                opacity-60
                group-[.swiper-slide-active]:scale-100
                group-[.swiper-slide-active]:opacity-100
    "
  >
    <img
      src={t.img}
      className="mx-auto mb-4 rounded-xl max-h-20"
      alt={t.name}
    />

    <p className="text-text mb-2 text-sm">{t.role}</p>

    <div className="text-lime-400 text-xl mb-3">
      {t.star}
    </div>

    <p className="text-text text-sm leading-relaxed">
      {t.text}
    </p>
  </div>
</SwiperSlide>





        ))}
      </Swiper>
    </div>
  );
};

const WebApplication = () =>{
  const webappDesign = [
    { img: webappdesign1 },
    { img: webappdesign2 },
    { img: webappdesign3 },
    { img: webappdesign4 },
  ];
  return (
<>
<div className="w-full py-10 flex items-center justify-center">
  <Swiper
  modules={[EffectCoverflow, Autoplay]}
  effect="coverflow"
  grabCursor={true}
  centeredSlides={true}
  loop={true}
  slidesPerView="auto"
coverflowEffect={
  {
    rotate:0,
stretch:100,
depth:250,
modifier:1,
slideShadows:false,
  }
}
autoplay={{
  delay:2500,
  disableOnInteraction:false,
}}
  className="w-full max-w-7xl"
  >
   {webappDesign.map((items, index)=>(
     <SwiperSlide
     key={index}
     className="w-[50px] md:w-[50px] lg:w-[50px]">
 <div className="relative group">
                <img
                  src={items.img}
                  alt=""
                  className="w-full h-[100px] object-cover rounded-2xl shadow-xl 
                             transition-all duration-700 group-hover:scale-105"
                />
     {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 rounded-2xl opacity-0 
                                group-hover:opacity-100 transition-all duration-500
                                flex items-center justify-center">
                  <p className="text-white text-xl font-semibold tracking-wide">
                    Web Application Design
                  </p>
                </div>
              </div>


     </SwiperSlide>
   )) } 

  </Swiper>
</div>


</>
  )
};



export {ClientSlide, WebApplication};
