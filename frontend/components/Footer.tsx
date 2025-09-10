import { StarHalf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-100/90 text-white mx-auto">
      <div className="container-fintech section-padding max-w-500 mx-auto px-5 md:px-8 lg:px-10 py-9 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex justify-start items-center">
              <StarHalf className="h-4 w-4 text-[#5044E5]" />
              <span className="text-xl leading-tight font-semibold text-[#5044E5]">
                BLOGPOT
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              This is your space to think out loud, to share what matters, and
              to write without filters. Whether it`s one word or a thousand,
              your story starts right here
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-start text-gray-800 lg:items-center">
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#work"
                  className=" text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className=" text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  Best Seller
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  Join a Group
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-gray-600 hover:text-fintech-secondary transition-colors"
                >
                  Offer & Deal
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-gray-600 hover:text-fintech-secondary transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col lg:items-center">
            <h3 className="font-semibold mb-4 text-gray-800 text-lg">Company</h3>
            <ul className="space-y-2">
              <li className="text-gray-500">
                <a
                  href="#home"
                  className="text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  About
                </a>
              </li>
              <li className="text-gray-500">
                <a
                  href="#faq"
                  className="text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  FAQS
                </a>
              </li>
              <li className="text-gray-500">
                <a
                  href="#contact"
                  className="text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  Contact
                </a>
              </li>
              <li className="text-gray-500">Career</li>
              <li className="text-gray-500">Community</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-800 text-lg text-gray-805">Support</h3>
            <ul className="space-y-2">
              <li className="text-gray-500">
                <a
                  href="#home"
                  className="tgray-500 hover:text-fintech-secondary transition-colors"
                >
                  Help Center
                </a>
              </li>
              <li className="text-gray-500">
                <a
                  href="#contact"
                  className="text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  Chat With Us
                </a>
              </li>
              <li className="text-gray-500">
                <a
                  href="#contact"
                  className="text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  Report a Problem
                </a>
              </li>
              <li className="text-gray-500">Privacy Policy</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-lg text-gray-800">Contact</h3>
            <ul className="space-y-2">
              <li className="text-white">
                <a
                  href="https://www.instagram.com"
                  className="text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li className="text-white">
                <a
                  href="https://www.x.com"
                  className="text-gray-500 hover:text-fintech-secondary transition-colors"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-700 text-sm">
            Built with ❤️ 2025. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
