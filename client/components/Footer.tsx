import { useContent } from "@/hooks/useContent";

export default function Footer() {
  const { content: footerContent } = useContent("footer");
  
  // Default values if no content from database
  const footerData = footerContent?.content || {
    logo_url: "https://api.builder.io/api/v1/image/assets/TEMP/6c7e54eef6d7f3f7275fef7d4d05b0ecf88a3dee?width=512",
    description: "Empowering every business to build a happier, streamlined workplace — securely and transparently.",
    copyright_text: "HR Nexus® is a registered product by SGCA Technologies.",
    links: {
      platform: ["HR & Attendance", "Payroll & Finance", "Recruitment", "Performance", "Mobile App", "Compliance", "Asset Tracking"],
      resources: ["Blog & Insights", "Knowledge Base", "Free Templates", "Workshops"],
      quick_links: ["About Us", "Features", "Pricing", "Contact"],
      lets_talk: ["Schedule a Demo"]
    }
  };

  const platformLinks = Array.isArray(footerData.links?.platform) ? footerData.links.platform : footerData.links?.platform || [];
  const resourcesLinks = Array.isArray(footerData.links?.resources) ? footerData.links.resources : footerData.links?.resources || [];
  const quickLinks = Array.isArray(footerData.links?.quick_links) ? footerData.links.quick_links : footerData.links?.quick_links || [];
  const letsTalkLinks = Array.isArray(footerData.links?.lets_talk) ? footerData.links.lets_talk : footerData.links?.lets_talk || [];

  return (
    <footer className="w-full px-6 md:px-16 py-12 md:py-16 flex flex-col items-start gap-12 bg-white border-t border-neutral-100">
      
      {/* Top Section: Logo + Links */}
      <div className="flex flex-col lg:flex-row justify-between items-start self-stretch gap-12 lg:gap-8">
        
        {/* Branding & Certifications */}
        <div className="flex flex-col items-start gap-8 max-w-sm">
          <div className="flex flex-col items-start gap-4">
            <img
              src={footerData.logo_url}
              alt="HR Nexus Logo"
              className="w-48 md:w-64 h-auto object-contain"
            />
            <p className="text-neutral-600 font-jakarta text-sm md:text-base leading-relaxed">
              {footerData.description}
            </p>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center gap-6">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/cd24a7c798061599016343bf59169b5edad60596?width=94"
              alt="GDPR Certified"
              className="w-10 h-10 md:w-12 md:h-12"
            />
            <div className="w-8 h-10 md:w-9 md:h-12">
              <svg width="100%" height="100%" viewBox="0 0 35 49" fill="none">
                <path d="M12.5464 47.9466H12.9364L12.1139 46.0591H11.7002L10.8764 47.9466H11.2552L11.4514 47.4741H12.3464L12.5464 47.9466ZM11.8989 46.4053L12.2214 47.1778H11.5777L11.8989 46.4053ZM14.5677 47.9478V47.6441H13.5989V46.0591H13.2402V47.9466L14.5677 47.9478ZM15.2464 47.9478V46.0591H14.8839V47.9466L15.2464 47.9478ZM17.6489 47.9478V46.9916H16.6152V47.2716H17.3127C17.2939 47.4341 17.1339 47.6941 16.7064 47.6941C16.3439 47.6941 16.0089 47.4628 16.0089 47.0016C16.0089 46.5328 16.3677 46.3141 16.7089 46.3141C17.0464 46.3141 17.2552 46.4953 17.3277 46.7091L17.6652 46.5941C17.5514 46.2816 17.2227 46.0191 16.7102 46.0191C16.1602 46.0191 15.6452 46.3816 15.6452 47.0016C15.6452 47.6253 16.1339 47.9878 16.6864 47.9878C17.0239 47.9878 17.2402 47.8466 17.3327 47.7078L17.3602 47.9478H17.6489ZM19.8689 47.9478V46.0591H19.5114V47.3991L18.5514 46.0591H18.0952V47.9466H18.4527V46.5178L19.4964 47.9478H19.8689ZM21.7064 47.9478V47.6491H20.7589V47.1491H21.6177V46.8578H20.7589V46.3578H21.7064V46.0578H20.4002V47.9478H21.7064ZM22.4877 47.6553V46.3516H22.8664C23.2339 46.3516 23.5352 46.5641 23.5352 47.0078C23.5352 47.4453 23.2302 47.6541 22.8639 47.6541H22.4889L22.4877 47.6553ZM22.8752 47.9478C23.4489 47.9478 23.9077 47.6116 23.9077 47.0078C23.9077 46.4003 23.4539 46.0578 22.8789 46.0578H22.1302V47.9478H22.8752ZM11.4852 43.1516V39.9216H8.04016V41.0641H10.0739C9.98766 41.4041 9.52016 42.0516 8.40391 42.0516C7.30641 42.0516 6.37141 41.3966 6.37141 40.1341C6.37141 38.7878 7.45016 38.2416 8.36641 38.2416C9.49141 38.2416 9.94141 38.9241 10.0452 39.2991L11.4952 38.8478C11.2002 38.0028 10.3027 36.9803 8.36641 36.9803C6.45766 36.9803 4.84516 38.2328 4.84516 40.1341C4.84516 42.0441 6.39141 43.2803 8.27016 43.2803C9.23391 43.2803 9.87391 42.9216 10.1702 42.5378L10.2652 43.1516H11.4852ZM13.9852 41.8816V38.3778H14.8627C15.9027 38.3778 16.7527 38.9241 16.7527 40.1341C16.7527 41.3453 15.9027 41.8816 14.8627 41.8816H13.9852ZM14.9202 43.1516C16.9627 43.1516 18.3264 42.0016 18.3264 40.1341C18.3264 38.2678 16.9627 37.1091 14.9302 37.1091H12.4777V43.1516H14.9202ZM20.7152 39.8191V38.2753H21.5939C22.1664 38.2753 22.5564 38.5653 22.5564 39.0516C22.5564 39.5203 22.1664 39.8191 21.5939 39.8191H20.7152ZM21.7464 40.9778C23.1214 40.9778 24.0652 40.1853 24.0652 39.0428C24.0652 37.9178 23.1202 37.1078 21.7464 37.1078H19.1989V43.1516H20.7064V40.9778H21.7464ZM28.0177 43.1528H29.6777L28.3039 40.7053C29.1339 40.4416 29.6402 39.8178 29.6402 39.0003C29.6402 37.9253 28.7814 37.1078 27.4452 37.1078H24.7639V43.1516H26.2714V40.9016H26.8064L28.0177 43.1516V43.1528ZM26.2714 39.7428V38.2753H27.1589C27.7789 38.2753 28.1127 38.5578 28.1127 39.0091C28.1127 39.4353 27.7789 39.7428 27.1589 39.7428H26.2714V39.7428ZM17.2939 1.82031L17.8152 3.29531H19.5027L18.1377 4.20656L18.6589 5.68156L17.2939 4.76906L15.9277 5.68156L16.4502 4.20656L15.0839 3.29406H16.7714L17.2939 1.82031ZM17.2939 26.0878L17.8152 27.5628H19.5027L18.1377 28.4753L18.6589 29.9503L17.2939 29.0378L15.9277 29.9503L16.4502 28.4753L15.0839 27.5628H16.7714L17.2939 26.0878ZM24.2377 4.02656L24.7589 5.50156H26.4477L25.0814 6.41281L25.6039 7.88781L24.2377 6.97531L22.8714 7.88781L23.3939 6.41281L22.0277 5.50031H23.7164L24.2377 4.02656ZM29.9214 8.20906L30.4414 9.68406H32.1302L30.7652 10.5953L31.2864 12.0703L29.9214 11.1578L28.5552 12.0703L29.0764 10.5953L27.7102 9.68281H29.3977L29.9214 8.20781V8.20906ZM29.9214 20.0216L30.4427 21.4966H32.1302L30.7652 22.4078L31.2864 23.8828L29.9214 22.9703L28.5552 23.8828L29.0764 22.4078L27.7102 21.4953H29.3989L29.9214 20.0203V20.0216ZM4.66266 8.20906L5.18516 9.68406H6.87266L5.50766 10.5953L6.02891 12.0703L4.66266 11.1578L3.29766 12.0703L3.81891 10.5953L2.45266 9.68281H4.14141L4.66266 8.20781V8.20906ZM31.1839 13.9541L31.7052 15.4291H33.3927L32.0277 16.3403L32.5502 17.8153L31.1839 16.9041L29.8177 17.8153L30.3402 16.3403L28.9739 15.4278H30.6614L31.1839 13.9541ZM3.40266 13.9541L3.92391 15.4291H5.61141L4.24516 16.3403L4.76766 17.8153L3.40266 16.9041L2.03641 17.8153L2.55766 16.3403L1.19141 15.4278H2.88016L3.40266 13.9541ZM4.66391 20.0216L5.18516 21.4966H6.87266L5.50766 22.4078L6.02891 23.8828L4.66391 22.9703L3.29766 23.8828L3.81891 22.4078L2.45266 21.4953H4.14141L4.66391 20.0203V20.0216ZM25.5014 24.9841L26.0227 26.4591H27.7102L26.3452 27.3716L26.8677 28.8466L25.5014 27.9341L24.1352 28.8466L24.6577 27.3716L23.2914 26.4591H24.9789L25.5014 24.9841ZM10.3464 4.02656L10.8677 5.50156H12.5552L11.1902 6.41281L11.7114 7.88781L10.3464 6.97531L8.98016 7.88781L9.50141 6.41281L8.13641 5.50031H9.82391L10.3464 4.02656ZM9.08391 24.9841L9.60641 26.4591H11.2939L9.92891 27.3716L10.4502 28.8466L9.08391 27.9341L7.71891 28.8466L8.24016 27.3716L6.87391 26.4591H8.56141L9.08391 24.9841ZM12.8202 15.0003C12.8202 14.7066 13.0877 14.4678 13.4164 14.4678H21.1689C21.4989 14.4678 21.7652 14.7053 21.7652 15.0003V19.7503C21.7652 20.0453 21.4989 20.2841 21.1689 20.2841H13.4164C13.0877 20.2841 12.8202 20.0453 12.8202 19.7503V15.0003Z" fill="black"/>
                <path d="M16.4825 18.7141L15.3062 17.7466C15.2755 17.7239 15.2505 17.6944 15.2332 17.6603C15.216 17.6262 15.207 17.5885 15.207 17.5503C15.207 17.5121 15.216 17.4745 15.2332 17.4404C15.2505 17.4063 15.2755 17.3767 15.3062 17.3541C15.3745 17.3014 15.4583 17.2726 15.5445 17.2722C15.6308 17.2717 15.7148 17.2996 15.7837 17.3516L15.785 17.3541L16.7637 18.1553L19.1012 16.2366C19.1695 16.1847 19.2528 16.1565 19.3385 16.1563C19.4242 16.156 19.5077 16.1838 19.5762 16.2353L19.58 16.2366C19.611 16.2595 19.6362 16.2893 19.6536 16.3237C19.6709 16.3581 19.68 16.3961 19.68 16.4347C19.68 16.4732 19.6709 16.5112 19.6536 16.5457C19.6362 16.5801 19.611 16.6099 19.58 16.6328L17.045 18.7128C16.9647 18.7744 16.8665 18.808 16.7654 18.8085C16.6642 18.8089 16.5657 18.7762 16.485 18.7153L16.4825 18.7128V18.7141Z" fill="black"/>
                <path d="M19.4006 14.6012V13.1375C19.4006 12.1637 18.5169 11.375 17.4256 11.375C16.3369 11.375 15.4531 12.1637 15.4531 13.1375V14.6" stroke="black" strokeWidth="2.5"/>
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-black font-jakarta text-xs md:text-sm font-medium">
              {footerData.copyright_text}
            </p>
            <p className="text-neutral-400 font-jakarta text-xs">All rights reserved.</p>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-10 flex-1">
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-black font-jakarta text-base md:text-lg font-bold">Platform</h4>
            <div className="flex flex-col gap-3">
              {platformLinks.map((item: string, idx: number) => (
                <p key={idx} className="text-neutral-500 hover:text-nexus-600 transition-colors cursor-pointer font-jakarta text-xs md:text-sm">
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-black font-jakarta text-base md:text-lg font-bold">Resources</h4>
            <div className="flex flex-col gap-3">
              {resourcesLinks.map((item: string, idx: number) => (
                <p key={idx} className="text-neutral-500 hover:text-nexus-600 transition-colors cursor-pointer font-jakarta text-xs md:text-sm">
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-black font-jakarta text-base md:text-lg font-bold">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {quickLinks.map((item: string, idx: number) => (
                <p key={idx} className="text-neutral-500 hover:text-nexus-600 transition-colors cursor-pointer font-jakarta text-xs md:text-sm">
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-black font-jakarta text-base md:text-lg font-bold">Lets Talk</h4>
            <div className="flex flex-col gap-3">
              {letsTalkLinks.map((item: string, idx: number) => (
                <p key={idx} className="text-neutral-500 hover:text-nexus-600 transition-colors cursor-pointer font-jakarta text-xs md:text-sm">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Socials & Legal */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center pt-8 border-t border-neutral-100 gap-6">
        {/* Social Icons */}
        <div className="flex items-center gap-6">
          <a href="#" className="hover:opacity-70 transition-opacity">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="black"><path d="M19 3C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19ZM18.5 18.5V13.2C18.5 12.3354 18.1565 11.5062 17.5452 10.8948C16.9338 10.2835 16.1046 9.94 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17C14.6813 12.17 15.0374 12.3175 15.2999 12.5801C15.5625 12.8426 15.71 13.1987 15.71 13.57V18.5H18.5ZM6.88 8.56C7.32556 8.56 7.75288 8.383 8.06794 8.06794C8.383 7.75288 8.56 7.32556 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19C6.43178 5.19 6.00193 5.36805 5.68499 5.68499C5.36805 6.00193 5.19 6.43178 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56ZM8.27 18.5V10.13H5.5V18.5H8.27Z"/></svg>
          </a>
          <a href="#" className="hover:opacity-70 transition-opacity">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3C18.76 3 21 5.24 21 8V16C21 18.76 18.76 21 16 21H8C5.24 21 3 18.76 3 16V8C3 5.24 5.24 3 8 3H12H16Z"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1"/></svg>
          </a>
          <a href="#" className="hover:opacity-70 transition-opacity">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="black"><path d="M18.9 1.125H22.5806L14.5406 10.3376L24 22.8759H16.5943L10.7897 15.273L4.15543 22.8759H0.471429L9.07029 13.0187L0 1.12671H7.59429L12.8331 8.07471L18.9 1.125ZM17.6057 20.6679H19.6457L6.48 3.21814H4.29257L17.6057 20.6679Z"/></svg>
          </a>
        </div>

        {/* Legal Links */}
        <div className="flex items-center gap-8">
          <p className="text-black hover:text-nexus-600 transition-colors cursor-pointer font-jakarta text-sm font-medium">Terms of Use</p>
          <p className="text-black hover:text-nexus-600 transition-colors cursor-pointer font-jakarta text-sm font-medium">Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}
