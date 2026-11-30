
import Link from "next/link";

const PrivacyPolicy = () => {
  return (
    <main className="bg-[#F8FAFC] py-10 sm:py-14 lg:py-16">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 border-b border-gray-200 pb-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#C28D20]">
              Eagle&apos;s Height Institute
            </p>
            <h1 className="text-2xl font-bold text-[#0B2345] sm:text-3xl lg:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm leading-6 text-gray-500">
              Your privacy matters to us. This policy explains how we handle
              information when you visit our website or contact our institute.
            </p>
          </div>

          <div className="space-y-7 text-sm leading-7 text-gray-600 sm:text-base">
            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                1. Introduction
              </h2>
              <p>
                Eagle&apos;s Height Institute for Science & Advanced Technology
                respects your privacy and is committed to protecting the
                personal information you share with us through our website and
                communication channels.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                2. Information We May Collect
              </h2>
              <p>
                When you contact us, enquire about our programmes, or apply for
                admission, we may receive information such as:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Your name and contact details.</li>
                <li>Your email address and phone number.</li>
                <li>Information you provide in an admission application.</li>
                <li>Your questions, messages, and enquiries.</li>
              </ul>
              <p className="mt-3">
                Our website may also process basic technical information needed
                to display and operate the website.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                3. How We Use Your Information
              </h2>
              <p>Information provided to us may be used to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Respond to questions and enquiries.</li>
                <li>Process and communicate about admission applications.</li>
                <li>Provide information about courses and programmes.</li>
                <li>Communicate important institute updates.</li>
                <li>Improve our website and services.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                4. Sharing of Information
              </h2>
              <p>
                We do not sell your personal information. We may share
                information when necessary to operate our services, comply with
                applicable legal requirements, or protect the rights and safety
                of the institute and others.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                5. Data Security
              </h2>
              <p>
                We take reasonable steps to protect information shared with us
                from unauthorized access, loss, misuse, or disclosure. However,
                no method of transmitting or storing information online can be
                guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                6. Cookies and Website Technologies
              </h2>
              <p>
                Our website or its hosting and technical services may use
                cookies or similar technologies where necessary for website
                functionality, security, or performance. You can manage cookie
                settings through your browser.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                7. External Links
              </h2>
              <p>
                Our website may contain links to external websites. We are not
                responsible for the privacy practices or content of those
                websites. Please review their privacy policies separately.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                8. Your Privacy Choices
              </h2>
              <p>
                You may contact us to ask about personal information you have
                provided, request a correction, or raise a privacy concern.
                Requests will be handled in accordance with applicable
                requirements.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                9. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy when our practices or
                requirements change. Any updated version will be published on
                this page.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-semibold text-[#0B2345]">
                10. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, please contact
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

export default PrivacyPolicy;
