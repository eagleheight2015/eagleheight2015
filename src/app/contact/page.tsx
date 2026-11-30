
import Link from "next/link";
import { Icon } from "@iconify/react";

const MAP_LINK = "https://share.google/euphqrvx4MCZr3eB8";

type ContactDetail = {
  text: string;
  href?: string;
};

type ContactItem = {
  icon: string;
  title: string;
  details: ContactDetail[];
};

const contactDetails: ContactItem[] = [
  {
    icon: "solar:phone-linear",
    title: "Call Us",
    details: [{ text: "+211 911 967 874", href: "tel:+211911967874" }],
  },
  {
    icon: "solar:letter-linear",
    title: "Email Us",
    details: [
      {
        text: "contact@eagleheighttech.com",
        href: "mailto:contact@eagleheighttech.com",
      },
    ],
  },
  {
    icon: "solar:map-point-linear",
    title: "Visit Us",
    details: [
      {
        text: "Gurei South Block (2), Along Red Cross Road, Afri-sale, Juba, South Sudan.",
      },
    ],
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <section className="bg-[#0B2345] px-4 py-8 text-white sm:py-10">
        <div className="container mx-auto max-w-6xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#DDA72D]">
            Get in Touch
          </p>
          <h1 className="text-2xl font-bold sm:text-4xl">Contact Us</h1>
          <p className="mt-2 max-w-2xl text-sm text-gray-300">
            Have questions about our programmes or admissions? We are ready to
            assist you.
          </p>
        </div>
      </section>

      <section className="px-4 py-6 sm:py-8">
        <div className="container mx-auto grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contactDetails.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:border-[#DDA72D]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B2345]">
                <Icon icon={item.icon} className="text-xl text-[#DDA72D]" />
              </div>
              <h2 className="mt-3 text-base font-bold text-[#0B2345]">
                {item.title}
              </h2>
              <div className="mt-1">
                {item.details.map((detail) =>
                  detail.href ? (
                    <a
                      key={detail.text}
                      href={detail.href}
                      className="break-words text-xs leading-5 text-gray-600 hover:text-[#C28D20]"
                    >
                      {detail.text}
                    </a>
                  ) : (
                    <p
                      key={detail.text}
                      className="text-xs leading-5 text-gray-600"
                    >
                      {detail.text}
                    </p>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-7">
        <div className="container mx-auto grid max-w-6xl gap-4 lg:grid-cols-2">
          <div className="rounded-lg bg-[#0B2345] p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-[#DDA72D]">
              We Are Here to Help
            </p>
            <h2 className="mt-2 text-xl font-bold">
              Let&apos;s Talk About Your Future
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-300">
              Contact our team for information about courses and admissions.
            </p>
            <a
              href="https://wa.me/211922436922"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#DDA72D] px-4 py-2 text-xs font-bold text-[#0B2345] hover:bg-[#C28D20]"
            >
              <Icon icon="logos:whatsapp-icon" className="text-base" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <Icon
              icon="solar:graduation-cap-linear"
              className="text-3xl text-[#C28D20]"
            />
            <h2 className="mt-2 text-xl font-bold text-[#0B2345]">
              Ready to Join Us?
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Explore our programmes and take the first step towards developing
              your skills.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/courses"
                className="rounded-md bg-[#0B2345] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153A68]"
              >
                Explore Courses
              </Link>
              <Link
                href="/admissions"
                className="rounded-md border border-[#0B2345] px-4 py-2 text-xs font-semibold text-[#0B2345] hover:bg-gray-50"
              >
                Apply for Admission
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-8">
        <div className="container mx-auto max-w-6xl overflow-hidden rounded-lg border border-gray-200 bg-white">
          <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#0B2345]">
                Find Our Institute
              </h2>
              <p className="mt-1 text-xs text-gray-600">
                Gurei South Block (2), Along Red Cross Road, Afri-sale, Juba,
                South Sudan.
              </p>
            </div>
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0B2345] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153A68]"
            >
              <Icon
                icon="solar:map-point-bold"
                className="text-base text-[#DDA72D]"
              />
              Open Google Maps
            </a>
          </div>

          <div className="relative h-[220px] bg-[#F8FAFC] sm:h-[300px]">
            <iframe
              title="Eagle's Height Institute location"
              src="https://maps.google.com/maps?q=Gurei%20South%20Block%202%2C%20Juba%2C%20South%20Sudan&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <div className="border-t border-gray-100 px-4 py-3">
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#0B2345] hover:text-[#C28D20]"
            >
              View exact location on Google Maps →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
