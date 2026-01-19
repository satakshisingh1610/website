import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="w-full px-16 py-24 flex flex-col items-center gap-8">
        <h1 className="text-neutral-700 text-center font-outfit text-5xl font-medium leading-[72px] tracking-[-0.96px]">
          About HR Nexus
        </h1>
        <p className="max-w-3xl text-neutral-500 text-center font-jakarta text-lg font-normal leading-7">
          HR Nexus is a comprehensive HR management platform designed to simplify your people operations. From attendance tracking to payroll management, we provide the tools you need to focus on what matters most — your team.
        </p>

        {/* CTA Section */}
        <section className="w-full px-16 py-16 flex flex-col items-center gap-10">
          <div className="flex items-start gap-2.5 self-stretch">
            <div className="flex flex-col items-start flex-1 rounded-3xl bg-nexus-600 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)]">
              <div className="flex px-16 py-16 flex-col items-center gap-4 self-stretch">
                <div className="flex flex-col items-center self-stretch">
                  <h2 className="self-stretch text-white font-outfit text-5xl font-medium leading-[44px] tracking-[-0.96px]">
                    Built for businesses that value people.
                  </h2>
                </div>
                <div className="flex pb-4 flex-col items-center self-stretch">
                  <p className="self-stretch text-white font-jakarta text-sm font-normal leading-5">
                    No complex setup, no hidden fees — just simple HR tools to help you focus on what matters: your team.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-2.5 self-stretch">
                  <button className="flex py-[13px] px-[25px] justify-center items-center rounded-xl bg-white">
                    <span className="text-[#4F46E5] text-center font-['Inter'] text-base font-normal leading-6">
                      Its Free Lets get Started
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
