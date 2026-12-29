import TrackedLink from "@/components/TrackedLink";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-white py-16 md:py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Main Section */}
        <div className="text-center mb-16">
          <h3 className="text-2xl md:text-4xl font-bold mb-6 leading-tight">
            The Invisible Engineering Team Behind Marketing Agencies.
          </h3>

          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8 font-light">
            BBS works behind your agency brand to scope, build, test, launch, and maintain client websites, e-commerce stores, and web applications. Your agency leads the client relationship; our team delivers under your brand.
          </p>

          {/* Social Handles */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 mb-12">
            <a
              href="https://www.linkedin.com/company/buildbeyondstudio/"
              target="_blank"
              rel="noopener me"
              className="flex items-center gap-3 text-gray-400 hover:text-[#E8A020] transition-colors group whitespace-nowrap"
            >
              <svg
                className="w-6 h-6 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
              </svg>
              <span className="font-medium">Build Beyond Studio</span>
            </a>

            <a
              href="https://www.linkedin.com/in/ankush-kumar-gupta-191b923b1/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-gray-400 hover:text-[#E8A020] transition-colors group whitespace-nowrap"
            >
              <svg
                className="w-6 h-6 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
              </svg>
              <span className="font-medium">Founder — LinkedIn</span>
            </a>

            <a
              href="https://github.com/buildbeyondstudio"
              target="_blank"
              rel="noopener me"
              className="flex items-center gap-3 text-gray-400 hover:text-[#E8A020] transition-colors group whitespace-nowrap"
            >
              <svg
                className="w-6 h-6 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="font-medium">buildbeyondstudio</span>
            </a>

            <a
              href="https://www.goodfirms.co/company/build-beyond-studio"
              target="_blank"
              rel="noopener me"
              className="text-gray-400 hover:text-[#E8A020] transition-colors font-medium whitespace-nowrap"
            >
              GoodFirms
            </a>

            <a
              href="https://clutch.co/profile/build-beyond-studio"
              target="_blank"
              rel="noopener me"
              className="text-gray-400 hover:text-[#E8A020] transition-colors font-medium whitespace-nowrap"
            >
              Clutch
            </a>

            <a
              href="https://dev.to/buildbeyondstudio"
              target="_blank"
              rel="noopener me"
              className="text-gray-400 hover:text-[#E8A020] transition-colors font-medium whitespace-nowrap"
            >
              DEV Community
            </a>

            <a
              href="https://maps.app.goo.gl/YkMpwStctPzsLB7w7"
              target="_blank"
              rel="noopener me"
              className="text-gray-400 hover:text-[#E8A020] transition-colors font-medium whitespace-nowrap"
            >
              Google Maps
            </a>

            <a
              href="https://www.instagram.com/buildbeyondstudio/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-gray-400 hover:text-[#E8A020] transition-colors group whitespace-nowrap"
            >
              <svg
                className="w-6 h-6 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">buildbeyondstudio</span>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-400 mb-8">
            <div className="text-center md:text-left">
              <h4 className="text-white font-bold mb-4 text-base">Core Services</h4>
              <div className="flex flex-col gap-2">
                <Link href="/white-label-web-development" className="hover:text-white transition-colors font-semibold text-[#E8A020]">White-Label Overview Pillar</Link>
                <Link href="/white-label-web-development-uk" className="hover:text-white transition-colors text-xs text-gray-300">White-label web development for UK agencies</Link>
                <Link href="/services/website-development" className="hover:text-white transition-colors">Web &amp; Web App Development</Link>
                <Link href="/services/online-store-development" className="hover:text-white transition-colors">E-commerce &amp; Headless Stores</Link>
                <Link href="/services/tracking-conversion-setup" className="hover:text-white transition-colors">Tracking &amp; Conversion Setup</Link>
                <Link href="/services/dedicated-development-pod" className="hover:text-white transition-colors">Dedicated Development Pod</Link>
                <Link href="/services/website-app-maintenance" className="hover:text-white transition-colors">Website &amp; App Maintenance</Link>
                <Link href="/services" className="hover:text-white transition-colors text-xs text-[#C8860A] font-semibold mt-1">View all services &amp; capabilities →</Link>
              </div>
            </div>
            <div className="text-center md:text-left">
              <h4 className="text-white font-bold mb-4 text-base">Company &amp; Process</h4>
              <div className="flex flex-col gap-2">
                <Link href="/about" className="hover:text-white transition-colors">About BBS</Link>
                <Link href="/how-we-partner" className="hover:text-white transition-colors">How We Partner</Link>
                <Link href="/pricing-model" className="hover:text-white transition-colors">Pricing Model</Link>
                <Link href="/trust" className="hover:text-white transition-colors">Trust Centre</Link>
                <Link href="/our-work" className="hover:text-white transition-colors">Selected Builds</Link>
                <Link href="/success-stories" className="hover:text-white transition-colors">Success Stories</Link>
                <Link href="/case-studies" className="hover:text-white transition-colors">Case Studies</Link>
                <Link href="/contact" className="hover:text-white transition-colors">Send a Project Brief</Link>
                <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
              </div>
            </div>
            {/* Contact + Address */}
            <div className="text-center md:text-right text-gray-300 font-light tracking-wide leading-relaxed">
              <h4 className="text-white font-bold mb-4 text-base">Contact</h4>
              <p>
                <a
                  href="mailto:admin@buildbeyondstudio.com"
                  className="hover:text-white transition-colors"
                >
                  admin@buildbeyondstudio.com
                </a>
              </p>
              <p className="text-xs text-gray-400 mt-1">+917697339962</p>
              <p className="mt-2 text-xs text-gray-400">Khaspara Baniayapar Nawanagar</p>
              <p className="text-xs text-gray-400">Ambikapur, Chhattisgarh</p>
              <p className="text-xs text-gray-400">497001, India</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between text-xs text-gray-500 border-t border-white/5 pt-6">
            <p>&copy; {new Date().getFullYear()} Build Beyond Studio. All rights reserved.</p>
            <p className="mt-2 md:mt-0">
              <Link href="/ambikapur" className="text-gray-400 hover:text-white transition-colors mr-3">Ambikapur Office</Link> | <Link href="/training-programs" className="text-gray-400 hover:text-white transition-colors mx-3">Training Programs</Link> | <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors mx-3">Privacy Policy</Link> | <Link href="/terms" className="text-gray-400 hover:text-white transition-colors ml-3">Terms of Service</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
