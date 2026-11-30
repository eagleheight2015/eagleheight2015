
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const courses = [
  { name: "Basic Computer", fee: "400,000 SSP", duration: "2 Months" },
  { name: "Advance Computer", fee: "600,000 SSP", duration: "Not specified" },
  { name: "Basic English", fee: "400,000 SSP", duration: "Not specified" },
  { name: "Advance English", fee: "600,000 SSP", duration: "Not specified" },
  { name: "Basic Arabic Language", fee: "400,000 SSP", duration: "Not specified" },
  { name: "Advance Arabic Language", fee: "500,000 SSP", duration: "Not specified" },
  { name: "Coaching P1–P8", fee: "350,000 SSP", duration: "Not specified" },
  { name: "Coaching S1–S4", fee: "400,000 SSP", duration: "Not specified" },
  { name: "Audio Editing", fee: "500,000 SSP", duration: "Not specified" },
  { name: "Basic & Financial Accounting", fee: "600,000 SSP", duration: "3 Months" },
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

  const [courseFromLink, setCourseFromLink] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Automatically select the course passed from the Courses page.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedCourse = params.get("course");

    if (!selectedCourse) return;

    const matchedCourse = courses.find(
      (course) =>
        course.name.toLowerCase() === selectedCourse.trim().toLowerCase()
    );

    if (matchedCourse) {
      setForm((previous) => ({
        ...previous,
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
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const courseDetails = selectedCourse
      ? `Course: ${selectedCourse.name}
Course Fee: ${selectedCourse.fee}
Course Duration: ${selectedCourse.duration}`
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
    `;

    const whatsappUrl = `https://wa.me/211922436922?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const inputClass =
    "mt-2 w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-[#0B2345] outline-none transition focus:border-[#C28D20] focus:ring-2 focus:ring-[#DDA72D]/20";

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* Hero */}
      <section className="bg-[#0B2345] px-4 py-8 text-white sm:py-10">
        <div className="container mx-auto max-w-6xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA72D]">
            Join Our Institute
          </p>

          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Admissions
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-300">
            Take the next step towards your future. Apply for your preferred
            programme at Eagle&apos;s Height Institute for Science & Advanced
            Technology.
          </p>
        </div>
      </section>

      {/* Admission Form */}
      <section className="px-4 py-7 sm:py-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:gap-8">
            {/* Form */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C28D20]">
                  Application Form
                </p>

                <h2 className="mt-2 text-2xl font-bold text-[#0B2345]">
                  Student Registration
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Enter your personal information to apply for admission.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Selected Course Details */}
                <div>
                  <label className="text-sm font-semibold text-[#0B2345]">
                    Selected Programme *
                  </label>

                  {courseFromLink && selectedCourse ? (
                    <div className="mt-2 rounded-lg border border-[#DDA72D]/50 bg-[#DDA72D]/10 p-4">
                      <div className="flex items-center gap-2">
                        <Icon
                          icon="solar:check-circle-bold"
                          className="text-xl text-[#C28D20]"
                        />
                        <p className="font-bold text-[#0B2345]">
                          {selectedCourse.name}
                        </p>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs text-gray-500">Course Fee</p>
                          <p className="mt-1 text-sm font-semibold text-[#0B2345]">
                            {selectedCourse.fee}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">Duration</p>
                          <p className="mt-1 text-sm font-semibold text-[#0B2345]">
                            {selectedCourse.duration}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-xs text-gray-500">
                        This programme was selected from the Courses page.
                      </p>
                    </div>
                  ) : (
                    <select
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
                            {selectedCourse.duration}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Full Name */}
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

                {/* Phone and Email */}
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

                {/* Gender and Education */}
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

                {/* Residential Area */}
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

                {/* Additional Information */}
                <div>
                  <label className="text-sm font-semibold text-[#0B2345]">
                    Additional Information
                  </label>
                  <textarea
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
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0B2345] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#153A68]"
                >
                  Submit Application via WhatsApp
                  <Icon
                    icon="solar:arrow-right-linear"
                    className="text-lg text-[#DDA72D]"
                  />
                </button>

                {submitted && (
                  <p className="text-center text-xs text-green-700">
                    WhatsApp should open with your application details. Send
                    the prepared message there to complete your submission.
                  </p>
                )}

                <p className="text-center text-xs leading-relaxed text-gray-400">
                  Your application will be shared with our admissions team
                  through WhatsApp when you send the prepared message.
                </p>
              </form>
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              <div className="rounded-xl bg-[#0B2345] p-6 text-white">
                <Icon
                  icon="solar:graduation-cap-linear"
                  className="text-4xl text-[#DDA72D]"
                />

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
                    <Icon
                      icon="solar:phone-linear"
                      className="mt-1 text-xl text-[#C28D20]"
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
                      className="mt-1 text-xl text-[#C28D20]"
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
                      className="mt-1 text-xl text-[#C28D20]"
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
