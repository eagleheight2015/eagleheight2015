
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
    autoplaySpeed: 3500,
    speed: 700,
    pauseOnHover: true,
    pauseOnFocus: true,
    cssEase: "ease-in-out",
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
    <section className="scroll-mt-12 bg-deep-slate py-8 sm:py-10 lg:py-12" id="mentor">
      <div className="container px-3 sm:px-4">

        {/* Section heading */}
        <h2 className="max-w-96 text-2xl font-bold leading-tight text-midnight_text sm:text-3xl">
          Why Learn at Eagle&apos;s Height?
        </h2>

        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-600 sm:mt-3 sm:text-sm">
          Discover learning opportunities designed to help you develop
          knowledge, build practical skills and prepare for new opportunities.
        </p>

        {/* Benefits slider */}
        <div className="mt-3 sm:mt-5">
          <Slider {...settings}>
            {learningBenefits.map((item) => (
              <div key={item.title}>
                <div className="px-1 py-2 sm:px-2 sm:py-3">

                  <article className="flex min-h-[190px] flex-col items-center justify-center rounded-xl bg-white px-3 py-4 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:min-h-[210px] sm:px-4 sm:py-5 lg:min-h-[220px]">

                    {/* Icon */}
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#0B2345]/10 sm:mb-4 sm:h-14 sm:w-14">
                      <Icon
                        icon={item.icon}
                        className="text-2xl text-[#DDA72D] sm:text-3xl"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-sm font-bold leading-tight text-[#0B2345] sm:text-base">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="max-w-xs pt-2 text-[11px] font-normal leading-relaxed text-gray-500 sm:pt-2.5 sm:text-xs lg:text-sm">
                      {item.description}
                    </p>

                  </article>

                </div>
              </div>
            ))}
          </Slider>
        </div>

      </div>
    </section>
  );
};

export default Mentor;
