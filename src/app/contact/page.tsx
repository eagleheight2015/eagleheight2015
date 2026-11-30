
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
    details: [
      { text: "+211 922 436 922", href: "tel:+211922436922" },
      { text: "+211 914 841 385", href: "tel:+211914841385" },
    ],
  },
  {
    icon: "solar:letter-linear",
    title: "Email Us",
    details: [
      {
        text: "eagleheight2015@gmail.com",
        href: "mailto:eagleheight2015@gmail.com",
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
      {/* Hero */}
      <section className="bg-[#0B2345] px-4 py-14 text-white sm:py-20">
        <div className="container mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA72D] sm:text-sm">
            Get in Touch
          </p>

          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Have a question about our programmes or admissions?
            We are ready to assist you. Get in touch with Eagle&apos;s
            Height Institute.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="px-4 py-10 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {contactDetails.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-[#DDA72D] hover:shadow-md sm:p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B2345]">
                  <Icon icon={item.icon} className="text-2xl text-[#DDA72D]" />
                </div>

                <h2 className="mt-5 text-lg font-bold text-[#0B2345]">
                  {item.title}
                </h2>

                <div className="mt-3 space-y-2">
                  {item.details.map((detail) => (
                    <div key={detail.text}>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="break-words text-sm leading-6 text-gray-600 transition hover:text-[#C28D20]"
                        >
                          {detail.text}
                        </a>
                      ) : (
                        <p className="text-sm leading-6 text-gray-600">
                          {detail.text}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact actions */}
      <section className="px-4 pb-12 sm:pb-16">
        <div className="container mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <div className="rounded-xl bg-[#0B2345] p-6 text-white sm:p-9">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DDA72D]">
              We Are Here to Help
            </p>

            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Let&apos;s Talk About Your Future
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-300">
              Whether you need information about courses, admission
              requirements or our learning programmes, contact our team.
              We will be happy to assist.
            </p>

            <a
              href="https://wa.me/211922436922"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#DDA72D] px-5 py-3 text-sm font-bold text-[#0B2345] transition hover:bg-[#C28D20]"
            >
              <Icon icon="logos:whatsapp-icon" className="text-lg" />
              Chat With Us on WhatsApp
            </a>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-9">
            <Icon
              icon="solar:graduation-cap-linear"
              className="text-4xl text-[#C28D20]"
            />

            <h2 className="mt-4 text-2xl font-bold text-[#0B2345] sm:text-3xl">
              Ready to Join Us?
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              Explore our available programmes and take the first step
              towards developing your knowledge and practical skills.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/courses"
                className="rounded-md bg-[#0B2345] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#153A68]"
              >
                Explore Courses
              </Link>

              <Link
                href="/admissions"
                className="rounded-md border border-[#0B2345] px-5 py-3 text-center text-sm font-semibold text-[#0B2345] transition hover:bg-[#F8FAFC]"
              >
                Apply for Admission
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Exact supplied Google Maps location */}
      <section className="px-4 pb-14">
        <div className="container mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-7">
              <div>
                <h2 className="text-xl font-bold text-[#0B2345]">
                  Find Our Institute
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                  Gurei South Block (2), Along Red Cross Road,
                  Afri-sale, Juba, South Sudan.
                </p>
              </div>

              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#0B2345] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#153A68]"
              >
                <Icon icon="solar:map-point-bold" className="text-lg text-[#DDA72D]" />
                Open Google Maps
              </a>
            </div>

            <div className="relative h-[280px] bg-[#F8FAFC] sm:h-[380px]">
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

            <div className="border-t border-gray-100 px-5 py-4">
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#0B2345] hover:text-[#C28D20]"
              >
                View the exact shared location on Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
