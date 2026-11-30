
"use client";

import { Icon } from "@iconify/react";

const Newsletter = () => {
  return (
    <section className="py-7 sm:py-9 lg:py-12">
      <div className="container">
        <div className="grid grid-cols-1">
          <div className="col-span-1 rounded-xl bg-newsletter-bg bg-cover bg-center bg-no-repeat px-4 py-8 sm:rounded-2xl sm:px-8 sm:py-10 lg:px-12 lg:py-14">
            <div className="mx-auto w-full max-w-2xl text-center">
              <h2 className="mb-2 text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
                Stay Connected.
              </h2>

              <p className="mx-auto mb-5 max-w-xl text-xs leading-6 text-white/75 sm:mb-7 sm:text-sm sm:leading-7">
                Subscribe to our newsletter for institute updates, new
                programmes, admissions and educational opportunities.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative mx-auto w-full max-w-lg"
              >
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-full border border-white/10 bg-white py-3 pl-4 pr-14 text-sm text-black shadow-input-shadow duration-300 focus:border-[#0B2345] focus:outline-none sm:py-3.5 sm:pl-6 sm:pr-16 sm:text-base"
                  placeholder="Enter your email address"
                  autoComplete="email"
                />

                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="group absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full border border-[#DDA72D] bg-[#DDA72D] p-2.5 transition duration-300 hover:bg-transparent sm:right-2 sm:p-3"
                >
                  <Icon
                    icon="mynaui:send-solid"
                    className="text-lg text-[#0B2345] transition duration-300 group-hover:text-[#DDA72D] sm:text-xl"
                  />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
