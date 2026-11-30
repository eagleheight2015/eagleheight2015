
"use client";

import Slider from "react-slick";
import { Icon } from "@iconify/react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const learningAreas = [
  {
    name: "Computer Skills",
    icon: "solar:laptop-minimalistic-linear",
  },
  {
    name: "English Language",
    icon: "solar:chat-round-line-linear",
  },
  {
    name: "Arabic Language",
    icon: "solar:book-2-linear",
  },
  {
    name: "Academic Coaching",
    icon: "solar:graduation-cap-linear",
  },
  {
    name: "Audio Editing",
    icon: "solar:music-note-linear",
  },
  {
    name: "Accounting",
    icon: "solar:calculator-linear",
  },
];

const Companies = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 700,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="bg-white text-center">
      <div className="container">
        <h6 className="capitalize text-[#0B2345]">
          Explore What You Can Learn
        </h6>

        <p className="mt-2 text-sm text-gray-500">
          Practical skills and knowledge for a brighter future.
        </p>

        <div className="border-b border-gray-200 py-7">
          <Slider {...settings}>
            {learningAreas.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-center gap-3 px-3">
                  <Icon
                    icon={item.icon}
                    className="text-3xl text-[#C28D20]"
                  />

                  <span className="text-sm font-semibold text-[#0B2345] sm:text-base">
                    {item.name}
                  </span>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Companies;
