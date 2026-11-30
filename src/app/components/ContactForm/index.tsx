
import Link from "next/link";

const ContactForm = () => {
  return (
    <section id="contact" className="scroll-mt-12 py-5 sm:py-7 lg:py-9">
      <div className="container">
        <div className="relative">
          <h2 className="mb-1.5 text-lg font-bold text-[#0B2345] sm:text-xl lg:text-2xl">
            Get in Touch
          </h2>

          <p className="mb-4 max-w-2xl text-xs leading-5 text-gray-600 sm:mb-5 sm:text-sm sm:leading-6">
            Ready to learn with us? Apply for admission or contact our team
            for more information.
          </p>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center rounded-full border border-[#0B2345] bg-[#0B2345] px-4 py-2 text-xs font-medium text-white transition duration-300 hover:bg-transparent hover:text-[#0B2345] sm:px-5 sm:py-2.5"
            >
              Apply for Admission
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#DDA72D] bg-[#DDA72D] px-4 py-2 text-xs font-medium text-[#0B2345] transition duration-300 hover:bg-transparent sm:px-5 sm:py-2.5"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
