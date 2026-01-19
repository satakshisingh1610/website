import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useContent } from "@/hooks/useContent";

// --- DYNAMIC DATA CONFIGURATION ---

const FEATURES_DATA = [
  {
    title: "HR & Attendance",
    description: "Advanced employee management with smart attendance tracking.",
    image: "/feature1.png", // Replace with your actual image path
    bgColor: "bg-neutral-100",
    reversed: true, // Image on Left, Text on Right
    tags: [
      "Leave Management System",
      "Performance Management",
      "Employee Self-Service Portal",
      "HR Compliance & Policies",
      "Geofencing Attendance Tracking",
    ],
  },
  {
    title: "Payroll & Finance",
    description: "Comprehensive payroll and financial management suite.",
    image: "/feature2.png",
    bgColor: "bg-neutral-100",
    reversed: false, // Text on Left, Image on Right
    tags: [
      "Salary Slip Generation",
      "IT Declaration Management",
      "Tax Compliance",
      "Expense Tracking",
      "Bank Integration",
    ],
  },
  {
    title: "Recruitment & Assets",
    description: "Smart hiring and resource management solutions.",
    image: "/feature3.png",
    bgColor: "bg-neutral-100",
    reversed: true,
    tags: [
      "Smart Hiring Process",
      "Financial Reports",
      "Department Management",
      "Role Management",
      "Access Control",
    ],
  },
  {
    title: "Reports and Analytics",
    description: "Access HR Nexus on the go with our mobile app.",
    image: "/feature4.png",
    bgColor: "bg-neutral-100",
    reversed: false,
    tags: [
      "Mobile Attendance",
      "Leave Applications",
      "Payslip Access",
      "Task Management",
      "Instant Notifications",
    ],
  },
  {
    title: "Admin Services",
    description: "Centralized administrative tools and services.",
    image: "/feature5.png",
    bgColor: "bg-neutral-200",
    reversed: true,
    tags: [
      "Document Management",
      "Policy Administration",
      "Financial Reports",
      "Department Management",
      "Role Management",
      "Access Control",
    ],
  },
  {
    title: "Mobile Access",
    description: "Access HR Nexus on the go with our mobile app.",
    image: "/feature6.png",
    bgColor: "bg-neutral-200",
    reversed: false,
    tags: [
      "Mobile Attendance",
      "Leave Applications",
      "Payslip Access",
      "Task Management",
      "Instant Notifications",
    ],
  },
];

const FAQS = [
  "Is HR Nexus really free forever?",
  "Will it work for a small team?",
  "Is my business data safe?",
];

export default function Features() {
  const { content } = useContent("features");

  // Debug logging
  console.log("[Features] 🔍 Content from DB:", content);

  const featuresContent = content?.content || {};
  
  console.log("[Features] 📦 Using featuresContent:", featuresContent);

  const heroTitle =
    featuresContent.heroTitle || "Smarter attendance, simpler HR.";
  const heroDescription =
    featuresContent.heroDescription ||
    "From onboarding to daily check-ins, HR Nexus streamlines attendance tracking so you can focus on your people — not paperwork.";

  const featureBlocks = Array.isArray(featuresContent.features_blocks) &&
    featuresContent.features_blocks.length > 0
    ? featuresContent.features_blocks
    : FEATURES_DATA;

  const ctaText =
    featuresContent.cta_text ||
    "The average business spends hours juggling spreadsheets, emails, and manual approval errors... HR Nexus connects it all in one place.";

  const ctaImage = featuresContent.cta_image || "/dashboard.png";

  const faqs =
    Array.isArray(featuresContent.faqs) && featuresContent.faqs.length > 0
      ? featuresContent.faqs
      : FAQS.map((q) => ({ question: q, answer: "", highlight: false }));

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section className="w-full px-6 py-12 md:py-20 flex flex-col items-center">
        <div className="max-w-[896px] w-full flex flex-col items-center gap-6">
          <h1 className="text-neutral-700 text-center font-outfit text-3xl md:text-5xl lg:text-6xl font-medium leading-tight md:leading-[72px] tracking-tight">
            {heroTitle}
          </h1>
          <p className="text-neutral-500 text-center font-jakarta text-base md:text-lg lg:text-xl font-normal leading-7 md:leading-8">
            {heroDescription}
          </p>
        </div>
      </section>

      {/* Dynamic Feature Sections */}
      {featureBlocks.map((feature: any, index: number) => (
        <section key={index} className="w-full px-6 md:px-16 py-12 md:py-16">
          <div className="max-w-[1312px] mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16">
            
            {/* Image Block */}
            <div
              className={`w-full md:flex-1 h-[300px] md:h-[446px] rounded-[32px] ${feature.bgColor} ${
                feature.reversed ? "order-2 md:order-1" : "order-2"
              }`}
            >
              {/* If you have real images, use: <img src={feature.image} className="w-full h-full object-cover rounded-[32px]" /> */}
            </div>

            {/* Text Block */}
            <div 
              className={`w-full md:flex-1 flex flex-col gap-6 md:gap-8 ${
                feature.reversed ? "order-1 md:order-2" : "order-1"
              }`}
            >
              <div className="space-y-4">
                <h2 className="text-neutral-700 font-jakarta text-3xl md:text-4xl font-semibold tracking-tight">
                  {feature.title}
                </h2>
                <p className="text-neutral-500 font-jakarta text-xl md:text-2xl font-medium leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {feature.tags?.map((tag: string) => (
                  <div key={tag} className="py-2 px-4 rounded-[22px] bg-neutral-50 border border-neutral-100">
                    <span className="text-neutral-500 font-jakarta text-sm md:text-lg font-medium">
                      {tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="w-full px-6 md:px-16 py-12 md:py-24">
        <div className="max-w-[1312px] mx-auto rounded-[32px] overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row min-h-[328px]">
            <div className="w-full md:w-1/2 bg-[#5B3DF5] p-10 md:p-16 flex items-center">
              <p className="text-white font-outfit text-xl md:text-2xl font-light leading-relaxed tracking-tight">
                {ctaText}
              </p>
            </div>
            <div className="w-full md:w-1/2 bg-neutral-100 flex items-center justify-center p-8">
              <img src={ctaImage} alt="HR Nexus Dashboard" className="max-w-full h-auto object-contain rounded-2xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full px-6 md:px-16 py-16 md:py-24 bg-neutral-25">
        <div className="max-w-[1312px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <h2 className="text-black font-outfit text-4xl md:text-6xl font-medium tracking-tight">
              Answers that Help You Move Forward
            </h2>
            <p className="text-neutral-500 font-jakarta text-lg leading-7">
              Your questions deserve clear, practical answers — so you can feel confident about every step.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex-1 md:flex-none px-8 py-4 rounded-2xl bg-[#5B3DF5] text-white font-jakarta text-lg font-medium">Contact us</button>
              <button className="flex-1 md:flex-none px-8 py-4 rounded-2xl border border-neutral-200 bg-white text-neutral-900 font-jakarta text-lg font-medium">Lets Talk</button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            {faqs.map((faq: any, index: number) => (
              <div key={index} className="flex justify-between items-center px-6 py-6 rounded-2xl bg-white border border-neutral-100 shadow-sm">
                <p className="text-neutral-700 font-jakarta text-base md:text-lg font-medium">{faq.question}</p>
                <span className="text-xl">↘</span>
              </div>
            ))}
            <div className="flex justify-between gap-4 px-6 py-6 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <div>
                <p className="text-neutral-700 font-jakarta text-base md:text-lg font-medium">What support do you offer?</p>
                <p className="mt-2 text-neutral-400 font-jakarta text-sm md:text-base leading-relaxed">
                  Round-the-clock help in multiple Indian languages, plus a dedicated success manager to guide you.
                </p>
              </div>
              <span className="text-xl">↗</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}