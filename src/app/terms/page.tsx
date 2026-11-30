
import Link from "next/link";

const Terms = () => {
  return (
    <main className="bg-[#F8FAFC] py-10 sm:py-14 lg:py-16">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 border-b border-gray-200 pb-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#C28D20]">
              Eagle&apos;s Height Institute
            </p>
            <h1 className="text-2xl font-bold text-[#0B2345] sm:text-3xl lg:text-4xl">
              Terms & Conditions
            </h1>
            <p className="mt-3 text-sm leading-6 text-gray-500">
              Please read these terms before using our website or enquiring
              about our educational programmes.
            </p>
          </div>

          <div className="space-y-7 text-sm leading-7 text-gray-600 sm:text-base">
            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using the Eagle&apos;s Height Institute for
                Science & Advanced Technology website, you agree to these
                Terms & Conditions. If you do not agree, please discontinue
                using the website.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                2. About Our Institute
              </h2>
              <p>
                Eagle&apos;s Height Institute for Science & Advanced Technology
                provides educational programmes and learning opportunities,
                including computer skills, language development, academic
                coaching, accounting, and audio editing.
              </p>
              <p className="mt-3">
                Programme details, availability, schedules, and admission
                requirements may change. Please contact the institute for
                current information.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                3. Website Use
              </h2>
              <p>
                You agree to use this website responsibly and only for lawful
                purposes. You must not:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Use the website for unlawful or fraudulent activities.</li>
                <li>Attempt to damage, disrupt, or gain unauthorized access to the website.</li>
                <li>Submit false, misleading, or unauthorized information.</li>
                <li>Copy or misuse website content without permission.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                4. Admissions and Applications
              </h2>
              <p>
                Submitting an admission enquiry or application through our
                website does not automatically guarantee admission. Applications
                are subject to the institute&apos;s admission requirements,
                programme availability, and confirmation by the institute.
              </p>
              <p className="mt-3">
                Applicants are responsible for providing accurate and complete
                information during the application process.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                5. Courses, Fees and Programme Information
              </h2>
              <p>
                Course descriptions, durations, fees, schedules, and other
                programme information are provided for general guidance.
                Details may be updated when necessary. Please confirm the latest
                information directly with the institute before enrolling.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                6. Intellectual Property
              </h2>
              <p>
                Website content, including text, graphics, logos, designs, and
                other materials, belongs to the institute or its respective
                rights holders unless otherwise stated. You may not reproduce,
                distribute, modify, or commercially use this content without
                appropriate permission.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                7. Third-Party Websites
              </h2>
              <p>
                Our website may include links to third-party websites for
                convenience. We do not control or take responsibility for their
                content, availability, or policies.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                8. Limitation of Responsibility
              </h2>
              <p>
                We make reasonable efforts to keep website information accurate
                and available. However, we do not guarantee that the website
                will always be uninterrupted, error-free, or completely
                up-to-date. To the extent permitted by applicable law, the
                institute is not responsible for losses resulting from reliance
                on website information or temporary website unavailability.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                9. Changes to These Terms
              </h2>
              <p>
                We may revise these Terms & Conditions from time to time.
                Updated terms will be published on this page. Continued use of
                the website after changes are published indicates acceptance
                of the updated terms, to the extent permitted by applicable law.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                10. Applicable Law
              </h2>
              <p>
                These terms are intended to be interpreted in accordance with
                applicable laws and regulations. Any legal matters will be
                handled by the appropriate competent authorities.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                11. Contact Information
              </h2>
              <p>
                For questions about these Terms & Conditions, please contact
                Eagle&apos;s Height Institute for Science & Advanced Technology:
              </p>
              <div className="mt-3 rounded-xl bg-white p-4 sm:p-5">
                <p><strong className="text-[#0B2345]">Address:</strong> Gurei South Block (2), Along Red Cross Road, Afri-sale, Juba, South Sudan.</p>
                <p className="mt-2">
                  <strong className="text-[#0B2345]">Phone:</strong>{" "}
                  <a href="tel:+211911967874" className="hover:text-[#C28D20]">
                    +211 911 967 874
                  </a>
                </p>
                <p className="mt-2">
                  <strong className="text-[#0B2345]">Email:</strong>{" "}
                  <a href="mailto:contact@eagleheighttech.com" className="break-all hover:text-[#C28D20]">
                    contact@eagleheighttech.com
                  </a>
                </p>
              </div>
            </section>
          </div>

          <div className="mt-10 border-t border-gray-200 pt-6">
            <Link
              href="/"
              className="text-sm font-semibold text-[#0B2345] transition hover:text-[#C28D20]"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Terms;
