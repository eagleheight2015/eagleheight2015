
import { Icon } from "@iconify/react";

const Newsletter = () => {
  return (
    <section>
      <div className="container">
        <div className="grid grid-cols-1 gap-y-10 gap-x-6 md:grid-cols-12 xl:gap-x-8">
          <div className="col-span-12 bg-newsletter-bg bg-cover rounded-2xl bg-no-repeat px-4">
            <div className="mb-10 mt-24 lg:mx-64 lg:my-24">
              <h2 className="text-center font-semibold text-white mb-3">
                Stay Connected.
              </h2>

              <p className="text-base font-normal text-white/75 text-center mb-8 capitalize">
                Subscribe to our newsletter for institute updates, new
                programmes, admissions and educational opportunities.
              </p>

              <div>
                <div className="relative rounded-full">
                  <input
                    type="email"
                    name="email"
                    className="py-4 pl-8 pr-20 text-lg w-full bg-white text-black rounded-full border border-white/10 focus:outline-hidden focus:border-[#0B2345] duration-300 shadow-input-shadow"
                    placeholder="Enter your email address"
                    autoComplete="off"
                  />

                  <button className="group border border-[#DDA72D] bg-[#DDA72D] hover:bg-transparent p-3 rounded-full absolute right-2 top-1.5 duration-300 hover:cursor-pointer">
                    <Icon
                      icon="mynaui:send-solid"
                      className="text-[#0B2345] group-hover:text-[#DDA72D] text-2xl inline-block duration-300"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

