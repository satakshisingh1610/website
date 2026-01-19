import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useContent } from "@/hooks/useContent";
import { 
  Check, 
  Globe, 
  UserPlus, 
  BarChart3, 
  Landmark, 
  Users2, 
  Mail, 
  ArrowLeft, 
  ArrowRight,
  ShieldCheck,
  Star,
  Zap,
  User
} from "lucide-react";

// --- DEFAULT DATA (used as fallback) ---
const DEFAULT_TRUST_BAR_ITEMS = [
  { icon: <User size={16} className="text-neutral-400" />, text: "10k+ Indian Companies" },
  { icon: <Zap size={16} className="text-neutral-400" />, text: "No Credit Card Required" },
  { icon: <ShieldCheck size={16} className="text-neutral-400" />, text: "GDPR & ISO Certified" },
  { icon: <Zap size={16} className="text-neutral-400" />, text: "Free Forever" },
];

const DEFAULT_PARTNER_LOGOS = [
  "https://api.builder.io/api/v1/image/assets/TEMP/cdefd566034413b345abe76ba2d18b4cbda13c28?width=236",
  "https://api.builder.io/api/v1/image/assets/TEMP/1b116ca0a5f72823bebda136431b5189c3046024?width=212",
  "https://api.builder.io/api/v1/image/assets/TEMP/4a6da4633f7dfb202cd4fa7c9f382670f590bb6a?width=356",
  "https://api.builder.io/api/v1/image/assets/TEMP/d3444818d7bacaeb4ca5196417204c263e20b9d3?width=236"
];

const DEFAULT_EFFORTLESS_FEATURES = [
  { title: "Stress-Free Attendance", icon: <Globe className="text-[#5B3DF5]" size={20} /> },
  { title: "Effortless Hiring", icon: <UserPlus className="text-[#5B3DF5]" size={20} /> },
  { title: "Clear Insights & Reports", icon: <BarChart3 className="text-[#5B3DF5]" size={20} /> },
  { title: "Payroll, Done Right", icon: <Landmark className="text-[#5B3DF5]" size={20} /> },
  { title: "Instant Employee Access", icon: <Users2 className="text-[#5B3DF5]" size={20} /> },
  { title: "Zero Surprise Costs", icon: <Mail className="text-[#5B3DF5]" size={20} /> },
];

const DEFAULT_SMART_HR_FEATURES = [
  { title: "Tax & Compliance Tools", desc: "Track attendance in real time, automate compliance, and empower teams with self-service tools — all from one dashboard." },
  { title: "HR & Attendance", desc: "Stay compliant with automatic tax calculations and easy reporting — even as regulations change." },
  { title: "Payroll & Finance", desc: "Automate salaries, compliance, and taxes — so you can focus on your business, not spreadsheets." },
  { title: "Auto Salary Slip Generation", desc: "Generate accurate payslips instantly based on attendance and policies, cutting manual work." },
];

const DEFAULT_PRICING_PLANS = [
  {
    name: "Startup Suite",
    price: "Free",
    oldPrice: "₹5,000+/month",
    desc: "Perfect for small businesses",
    highlight: false,
    features: ["Basic reports", "Core HR management", "Attendance tracking", "Basic payroll", "PF & ESI calculations", "Email support", "Mobile app access"]
  },
  {
    name: "Business Suite",
    price: "Free",
    oldPrice: "₹20,000+/month",
    desc: "Ideal for growing companies",
    highlight: true,
    features: ["Advanced HR management", "Multi-location support", "Advanced payroll & TDS", "Document management", "Priority support", "Performance management", "Custom reports", "API access"]
  },
  {
    name: "Enterprise Suite",
    price: "Free",
    oldPrice: "₹50,000+/month",
    desc: "For large organizations",
    highlight: false,
    features: ["Full platform access", "Custom workflows", "White-label options", "Dedicated support", "On-premise option", "Training & setup", "SLA guarantee"]
  }
];

const DEFAULT_STATS = [
  { value: "17+", label: "small and medium businesses", sublabel: "supported across industries" },
  { value: "98%", label: "Client Satisfaction rate", sublabel: "supported across industries" },
  { value: "10+", label: "years building of tools", sublabel: "that empower businesses to run HR effortlessly" },
];

const DEFAULT_FAQS = ["Is HR Nexus really free forever?", "Will it work for a small team?", "Is my business data safe?"];

export default function Home() {
  const { content: heroContent } = useContent("hero");
  const { content: cardsContent } = useContent("cards");
  
  // Debug logging
  console.log("[Home] 🔍 Hero content from DB:", heroContent);
  console.log("[Home] 🔍 Cards content from DB:", cardsContent);
  
  // Default hero content if no content from database
  const heroData = heroContent?.content || {
    badge_text: "100% Free HRMS",
    title: "HR Automation For Free",
    subtitle: "Everything you need — attendance, payroll, compliance — in one free HR suite.",
    cta_button_text: "Sign Up For Free",
    hero_image_url: ""
  };

  // Extract cards data with fallbacks
  const cardsData = cardsContent?.content || {};
  
  console.log("[Home] 📦 Using heroData:", heroData);
  console.log("[Home] 📦 Using cardsData:", cardsData);
  
  // Partner logos - use database data or fallback
  const partnerLogos = (Array.isArray(cardsData.partner_logos) && cardsData.partner_logos.length > 0) 
    ? cardsData.partner_logos 
    : DEFAULT_PARTNER_LOGOS;
  
  // Pricing plans - use database data or fallback
  const pricingPlans = (Array.isArray(cardsData.pricing_plans) && cardsData.pricing_plans.length > 0)
    ? cardsData.pricing_plans
    : DEFAULT_PRICING_PLANS;
  
  // Stats - use database data or fallback
  const stats = (Array.isArray(cardsData.stats) && cardsData.stats.length > 0)
    ? cardsData.stats
    : DEFAULT_STATS;
  
  // FAQs - use database data or fallback
  const faqs = (Array.isArray(cardsData.faqs) && cardsData.faqs.length > 0)
    ? cardsData.faqs
    : DEFAULT_FAQS;

  // For features with icons, we'll use database titles if available but keep default icons
  // Since icons are React components, we merge database titles with default icons
  const effortlessFeatures = (Array.isArray(cardsData.effortless_features) && cardsData.effortless_features.length > 0)
    ? cardsData.effortless_features.map((item: any, idx: number) => ({
        title: item.title || DEFAULT_EFFORTLESS_FEATURES[idx]?.title || "",
        icon: DEFAULT_EFFORTLESS_FEATURES[idx]?.icon || <Globe className="text-[#5B3DF5]" size={20} />
      }))
    : DEFAULT_EFFORTLESS_FEATURES;

  const smartHrFeatures = (Array.isArray(cardsData.smart_hr_features) && cardsData.smart_hr_features.length > 0)
    ? cardsData.smart_hr_features
    : DEFAULT_SMART_HR_FEATURES;

  // Trust bar - keep using defaults since icons are React components
  const trustBarItems = DEFAULT_TRUST_BAR_ITEMS;

  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A] overflow-x-hidden">
      <Header />

      {/* ================= HERO ================= */}
      <section className="relative w-full pt-28 pb-20 text-center px-4 bg-[radial-gradient(circle_at_top,#F3EEFF_0%,white_70%)]">
        <div className="max-w-[1200px] mx-auto">
          <div className="inline-flex items-center rounded-full p-[6px] bg-[#EEE9FF] mb-10">
            <div className="px-6 py-2 rounded-full bg-white">
              <span className="text-#0F042E text-sm font-medium tracking-wide">
                {heroData.badge_text}
              </span>
            </div>
          </div>

          <h1 className="font-outfit text-4xl md:text-[72px] font-bold leading-tight mb-6 tracking-tight">
            {heroData.title}
          </h1>

          <p className="max-w-[620px] mx-auto text-neutral-500 text-lg mb-12 leading-relaxed">
            {heroData.subtitle}
          </p>

          <div className="max-w-md mx-auto mb-10 flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#5B3DF5]/20"
            />
            <button className="bg-[#5B3DF5] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#4a32d4] transition-colors whitespace-nowrap">
              {heroData.cta_button_text}
            </button>
          </div>

          {/* Trust Bar */}
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-neutral-500 text-[13px] font-medium">
            {trustBarItems.map((item, idx) => (
              <span key={idx} className="flex items-center gap-2">
                {item.icon} {item.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DASHBOARD PREVIEW ================= */}
      <section className="w-full px-4 pb-28">
        <div className="max-w-[1040px] mx-auto">
          <div className="rounded-[32px] overflow-hidden border border-neutral-100 bg-white shadow-2xl">
            <img src="/das3.png" alt="Dashboard" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* ================= TRUSTED BY & SIMPLIFY ================= */}
      <section className="pt-24 pb-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-center justify-between mb-16">
            <p className="text-neutral-400 text-sm font-medium max-w-[260px]">
              Trusted by fast-growing companies<br />around the world
            </p>
            <div className="flex items-center gap-16 opacity-60 grayscale">
              {partnerLogos.map((logo, idx) => (
                <img key={idx} src={logo} className={`h-${idx === 0 ? '7' : '9'} object-contain`} alt="Partner" />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="max-w-[600px]">
              <h3 className="font-outfit text-[36px] leading-[48px] font-medium text-neutral-900">
                We simplify your <span className="text-[#5B3DF5]">HR complexities.</span>
              </h3>
              <p className="mt-4 text-neutral-500 text-lg leading-8">
                HR Nexus helps you to track, manage, and grow your workforce — effortlessly and at{" "}
                <span className="text-neutral-900 font-semibold">zero cost.</span>
              </p>
            </div>
            <div className="relative">
              <div className="absolute -top-6 right-0 bg-white px-3 py-1 rounded-md shadow-md border border-neutral-100 rotate-12 z-10">
                <span className="text-[10px] font-black italic">NEW!</span>
              </div>
              <img src="/ssa.png" alt="Mobile App" className="w-[320px] rotate-[6deg] drop-shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAKE HR EFFORTLESS ================= */}
      <section className="bg-[#F3EEFF] py-24 px-4">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="font-outfit text-4xl md:text-5xl font-semibold mb-6 text-neutral-900">
            Make HR Effortless, for Everyone
          </h2>
          <p className="max-w-3xl mx-auto text-neutral-600 mb-16 text-lg leading-relaxed">
            From fast-growing startups to family-run shops, HR Nexus helps you automate
            routine tasks and stay compliant — all without extra cost.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {effortlessFeatures.map((f, i) => (
              <div key={i} className="bg-[#E6DEFF] p-8 rounded-[28px] text-left transition-all hover:translate-y-[-5px] hover:shadow-xl">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                  {f.icon}
                </div>
                <h4 className="text-lg font-semibold mb-2 font-outfit text-neutral-900">{f.title}</h4>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  Designed to reduce manual work and improve accuracy across your organization.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BUILT TO SIMPLIFY ================= */}
      <section className="w-full py-28 bg-[#FFFDF8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-[820px] mx-auto mb-20">
            <h2 className="font-outfit text-[44px] leading-[56px] font-semibold text-neutral-900">
              Built to Simplify, Designed to Scale
            </h2>
            <p className="mt-4 text-neutral-500 text-lg leading-8">
              Get real-time attendance tracking, automated payroll, mobile-ready tools,
              and secure compliance — all under one intuitive platform.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <button className="px-6 py-3 rounded-full bg-[#5B3DF5] text-white text-sm font-medium">See all features</button>
              <button className="px-6 py-3 rounded-full bg-[#F2EEFF] text-[#5B3DF5] text-sm font-medium">Book Setup Demo</button>
            </div>
          </div>

          <div className="rounded-[32px] bg-[#E7E0FF] p-6 sm:p-8 md:p-16">
            <div className="flex flex-col lg:flex-row gap-12 items-stretch">
              <div className="flex-1">
                <span className="inline-block mb-6 px-4 py-1 rounded-full bg-white text-xs font-semibold text-[#5B3DF5]">HR Nexus</span>
                <h3 className="font-outfit text-[28px] sm:text-[32px] font-semibold mb-4">Smart HR, Simplified</h3>
                <p className="text-neutral-600 mb-10 max-w-[460px] leading-7">
                  Empower your workforce with an AI-driven platform that automates HR tasks.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 max-w-[520px]">
                  {smartHrFeatures.map((item, idx) => (
                    <div key={idx}>
                      <h4 className="font-semibold mb-2">{item.title}</h4>
                      <p className="text-sm text-neutral-600 leading-6">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full lg:w-[360px] flex justify-center">
                <div className="w-full max-w-[360px] rounded-2xl overflow-hidden bg-[#0F172A]">
                  <img src="/ss.png" alt="Dashboard" className="w-full h-auto object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MOBILE FEATURE CARD ================= */}
      <section className="w-full py-24 px-4 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-[#E9E3FF] rounded-[32px] px-10 py-14 flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-[40%] flex justify-center">
              <img src="/mobile.png" alt="Mobile App" className="w-[260px] drop-shadow-2xl" />
            </div>
            <div className="w-full lg:w-[60%]">
              <span className="inline-block mb-6 px-4 py-1 rounded-full bg-white text-xs font-medium text-neutral-700">Easy Onboarding</span>
              <h3 className="font-outfit text-[32px] leading-[42px] font-semibold text-neutral-900 max-w-[520px] mb-4">
                All-in-One HR Solution Your Team Actually Loves
              </h3>
              <p className="text-neutral-600 max-w-[520px] mb-12 leading-7">
                HR Nexus replaces the chaos with a system that just works.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10 max-w-[520px]">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">📋</div>
                  <div>
                    <h4 className="font-semibold mb-1">Admin Command Center</h4>
                    <p className="text-sm text-neutral-600">Take full control with powerful tools.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">📱</div>
                  <div>
                    <h4 className="font-semibold mb-1">HR In Your Pocket</h4>
                    <p className="text-sm text-neutral-600">Manage your workforce anytime, anywhere.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="w-full py-32 px-4 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-outfit text-[40px] md:text-[48px] font-semibold text-neutral-900">No Purchase.<br />No Subscriptions.</h2>
            <p className="mt-4 text-neutral-500 max-w-[520px] mx-auto">Complete HR solution with all features free of cost.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {pricingPlans.map((plan, idx) => (
              <div key={idx} className={`relative rounded-[24px] border p-10 bg-white ${plan.highlight ? 'border-2 border-[#5B3DF5] shadow-lg shadow-purple-100' : 'border-neutral-200'}`}>
                {plan.highlight && (
                  <span className="absolute top-6 right-8 bg-[#5B3DF5] text-white text-[10px] px-2 py-1 rounded font-semibold uppercase">Best Value</span>
                )}
                <p className="text-xs text-neutral-400 line-through mb-2">{plan.oldPrice}</p>
                <h3 className="text-[48px] font-semibold leading-none mb-2">{plan.price}</h3>
                <p className="font-medium mb-1">{plan.name}</p>
                <p className="text-sm text-neutral-400 mb-8">{plan.desc}</p>
                <button className="w-full py-3 rounded-lg bg-neutral-900 text-white text-sm font-medium mb-8">Unlock Everything</button>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-6">What's Included</p>
                <ul className="space-y-4 text-sm text-neutral-600">
                  {plan.features.map((item: string) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#5B3DF5] text-white flex items-center justify-center text-xs">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL ================= */}
      <section className="w-full py-24 bg-white px-4 overflow-hidden">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center justify-between">
          <div className="hidden lg:block">
            <img src="/ss1.png" alt="UI Left" style={{ width: "246px", height: "492px", objectFit: "cover" }} />
          </div>
          <div className="text-center max-w-[520px] px-6">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#5B3DF5" color="#5B3DF5" />)}
            </div>
            <p className="font-outfit text-[20px] md:text-[22px] font-medium leading-relaxed mb-6">
              "Payroll errors used to take hours to fix. HR Nexus cut those errors down to almost zero."
            </p>
            <div className="flex flex-col items-center gap-2">
              <img src="/avatar.png" alt="User" className="w-10 h-10 rounded-full object-cover" />
              <p className="font-semibold text-sm">Suresh B.</p>
              <p className="text-xs text-neutral-400">HR Executive, mid-sized trading company</p>
            </div>
          </div>
          <div className="hidden lg:block">
            <img src="/ss2.png" alt="UI Right" style={{ width: "246px", height: "492px", objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="relative w-full bg-[#F3EEFF] px-4 py-28 overflow-hidden">
        <div className="max-w-[1200px] mx-auto relative">
          <h2 className="text-center font-outfit text-[22px] md:text-[26px] font-semibold mb-3">
            Our work speaks through numbers.
          </h2>
          <p className="text-center max-w-[880px] mx-auto text-neutral-500 mb-24">
            Real businesses see real change with HR Nexus.
          </p>
          
          {/* Decorative Pills */}
          <div className="absolute left-1/2 top-[180px] -translate-x-1/2 w-full max-w-[1100px] pointer-events-none">
            <div className="flex justify-between mb-10">
              <div className="bg-[#EDE8FF] h-10 w-[260px] rounded-full" />
              <div className="bg-[#C7B8FF] h-10 w-[420px] rounded-full flex items-center justify-center text-sm font-medium rotate-[4deg]">Dedicated Success Manager</div>
              <div className="bg-[#EDE8FF] h-10 w-[260px] rounded-full" />
            </div>
            <div className="flex justify-center mb-10">
              <div className="bg-[#C7B8FF] h-10 w-[520px] rounded-full flex items-center justify-center text-sm font-medium rotate-[-6deg]">No Per User Fee</div>
            </div>
          </div>

          <div className="relative z-10 mt-[360px] grid grid-cols-1 sm:grid-cols-3 gap-16">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <h3 className="text-5xl font-outfit font-bold mb-6">{stat.value}</h3>
                <div className="h-px w-full bg-neutral-200 mb-6" />
                <p className="font-semibold mb-1">{stat.label}</p>
                <p className="text-neutral-500 text-sm">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ Section ================= */}
      <section className="w-full px-6 md:px-16 py-16 md:py-24 bg-neutral-25">
        <div className="max-w-[1312px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <h2 className="text-black font-outfit text-4xl md:text-6xl font-medium tracking-tight">
              Answers that Help You Move Forward
            </h2>
            <div className="flex flex-wrap gap-4">
              <button className="flex-1 md:flex-none px-8 py-4 rounded-2xl bg-[#5B3DF5] text-white font-medium">Contact us</button>
              <button className="flex-1 md:flex-none px-8 py-4 rounded-2xl border border-neutral-200 bg-white text-neutral-900 font-medium">Lets Talk</button>
            </div>
          </div>
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            {faqs.map((q, idx) => (
              <div key={idx} className="flex justify-between items-center px-6 py-6 rounded-2xl bg-white border border-neutral-100 shadow-sm">
                <p className="text-neutral-700 font-medium">{q}</p>
                <span className="text-xl">↘</span>
              </div>
            ))}
            <div className="flex justify-between gap-4 px-6 py-6 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <div>
                <p className="text-neutral-700 font-medium">What support do you offer?</p>
                <p className="mt-2 text-neutral-400 text-sm">Round-the-clock help in multiple Indian languages.</p>
              </div>
              <span className="text-xl">↗</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="w-full py-24 px-4 bg-white">
        <div className="max-w-[1140px] mx-auto bg-[#5B3DF5] rounded-[56px] p-12 lg:p-24 flex flex-col lg:flex-row gap-16 items-center text-white relative overflow-hidden shadow-2xl">
          <div className="max-w-[550px] text-center lg:text-left relative z-10">
            <h2 className="font-outfit text-4xl md:text-[68px] font-bold mb-8 leading-[1.05]">Built for businesses that value people.</h2>
            <button className="px-12 py-5 bg-white text-[#5B3DF5] rounded-2xl font-extrabold text-xl shadow-xl hover:scale-105 transition-transform">
              Its Free Lets get Started
            </button>
          </div>
          <div className="w-full lg:w-1/2 relative lg:translate-x-20 lg:translate-y-20 flex justify-center">
            <img src="/ss3.png" className="w-full max-w-md h-auto rounded-tl-3xl shadow-2xl" alt="UI" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
