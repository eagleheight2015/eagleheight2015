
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
    description: "Develop useful skills through practical training and guided learning.",
  },
  {
    icon: "solar:users-group-rounded-linear",
    title: "Supportive Environment",
    description: "Learn in an environment that encourages growth and confidence.",
  },
  {
    icon: "solar:graduation-cap-linear",
    title: "Skill Development",
    description: "Build knowledge and abilities that support your future ambitions.",
  },
  {
    icon: "solar:book-open-linear",
    title: "Quality Education",
    description: "Access learning programmes designed to develop your potential.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#0B2345] px-4 py-14 text-white sm:py-20">
        <div className="container mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA72D] sm:text-sm">
            Eagle&apos;s Height Institute
          </p>

          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Empowering Minds Through Education and Skills
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Discover an institution committed to learning, practical skills
            and personal development. We help learners build the knowledge
            and confidence to move forward.
          </p>

          <Link
            href="/courses"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#DDA72D] px-5 py-3 text-sm font-semibold text-[#0B2345] transition hover:bg-[#C28D20]"
          >
            Explore Our Courses
            <Icon icon="solar:arrow-right-linear" className="text-lg" />
          </Link>
        </div>
      </section>

      {/* About the institute */}
      <section className="px-4 py-12 sm:py-16">
        <div className="container mx-auto grid max-w-6xl items-center gap-9 md:grid-cols-2 md:gap-14">
          <div className="relative overflow-hidden rounded-xl bg-[#F8FAFC] p-5 sm:p-8">
            <div className="relative flex min-h-64 items-center justify-center sm:min-h-80">
              <Image
                src="/images/logo.png"
                alt="Eagle's Height Institute logo"
                width={300}
                height={300}
                className="h-40 w-40 object-contain sm:h-56 sm:w-56"
              />
            </div>
            <div className="border-t border-gray-200 pt-4 text-center">
              <p className="text-sm font-bold tracking-wide text-[#0B2345]">
                EAGLE&apos;S HEIGHT INSTITUTE
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Science & Advanced Technology
              </p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#C28D20]">
              Who We Are
            </p>

            <h2 className="text-2xl font-bold leading-tight text-[#0B2345] sm:text-4xl">
              About Eagle&apos;s Height Institute
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
              Eagle&apos;s Height Institute for Science & Advanced Technology
              is an educational institution based in Juba, South Sudan.
              We provide learning programmes in computer skills, languages,
              academic coaching, creative skills and professional studies.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Our aim is to help learners improve their knowledge, develop
              practical abilities and prepare for opportunities in education,
              employment and everyday life.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0B2345] transition hover:text-[#C28D20]"
            >
              Get in Touch
              <Icon icon="solar:arrow-right-linear" className="text-lg" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission, vision and values */}
      <section className="bg-[#F8FAFC] px-4 py-12 sm:py-16">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#C28D20]">
              What Guides Us
            </p>
            <h2 className="text-2xl font-bold text-[#0B2345] sm:text-4xl">
              Our Mission, Vision & Values
            </h2>
            <p className="mt-3 text-sm text-gray-600 sm:text-base">
              The principles behind our commitment to education and development.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-[#DDA72D] hover:shadow-md sm:p-7"
              >
                <Icon
                  icon={item.icon}
                  className="text-4xl text-[#C28D20]"
                />
                <h3 className="mt-4 text-lg font-bold text-[#0B2345]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="px-4 py-12 sm:py-16">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-9 max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#C28D20]">
              Why Learn With Us
            </p>
            <h2 className="text-2xl font-bold text-[#0B2345] sm:text-4xl">
              Building Skills for a Better Future
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              We focus on helping learners gain useful knowledge and develop
              abilities they can apply in real life.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-[#DDA72D] hover:shadow-md"
              >
                <Icon
                  icon={item.icon}
                  className="text-3xl text-[#C28D20]"
                />
                <h3 className="mt-4 text-base font-bold text-[#0B2345]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-4 pb-12 sm:pb-16">
        <div className="container mx-auto max-w-6xl rounded-xl bg-[#0B2345] px-5 py-9 text-center text-white sm:px-10 sm:py-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Your Learning Journey Starts Here
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-300">
            Explore our programmes or contact us to learn more about joining
            Eagle&apos;s Height Institute.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/courses"
              className="rounded-md bg-[#DDA72D] px-6 py-3 text-sm font-bold text-[#0B2345] transition hover:bg-[#C28D20]"
            >
              View Courses
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
