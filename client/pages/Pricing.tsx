import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useContent } from "@/hooks/useContent";

// --- DYNAMIC DATA CONFIGURATION ---

const PRICING_DATA = [
  {
    category: "1. Compliance & Security",
    features: [
      { label: "GDPR Certified", plans: [true, true, true] },
      { label: "ISO Certified", plans: [true, true, true] },
      { label: "Encrypted data handling", plans: [true, true, true] },
      { label: "Secure user access management", plans: [true, true, true] },
    ],
  },
  {
    category: "2. Core HR Management",
    features: [
      { label: "Employee records management", plans: [true, true, true] },
      { label: "Leave & attendance tracking", plans: [true, true, true] },
      { label: "Document storage & management", plans: [true, true, true] },
      { label: "Role-based permissions", plans: [true, true, true] },
    ],
  },
  {
    category: "3. Insights & Operations",
    features: [
      { label: "Dashboards & reports", plans: [true, true, true] },
      { label: "Notifications & reminders", plans: [true, true, true] },
      { label: "API / integration support", plans: [false, true, true] },
      { label: "Customizable workflows", plans: [false, false, true] },
    ],
  },
];

const FAQS = [
  {
    question: "Is HR Nexus really free forever?",
    answer: null, // Simple FAQ
  },
  {
    question: "Will it work for a small team?",
    answer: null,
  },
  {
    question: "Is my company data secure?",
    answer: null,
  },
  {
    question: "What kind of support do you provide?",
    answer: "We provide email and chat support, onboarding assistance, and guided setup. Business and Enterprise users also receive priority help.",
    isOpen: true, // Specific styling for this one as per your original code
  }
];

/* ================= MAIN PAGE ================= */

export default function Pricing() {
  const { content } = useContent("pricing");
  
  // Debug logging
  console.log("[Pricing] 🔍 Content from DB:", content);
  
  const pricingContent = content?.content || {};
  
  console.log("[Pricing] 📦 Using pricingContent:", pricingContent);

  const heroTitle =
    pricingContent.heroTitle || "Powerful HR Software — Free, Forever";
  const heroDesc =
    pricingContent.heroDesc ||
    "Get essential HR tools without the cost. HR Nexus helps you simplify HR management, stay compliant, and focus on your people — all with zero hidden fees.";

  const pricingSections =
    Array.isArray(pricingContent.pricing_sections) &&
    pricingContent.pricing_sections.length > 0
      ? pricingContent.pricing_sections
      : PRICING_DATA;

  const faqs =
    Array.isArray(pricingContent.faqs) && pricingContent.faqs.length > 0
      ? pricingContent.faqs
      : FAQS;

  const ctaTitle =
    pricingContent.cta_title || "Built for teams that value people.";
  const ctaDescription =
    pricingContent.cta_description ||
    "No hidden fees. No subscriptions. Just powerful HR tools that grow with your business.";
  const ctaButtonText =
    pricingContent.cta_button_text || "Get started — it’s free";
  const ctaImage = pricingContent.cta_image || "/dashboard1.png";

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />

      {/* ================= HERO ================= */}
      <section className="w-full px-6 md:px-16 lg:px-[150px] py-16 md:py-24 bg-neutral-50 text-center">
        <div className="max-w-[1000px] mx-auto flex flex-col items-center gap-6">
          <h1 className="text-neutral-700 font-outfit text-3xl md:text-5xl lg:text-6xl font-medium leading-tight md:leading-[72px] tracking-tight">
            {heroTitle}
          </h1>
          <p className="text-neutral-500 font-jakarta text-base md:text-lg lg:text-xl leading-7 md:leading-8 max-w-[800px]">
            {heroDesc}
          </p>
        </div>
      </section>

      {/* ================= PRICING TABLE ================= */}
      <section className="w-full px-4 md:px-16 lg:px-[150px] py-16 md:py-24">
        <div className="flex flex-col gap-20">
          {pricingSections.map((section: any, idx: number) => (
            <PricingSection
              key={idx}
              title={section.category}
              // Converting the new data format back to the row format your component expects
              rows={section.features.map((f: any) => [f.label, ...(f.plans || [])] as [string, boolean, boolean, boolean])}
            />
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="w-full px-6 md:px-16 lg:px-[150px] py-20 md:py-28 bg-white border-t border-neutral-100">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-16">

          {/* LEFT */}
          <div className="lg:w-1/2 flex flex-col gap-6">
            <h2 className="font-outfit text-3xl md:text-5xl font-medium text-neutral-900 leading-tight">
              Answers that help you move forward
            </h2>
            <p className="text-neutral-500 font-jakarta text-base md:text-lg max-w-[520px]">
              Everything you need to know about HR Nexus, pricing, and data security —
              explained clearly so you can decide with confidence.
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <button className="px-8 py-4 rounded-xl bg-[#5B3DF5] text-white font-jakarta text-sm font-medium hover:bg-[#4C15E9] transition">
                Contact us
              </button>
              <button className="px-8 py-4 rounded-xl border border-neutral-200 text-neutral-700 font-jakarta text-sm font-medium hover:bg-neutral-50 transition">
                Let’s talk
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:w-1/2 flex flex-col gap-4">
            {faqs.map((faq: any, index: number) => (
              <div
                key={index}
                className={`px-6 py-6 rounded-2xl border border-neutral-200 bg-white shadow-sm ${faq.isOpen ? "" : "flex justify-between items-center"}`}
              >
                <div className={faq.isOpen ? "flex justify-between items-start" : "w-full flex justify-between items-center"}>
                  <p className="font-jakarta text-neutral-700 text-base md:text-lg font-medium">
                    {faq.question}
                  </p>
                  <span className={`text-xl ${faq.isOpen ? "text-[#5B3DF5]" : "text-neutral-400"}`}>
                    {faq.isOpen ? "⌃" : "⌄"}
                  </span>
                </div>
                {faq.answer && (
                  <p className="mt-4 text-neutral-500 font-jakarta text-sm md:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="w-full px-6 md:px-16 lg:px-[150px] py-20 md:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="rounded-[32px] bg-[#5B3DF5] px-8 md:px-16 py-14 md:py-20 flex flex-col lg:flex-row items-center justify-between gap-12 overflow-hidden">
            <div className="max-w-[520px] text-center lg:text-left">
              <h2 className="font-outfit text-3xl md:text-5xl font-medium text-white leading-tight">
                {ctaTitle}
              </h2>
              <p className="mt-4 text-white/80 font-jakarta text-base md:text-lg">
                {ctaDescription}
              </p>
              <button className="mt-8 px-10 py-4 rounded-xl bg-white text-[#5B3DF5] font-jakarta text-sm md:text-base font-bold shadow-lg hover:bg-neutral-100 transition">
                {ctaButtonText}
              </button>
            </div>
            <div className="w-full lg:w-[420px] h-[240px] md:h-[320px] rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden">
              <img
                src={ctaImage}
                alt="HR Nexus Dashboard"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ================= COMPONENTS ================= */

function PricingSection({
  title,
  rows,
}: {
  title: string;
  rows: [string, boolean, boolean, boolean][];
}) {
  return (
    <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
      <div className="min-w-[680px]">
        <div className="grid grid-cols-[1fr_120px_120px_120px] lg:grid-cols-[1fr_150px_150px_150px] border-b border-neutral-200 pb-4 mb-6">
          <h3 className="font-jakarta text-xl md:text-3xl font-semibold text-neutral-700">
            {title}
          </h3>
          {["Startup Suite", "Business Suite", "Enterprise Suite"].map((plan) => (
            <p key={plan} className="text-center text-xs md:text-sm font-medium text-neutral-500 self-end">
              {plan}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {rows.map(([label, a, b, c]) => (
            <div
              key={label}
              className="grid grid-cols-[1fr_120px_120px_120px] lg:grid-cols-[1fr_150px_150px_150px] items-center"
            >
              <p className="text-neutral-500 font-jakarta text-sm md:text-base">
                {label}
              </p>
              <Icon value={a} />
              <Icon value={b} />
              <Icon value={c} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Icon({ value }: { value: boolean }) {
  return <div className="flex justify-center">{value ? <CheckIcon /> : <CancelIcon />}</div>;
}

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20">
      <circle cx="10" cy="10" r="10" fill="#4C15E9" />
      <path d="M6 10.5L8.5 13L14 7.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CancelIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20">
      <circle cx="10" cy="10" r="10" fill="#F4F4F5" />
      <path d="M7 7L13 13M13 7L7 13" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}