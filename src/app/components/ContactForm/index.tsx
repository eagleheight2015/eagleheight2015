
import Link from "next/link";

const ContactForm = () => {
  return (
    <section id="contact" className="scroll-mt-12">
      <div className="container">
        <div className="relative">
          <h2 className="mb-4 text-[#0B2345]">
            Get in Touch
          </h2>

          <p className="mb-8 text-base text-gray-600">
            Ready to learn with us? Apply for admission or contact our team
            for more information.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/admissions"
              className="rounded-full border border-[#0B2345] bg-[#0B2345] px-7 py-4 text-base font-medium text-white transition duration-300 hover:bg-transparent hover:text-[#0B2345]"
            >
              Apply for Admission
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-[#DDA72D] bg-[#DDA72D] px-7 py-4 text-base font-medium text-[#0B2345] transition duration-300 hover:bg-transparent"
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
