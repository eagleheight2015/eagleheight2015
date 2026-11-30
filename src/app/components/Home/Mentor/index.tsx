
"use client";

import { Icon } from "@iconify/react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const learningBenefits = [
  {
    icon: "solar:laptop-bold",
    title: "Practical Computer Skills",
    description:
      "Develop useful computer skills and build confidence using digital technology.",
  },
  {
    icon: "solar:chat-round-dots-bold",
    title: "Language Development",
    description:
      "Improve your English and Arabic communication skills for everyday life and learning.",
  },
  {
    icon: "solar:notebook-bold",
    title: "Academic Support",
    description:
      "Strengthen your understanding of school subjects through academic coaching.",
  },
  {
    icon: "solar:lightbulb-bold",
    title: "Career Development",
    description:
      "Explore accounting, audio editing and other skills that can support your future goals.",
  },
];

const Mentor = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 530,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="bg-deep-slate scroll-mt-12" id="mentor">
      <div className="container relative">
        <h2 className="text-midnight_text max-w-96 leading-12 lg:leading-14">
          Why Learn at Eagle&apos;s Height?
        </h2>

        <p className="mt-4 max-w-2xl text-base text-gray-600">
          Discover learning opportunities designed to help you develop
          knowledge, build practical skills and prepare for new opportunities.
        </p>

        <Slider {...settings}>
          {learningBenefits.map((item) => (
            <div key={item.title}>
              <div className="m-3 mt-10 flex min-h-[310px] flex-col items-center justify-center rounded-2xl bg-white px-6 py-12 text-center shadow-md">
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#0B2345]/10">
                  <Icon
                    icon={item.icon}
                    className="text-4xl text-[#DDA72D]"
                  />
                </div>

                <h6 className="text-[#0B2345]">
                  {item.title}
                </h6>

                <p className="pt-3 text-base font-normal leading-7 text-gray-500">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Mentor;
