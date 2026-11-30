
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const courses = [
  { name: "Basic Computer", fee: "400,000 SSP", duration: "2 Months" },
  { name: "Advance Computer", fee: "600,000 SSP", duration: "" },
  { name: "Basic English", fee: "400,000 SSP", duration: "" },
  { name: "Advance English", fee: "600,000 SSP", duration: "" },
  { name: "Basic Arabic Language", fee: "400,000 SSP", duration: "" },
  { name: "Advance Arabic Language", fee: "500,000 SSP", duration: "" },
  { name: "Coaching P1–P8", fee: "350,000 SSP", duration: "" },
  { name: "Coaching S1–S4", fee: "400,000 SSP", duration: "" },
  { name: "Audio Editing", fee: "500,000 SSP", duration: "" },
  {
    name: "Basic & Financial Accounting",
    fee: "600,000 SSP",
    duration: "3 Months",
  },
];

type AdmissionForm = {
  fullName: string;
  phone: string;
  email: string;
  gender: string;
  course: string;
  education: string;
  address: string;
  message: string;
};

export default function AdmissionsPage() {
  const [form, setForm] = useState<AdmissionForm>({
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
  const [courseFromLink, setCourseFromLink] = useState(false);

  // Automatically load the selected course from the Courses page.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedCourse = params.get("course");

    if (!selectedCourse) return;

    const matchedCourse = courses.find(
      (course) =>
        course.name.toLowerCase() === selectedCourse.trim().toLowerCase()
    );

    if (matchedCourse) {
      setForm((current) => ({
        ...current,
        course: matchedCourse.name,
      }));
      setCourseFromLink(true);
    }
  }, []);

  const selectedCourse = courses.find(
    (course) => course.name === form.course
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const courseDetails = selectedCourse
      ? `Course: ${selectedCourse.name}
Course Fee: ${selectedCourse.fee}
Course Duration: ${selectedCourse.duration || "To be confirmed"}`
      : `Course: ${form.course}`;

    const message = `
NEW ADMISSION APPLICATION

Full Name: ${form.fullName}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Gender: ${form.gender}
${courseDetails}
Education: ${form.education || "Not provided"}
Residential Area: ${form.address}
Additional Information: ${form.message || "None"}
    `.trim();

    const whatsappUrl = `https://wa.me/211911967874?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#0B2345] outline-none transition placeholder:text-gray-400 focus:border-[#C28D20] focus:ring-2 focus:ring-[#DDA72D]/20";

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* Compact heading */}
      <section className="bg-[#0B2345] px-4 py-8 text-white sm:py-10 lg:py-12">
        <div className="container mx-auto max-w-6xl">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DDA72D] sm:text-xs">
            Join Our Institute
          </p>

          <h1 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Admissions
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-300">
            Complete your application and take the next step towards your
            future at Eagle&apos;s Height Institute for Science & Advanced
            Technology.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-xs text-gray-300 sm:text-sm">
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
      <section className="px-4 py-7 sm:py-9 lg:py-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:gap-8">
            {/* Form */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#C28D20]">
                  Application Form
                </p>

                <h2 className="mt-2 text-xl font-bold text-[#0B2345] sm:text-2xl">
                  Student Registration
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Your selected programme is already filled in. Please provide
                  your personal details below.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Selected course details */}
                <div>
                  <label
                    htmlFor="course"
                    className="text-sm font-semibold text-[#0B2345]"
                  >
                    Selected Programme *
                  </label>

                  {courseFromLink && selectedCourse ? (
                    <div className="mt-2 rounded-lg border border-[#DDA72D]/40 bg-[#DDA72D]/10 px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Icon
                          icon="solar:book-bookmark-linear"
                          className="shrink-0 text-xl text-[#C28D20]"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#0B2345]">
                            {selectedCourse.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-gray-500">
                            Automatically selected from your chosen course.
                          </p>
                        </div>

                        <Icon
                          icon="solar:check-circle-bold"
                          className="shrink-0 text-xl text-green-600"
                        />
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#DDA72D]/30 pt-3">
                        <div>
                          <p className="text-xs text-gray-500">Course Fee</p>
                          <p className="mt-1 text-sm font-bold text-[#0B2345]">
                            {selectedCourse.fee}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">Duration</p>
                          <p className="mt-1 text-sm font-bold text-[#0B2345]">
                            {selectedCourse.duration || "To be confirmed"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <select
                      id="course"
                      name="course"
                      value={form.course}
                      onChange={handleChange}
                      className={inputClass}
                      required
                    >
                      <option value="">Choose your preferred programme</option>
                      {courses.map((course) => (
                        <option key={course.name} value={course.name}>
                          {course.name}
                        </option>
                      ))}
                    </select>
                  )}

                  {!courseFromLink && selectedCourse && (
                    <div className="mt-3 rounded-lg bg-gray-50 p-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs text-gray-500">Course Fee</p>
                          <p className="mt-1 text-sm font-semibold text-[#0B2345]">
                            {selectedCourse.fee}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">Duration</p>
                          <p className="mt-1 text-sm font-semibold text-[#0B2345]">
                            {selectedCourse.duration || "To be confirmed"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-bold text-[#0B2345]">
                    Personal Information
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Please enter your details accurately.
                  </p>
                </div>

                {/* Full name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="text-sm font-semibold text-[#0B2345]"
                  >
                    Full Name *
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                    required
                  />
                </div>

                {/* Phone and email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="text-sm font-semibold text-[#0B2345]"
                    >
                      Phone Number *
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+211 ..."
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="text-sm font-semibold text-[#0B2345]"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Gender and education */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="gender"
                      className="text-sm font-semibold text-[#0B2345]"
                    >
                      Gender *
                    </label>

                    <select
                      id="gender"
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
                    <label
                      htmlFor="education"
                      className="text-sm font-semibold text-[#0B2345]"
                    >
                      Education Level
                    </label>

                    <select
                      id="education"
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

                {/* Residential area */}
                <div>
                  <label
                    htmlFor="address"
                    className="text-sm font-semibold text-[#0B2345]"
                  >
                    Residential Area *
                  </label>

                  <input
                    id="address"
                    name="address"
                    type="text"
                    autoComplete="address-level2"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Enter your area or location"
                    className={inputClass}
                    required
                  />
                </div>

                {/* Additional information */}
                <div>
                  <label
                    htmlFor="message"
                    className="text-sm font-semibold text-[#0B2345]"
                  >
                    Additional Information
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Any questions or additional information..."
                    rows={3}
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B2345] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#153A68]"
                >
                  Submit Application via WhatsApp
                  <Icon
                    icon="solar:arrow-right-linear"
                    className="text-lg text-[#DDA72D]"
                  />
                </button>

                {submitted && (
                  <p className="rounded-lg bg-green-50 px-3 py-3 text-center text-xs leading-relaxed text-green-700">
                    WhatsApp should open with your application details. Please
                    send the prepared message there to complete your submission.
                  </p>
                )}

                <p className="text-center text-xs leading-relaxed text-gray-400">
                  Your application details will be shared with our admissions
                  team through WhatsApp when you send the prepared message.
                </p>
              </form>
            </div>

            {/* Information sidebar */}
            <aside className="space-y-4">
              <div className="rounded-xl bg-[#0B2345] p-5 text-white sm:p-6">
                <Icon
                  icon="solar:graduation-cap-linear"
                  className="text-3xl text-[#DDA72D]"
                />

                <h3 className="mt-3 text-lg font-bold text-white">
                  Start Your Journey
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-300">
                  Choose a programme that matches your interests and goals.
                  Our team can help you with the next steps.
                </p>

                <Link
                  href="/courses"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#DDA72D] hover:underline"
                >
                  View All Courses
                  <Icon icon="solar:arrow-right-linear" />
                </Link>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                <h3 className="text-base font-bold text-[#0B2345]">
                  Contact Admissions
                </h3>

                <div className="mt-4 space-y-4">
                  <div className="flex gap-3">
                    <Icon
                      icon="solar:phone-linear"
                      className="mt-1 shrink-0 text-xl text-[#C28D20]"
                    />
                    <div>
                      <p className="text-xs text-gray-500">Phone</p>
                      <p className="mt-1 text-sm font-semibold text-[#0B2345]">
                        +211 911 967 874
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Icon
                      icon="solar:letter-linear"
                      className="mt-1 shrink-0 text-xl text-[#C28D20]"
                    />
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="mt-1 break-all text-sm font-semibold text-[#0B2345]">
                        contact@eagleheighttech.com
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Icon
                      icon="solar:map-point-linear"
                      className="mt-1 shrink-0 text-xl text-[#C28D20]"
                    />
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="mt-1 text-sm font-semibold leading-6 text-[#0B2345]">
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
                  href="https://wa.me/211911967874"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#0B2345] hover:underline"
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
