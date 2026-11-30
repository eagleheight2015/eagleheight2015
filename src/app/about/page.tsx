
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

const values = [
  {
    icon: "solar:target-linear",
    title: "Our Mission",
    description:
      "To provide quality education and practical skills that empower individuals to achieve their personal and professional goals.",
  },
  {
    icon: "solar:eye-linear",
    title: "Our Vision",
    description:
      "To become a leading institution in science, technology and advanced education, creating opportunities for future generations.",
  },
  {
    icon: "solar:heart-linear",
    title: "Our Values",
    description:
      "We believe in quality education, integrity, practical learning, discipline and continuous improvement.",
  },
];

const strengths = [
  {
    icon: "solar:laptop-minimalistic-linear",
    title: "Practical Learning",
    description:
      "Develop useful skills through practical training and guided learning.",
  },
  {
    icon: "solar:users-group-rounded-linear",
    title: "Supportive Environment",
    description:
      "Learn in an environment that encourages growth and confidence.",
  },
{
  icon: "solar:star-linear",
  title: "Skill Development",
  description: "Build knowledge and abilities that support your future ambitions.",
},
{
  icon: "solar:book-2-linear",
  title: "Quality Education",
  description: "Access learning programmes designed to develop your potential.",
},
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B2345] px-4 py-9 text-white sm:py-14 lg:py-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-[#DDA72D]/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DDA72D] sm:text-xs">
            Eagle&apos;s Height Institute
          </p>

          <h1 className="max-w-3xl text-left text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Empowering Minds Through{" "}
            <span className="text-[#DDA72D]">
              Education &amp; Skills
            </span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-300 sm:mt-4 sm:text-base">
            Discover an institution committed to learning, practical skills
            and personal development. We help learners build knowledge and
            confidence for the future.
          </p>

          <Link
            href="/courses"
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#DDA72D] px-5 py-2.5 text-xs font-bold text-[#0B2345] transition hover:bg-[#C28D20] sm:text-sm"
          >
            Explore Our Courses
            <Icon icon="solar:arrow-right-linear" className="text-base" />
          </Link>
        </div>
      </section>

      {/* About the Institute */}
      <section className="px-4 py-7 sm:py-12">
        <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-2 md:gap-10">
          <div className="relative overflow-hidden rounded-xl border border-gray-100 bg-[#F8FAFC] p-4 sm:p-6">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#DDA72D]/10 blur-2xl" />

            <div className="relative flex min-h-44 items-center justify-center sm:min-h-64">
              <Image
                src="/images/logo.png"
                alt="Eagle's Height Institute logo"
                width={300}
                height={300}
                className="h-36 w-36 object-contain sm:h-48 sm:w-48"
              />
            </div>

            <div className="relative border-t border-gray-200 pt-3 text-center">
              <p className="text-xs font-extrabold tracking-wider text-[#0B2345] sm:text-sm">
                EAGLE&apos;S HEIGHT INSTITUTE
              </p>
              <p className="mt-1 text-[11px] text-gray-500">
                Science & Advanced Technology
              </p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-[#C28D20]">
              Who We Are
            </p>

            <h2 className="text-2xl font-extrabold leading-tight text-[#0B2345] sm:text-3xl lg:text-4xl">
              About Eagle&apos;s Height Institute
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Eagle&apos;s Height Institute for Science & Advanced Technology
              is an educational institution based in Juba, South Sudan. We
              provide learning programmes in computer skills, languages,
              academic coaching, creative skills and professional studies.
            </p>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Our aim is to help learners improve their knowledge, develop
              practical abilities and prepare for opportunities in education,
              employment and everyday life.
            </p>

            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#0B2345] transition hover:text-[#C28D20] sm:text-sm"
            >
              Get in Touch
              <Icon icon="solar:arrow-right-linear" className="text-base" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission, Vision and Values */}
      <section className="bg-[#F8FAFC] px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-6 max-w-xl text-center sm:mb-8">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-[#C28D20]">
              What Guides Us
            </p>

            <h2 className="text-2xl font-extrabold text-[#0B2345] sm:text-3xl">
              Our Mission, Vision & Values
            </h2>

            <p className="mt-2 text-xs leading-5 text-gray-600 sm:text-sm">
              The principles behind our commitment to education and development.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((item, index) => (
              <div
                key={item.title}
                className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#DDA72D] hover:shadow-md sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2345]">
                    <Icon
                      icon={item.icon}
                      className="text-xl text-[#DDA72D]"
                    />
                  </div>

                  <span className="text-xs font-bold text-gray-300">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-[#0B2345]">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-gray-600 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 max-w-xl">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-[#C28D20]">
              Why Learn With Us
            </p>

            <h2 className="text-2xl font-extrabold text-[#0B2345] sm:text-3xl">
              Building Skills for a Better Future
            </h2>

            <p className="mt-2 text-xs leading-5 text-gray-600 sm:text-sm">
              We help learners gain useful knowledge and develop abilities
              they can apply in real life.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {strengths.map((item) => (
              <div
                key={item.title}
                className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-3 transition duration-300 hover:-translate-y-1 hover:border-[#DDA72D] hover:shadow-md sm:p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC]">
                  <Icon
                    icon={item.icon}
                    className="text-xl text-[#C28D20]"
                  />
                </div>

                <h3 className="mt-3 text-xs font-bold leading-5 text-[#0B2345] sm:text-sm">
                  {item.title}
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-gray-600 sm:text-xs sm:leading-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 pb-8 sm:pb-12">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-xl bg-[#0B2345] px-5 py-7 text-center text-white sm:px-8 sm:py-10">
          <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full border-[25px] border-white/5" />

          <div className="relative">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#DDA72D]">
              Take the Next Step 
            </p>

            <h2 className="relative z-10 text-xl font-extrabold leading-tight !text-white sm:text-2xl lg:text-3xl">
              Your Learning Journey Starts Here
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-6 text-gray-300 sm:text-sm">
              Explore our programmes or contact us to learn more about joining
              Eagle&apos;s Height Institute.
            </p>

            <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
              <Link
                href="/courses"
                className="rounded-md bg-[#DDA72D] px-5 py-2.5 text-xs font-bold text-[#0B2345] transition hover:bg-[#C28D20] sm:text-sm"
              >
                View Courses
              </Link>

              <Link
                href="/contact"
                className="rounded-md border border-white/30 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
