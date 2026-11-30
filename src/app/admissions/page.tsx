
"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const courses = [
  "Basic Computer",
  "Advance Computer",
  "Basic English",
  "Advance English",
  "Basic Arabic Language",
  "Advance Arabic Language",
  "Coaching P1–P8",
  "Coaching S1–S4",
  "Audio Editing",
  "Basic & Financial Accounting",
];

export default function AdmissionsPage() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    gender: "",
    course: "",
    education: "",
    address: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `
NEW ADMISSION APPLICATION

Full Name: ${form.fullName}
Phone: ${form.phone}
Email: ${form.email}
Gender: ${form.gender}
Course: ${form.course}
Education: ${form.education}
Address: ${form.address}
Additional Information: ${form.message}
    `;

    const whatsappUrl = `https://wa.me/211922436922?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const inputClass =
    "mt-2 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-[#0B2345] outline-none transition focus:border-[#C28D20] focus:ring-2 focus:ring-[#DDA72D]/20";

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* Hero */}
      <section className="bg-[#0B2345] px-4 py-12 text-white sm:py-16">
        <div className="container mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA72D]">
            Join Our Institute
          </p>

          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            Admissions
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Take the next step towards your future. Apply for your preferred
            programme at Eagle&apos;s Height Institute for Science & Advanced
            Technology.
          </p>

          <div className="mt-6 flex flex-wrap gap-5 text-xs text-gray-300 sm:text-sm">
            <span className="flex items-center gap-2">
              <Icon icon="solar:book-open-linear" className="text-lg text-[#DDA72D]" />
              Multiple Programmes
            </span>
            <span className="flex items-center gap-2">
              <Icon icon="solar:map-point-linear" className="text-lg text-[#DDA72D]" />
              Juba, South Sudan
            </span>
          </div>
        </div>
      </section>

      {/* Admission form */}
      <section className="px-4 py-10 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-7 lg:grid-cols-[1fr_340px] lg:gap-10">
            {/* Form */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
              <div className="mb-7">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C28D20]">
                  Application Form
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#0B2345] sm:text-3xl">
                  Student Registration
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Complete the information below to apply for admission.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-semibold text-[#0B2345]">
                    Full Name *
                  </label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                    required
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-semibold text-[#0B2345]">
                      Phone Number *
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+211 ..."
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-[#0B2345]">
                      Email Address
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-semibold text-[#0B2345]">
                      Gender *
                    </label>
                    <select
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      className={inputClass}
                      required
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-[#0B2345]">
                      Education Level
                    </label>
                    <select
                      name="education"
                      value={form.education}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select education level</option>
                      <option value="Primary">Primary</option>
                      <option value="Secondary">Secondary</option>
                      <option value="Certificate">Certificate</option>
                      <option value="Diploma">Diploma</option>
                      <option value="Degree">Degree</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-[#0B2345]">
                    Select Programme *
                  </label>
                  <select
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="">Choose your preferred programme</option>
                    {courses.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-semibold text-[#0B2345]">
                    Residential Area *
                  </label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Enter your area or location"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-[#0B2345]">
                    Additional Information
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Any questions or additional information..."
                    rows={4}
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0B2345] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#153A68]"
                >
                  Submit Application via WhatsApp
                  <Icon icon="solar:arrow-right-linear" className="text-lg text-[#DDA72D]" />
                </button>

                {submitted && (
                  <p className="text-center text-xs text-green-700">
                    WhatsApp should open with your application details. Please
                    send the message there to complete your submission.
                  </p>
                )}

                <p className="text-center text-xs leading-relaxed text-gray-400">
                  Your application will be shared with our admissions team
                  through WhatsApp when you send the prepared message.
                </p>
              </form>
            </div>

            {/* Information sidebar */}
            <aside className="space-y-5">
              <div className="rounded-xl bg-[#0B2345] p-6 text-white">
                <Icon icon="solar:graduation-cap-linear" className="text-4xl text-[#DDA72D]" />

                <h3 className="mt-4 text-xl font-bold text-white">
                  Start Your Journey
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-300">
                  Choose a programme that matches your interests and goals.
                  Our team can help you with the next steps.
                </p>

                <Link
                  href="/courses"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#DDA72D] hover:underline"
                >
                  View All Courses
                  <Icon icon="solar:arrow-right-linear" />
                </Link>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-bold text-[#0B2345]">
                  Contact Admissions
                </h3>

                <div className="mt-5 space-y-5">
                  <div className="flex gap-3">
                    <Icon icon="solar:phone-linear" className="mt-1 text-xl text-[#C28D20]" />
                    <div>
                      <p className="text-xs text-gray-500">Phone</p>
                      <p className="mt-1 text-sm font-semibold text-[#0B2345]">
                        +211 922 436 922
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0B2345]">
                        +211 914 841 385
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Icon icon="solar:letter-linear" className="mt-1 text-xl text-[#C28D20]" />
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="mt-1 break-all text-sm font-semibold text-[#0B2345]">
                        eagleheight2015@gmail.com
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Icon icon="solar:map-point-linear" className="mt-1 text-xl text-[#C28D20]" />
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="mt-1 text-sm leading-6 font-semibold text-[#0B2345]">
                        Gurei South Block (2), Along Red Cross Road,
                        Afri-sale, Juba, South Sudan.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#DDA72D]/40 bg-[#DDA72D]/10 p-5">
                <p className="text-sm font-bold text-[#0B2345]">
                  Need assistance?
                </p>
                <p className="mt-2 text-xs leading-6 text-gray-600">
                  Contact our team if you need help selecting a programme
                  or completing your application.
                </p>
                <a
                  href="https://wa.me/211922436922"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0B2345] hover:underline"
                >
                  <Icon icon="logos:whatsapp-icon" className="text-lg" />
                  Chat on WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
