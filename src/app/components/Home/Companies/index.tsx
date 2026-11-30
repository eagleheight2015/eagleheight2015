
"use client";

import Slider from "react-slick";
import { Icon } from "@iconify/react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const learningAreas = [
  { name: "Computer Skills", icon: "solar:laptop-linear" },
  { name: "English Language", icon: "solar:chat-round-line-linear" },
  { name: "Arabic Language", icon: "solar:book-2-linear" },
  { name: "Academic Coaching", icon: "solar:graduation-cap-linear" },
  { name: "Audio Editing", icon: "solar:music-note-linear" },
  { name: "Accounting", icon: "solar:calculator-linear" },
];

const Companies = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 700,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 700,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 400,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="overflow-hidden bg-white px-4 py-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C28D20] sm:text-xs">
            Explore Our Programmes
          </p>
          <h2 className="mt-1 text-lg font-extrabold text-[#0B2345] sm:text-2xl">
            Discover What You Can Learn
          </h2>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Practical skills and knowledge for a brighter future.
          </p>
        </div>

        <div className="border-y border-gray-100 py-4">
          <Slider {...settings}>
            {learningAreas.map((item) => (
              <div key={item.name} className="px-2">
                <div className="group flex min-h-[76px] items-center justify-center gap-2 rounded-lg border border-gray-100 bg-[#F8FAFC] px-2 py-3 transition hover:border-[#DDA72D] hover:bg-white hover:shadow-sm sm:gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2345] transition group-hover:bg-[#DDA72D]">
                    <Icon
                      icon={item.icon}
                      width="20"
                      height="20"
                      className="text-[#DDA72D] group-hover:text-[#0B2345]"
                    />
                  </div>

                  <span className="text-xs font-bold leading-5 text-[#0B2345] sm:text-sm">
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
