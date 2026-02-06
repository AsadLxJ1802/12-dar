import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './styles.css';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { CaruselImg1, CaruselImg2, CaruselImg3, CaruselImg4 } from '../assets/images';

export default function Home() {
  const caruselImg = [
    {id:1 ,img:CaruselImg1},
    {id:2 ,img:CaruselImg2},
    {id:3 ,img:CaruselImg3},
    {id:4 ,img:CaruselImg4}
  ]
  const progressCircle = useRef(null);
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty('--progress', 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };
  return (
    <>
      <Swiper spaceBetween={30}centeredSlides={true}autoplay={{ delay: 2500, disableOnInteraction: false,}} pagination={{clickable: true,}} navigation={true} modules={[Autoplay, Pagination, Navigation]} onAutoplayTimeLeft={onAutoplayTimeLeft} className="mySwiper" >
        {caruselImg.map(item => (
          <SwiperSlide style={{backgroundImage:`url(${item.img})`}} key={item.id}></SwiperSlide>

        ))}
      
        <div className="autoplay-progress" slot="container-end">
          <svg viewBox="0 0 48 48" ref={progressCircle}>
            <circle cx="24" cy="24" r="20"></circle>
          </svg>
          <span ref={progressContent}></span>
        </div>
      </Swiper>
    </>
  );
}
