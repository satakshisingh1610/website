import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useContent } from "@/hooks/useContent";

// --- DYNAMIC DATA CONFIGURATION ---

const FORM_FIELDS = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    placeholder: "Enter Your name",
  },
  {
    label: "Company / Organization Name",
    name: "company",
    type: "text",
    placeholder: "Enter Your Company Name",
  },
  {
    label: "Work Email Address",
    name: "email",
    type: "email",
    placeholder: "Enter Your Work Email",
  },
  {
    label: "Phone Number",
    name: "phone",
    type: "tel",
    placeholder: "Enter Your Phone Number",
  },
];

const EMPLOYEE_RANGES = ["1-10", "11-50", "51-200", "201-500", "500+"];

const FAQS = [
  {
    question: "Is HR Nexus really free forever?",
    answer: null,
  },
  {
    question: "Will it work for a small team?",
    answer: null,
  },
  {
    question: "Is my business data safe?",
    answer: null,
  },
  {
    question: "What support do you offer?",
    answer: "Round-the-clock help in multiple Indian languages, plus a dedicated success manager to guide you through implementation and beyond.",
    highlight: true,
  },
];

export default function Support() {
  const { content } = useContent("support");
  
  // Debug logging
  console.log("[Support] 🔍 Content from DB:", content);
  
  const supportContent = content?.content || {};
  
  console.log("[Support] 📦 Using supportContent:", supportContent);

  const heroTitle =
    supportContent.heroTitle || "Let's make HR simple, together.";
  const heroDesc =
    supportContent.heroDesc ||
    "We're here to help you transform your HR processes — from attendance and payroll to compliance and analytics — into something truly effortless. Whether you have a question, need technical support, or just want to explore how HR Nexus can work for your team, our experts are ready to chat.";

  const formFields =
    Array.isArray(supportContent.form_fields) &&
    supportContent.form_fields.length > 0
      ? supportContent.form_fields
      : FORM_FIELDS;

  const employeeRanges =
    Array.isArray(supportContent.employeeRanges) &&
    supportContent.employeeRanges.length > 0
      ? supportContent.employeeRanges
      : EMPLOYEE_RANGES;

  const faqs =
    Array.isArray(supportContent.faqs) && supportContent.faqs.length > 0
      ? supportContent.faqs
      : FAQS;

  const ctaTitle =
    supportContent.cta_title || "Built for businesses that value people.";
  const ctaDescription =
    supportContent.cta_description ||
    "No complex setup, no hidden fees — just simple HR tools to help you focus on what matters: your team.";
  const ctaButtonText =
    supportContent.cta_button_text || "Its Free Lets get Started";

  return (
    <div className="min-h-screen bg-off-white overflow-x-hidden">
      <Header />

      {/* Hero & Contact Form Section */}
      <section className="w-full px-6 md:px-16 lg:px-24 py-16 lg:py-24 flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
        
        {/* Left Side: Text Content */}
        <div className="flex flex-col items-start gap-6 lg:gap-8 flex-1">
          <h1 className="text-black font-outfit text-3xl sm:text-4xl lg:text-6xl font-medium leading-tight tracking-tight">
            {heroTitle}
          </h1>
          <p className="w-full max-w-[674px] text-neutral-500 font-jakarta text-base sm:text-lg lg:text-xl font-normal leading-7 lg:leading-9">
            {heroDesc}
          </p>
        </div>

        {/* Right Side: Form Card */}
        <div className="w-full lg:max-w-[548px] bg-white p-8 md:p-12 rounded-[32px] shadow-sm border border-neutral-100">
          <form className="flex flex-col gap-8">
            
            {/* Dynamic Rendering of Text Inputs */}
            {formFields.map((field: any) => (
              <div key={field.name} className="flex flex-col items-start gap-2 self-stretch">
                <label className="text-neutral-700 font-jakarta text-sm font-semibold uppercase tracking-wider">
                  {field.label}
                </label>
                <div className="flex py-3 items-start gap-4 self-stretch border-b border-neutral-200">
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    className="w-full text-neutral-800 placeholder-neutral-300 font-jakarta text-lg font-medium bg-transparent border-none outline-none focus:ring-0"
                  />
                </div>
              </div>
            ))}

            {/* Employees Dropdown (Dynamic) */}
            <div className="flex flex-col items-start gap-2 self-stretch">
              <label className="text-neutral-700 font-jakarta text-sm font-semibold uppercase tracking-wider">
                No. of Employees
              </label>
              <div className="relative w-full border-b border-neutral-200 group">
                <select className="w-full py-3 bg-transparent text-neutral-800 font-jakarta text-lg font-medium outline-none appearance-none cursor-pointer focus:ring-0">
                  <option value="" disabled selected>Select Range</option>
                  {employeeRanges.map((range: string) => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none group-hover:translate-y-0 transition-transform">
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <path d="M6 9L12 15L18 9" stroke="#A3A3A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Submit */}
            <button 
              type="submit"
              className="flex py-5 px-8 justify-center items-center gap-4 self-stretch rounded-2xl bg-[#5B3DF5] hover:bg-[#4C15E9] transition-all shadow-lg hover:shadow-indigo-200"
            >
              <span className="text-white font-jakarta text-lg font-bold">
                Submit Request
              </span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M22 12L3 20L6.5 12L3 4L22 12Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full px-6 md:px-16 lg:px-[150px] py-16 lg:py-24 bg-white flex flex-col items-center gap-12">
        <div className="max-w-[900px] text-center space-y-4">
          <h2 className="text-black font-outfit text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight">
            Answers that Help You Move Forward
          </h2>
          <p className="text-neutral-500 font-jakarta text-base md:text-lg">
            Your questions deserve clear, practical answers — so you can feel confident about every step.
          </p>
        </div>

        <div className="flex flex-col gap-4 w-full max-w-[1000px]">
          {faqs.map((faq: any, index: number) => (
            <div
              key={index}
              className={`flex justify-between w-full rounded-2xl border transition-all ${
                faq.highlight 
                ? "py-8 px-6 md:px-10 items-start border-[#5B3DF5]/20 bg-white shadow-sm" 
                : "py-6 px-6 items-center border-neutral-100 hover:border-[#5B3DF5]/20 bg-neutral-25/50"
              }`}
            >
              <div className="flex flex-col gap-3">
                <p className={`font-jakarta text-lg ${faq.highlight ? "text-neutral-800 font-bold" : "text-neutral-700 font-medium"}`}>
                  {faq.question}
                </p>
                {faq.answer && (
                  <p className="text-neutral-500 font-jakarta text-base md:text-lg leading-relaxed max-w-[700px]">
                    {faq.answer}
                  </p>
                )}
              </div>
              <span className={`text-2xl ${faq.highlight ? "text-[#5B3DF5] font-bold" : "text-neutral-400 font-light"}`}>
                {faq.highlight ? "↘" : "↗"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-6 md:px-16 py-16 lg:py-24">
        <div className="max-w-[1312px] mx-auto rounded-[40px] bg-[#5B3DF5] px-8 md:px-16 py-16 flex flex-col items-center text-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          
          <h2 className="text-white font-outfit text-3xl md:text-5xl lg:text-6xl font-medium leading-tight max-w-[800px]">
            {ctaTitle}
          </h2>
          <p className="text-indigo-100 font-jakarta text-base md:text-lg lg:text-xl max-w-[600px] font-light">
            {ctaDescription}
          </p>
          <button className="py-4 px-10 rounded-2xl bg-white hover:bg-neutral-50 transition-colors shadow-xl">
            <span className="text-[#5B3DF5] font-jakarta text-lg font-bold">
              {ctaButtonText}
            </span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}