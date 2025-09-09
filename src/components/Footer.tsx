import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribing email:', email);
    setEmail('');
  };

  const footerSections = [
    {
      title: "Quick Links",
      links: ["About Us", "Contact Us", "Blog Posts", "Help Center", "Careers"]
    },
    {
      title: "Resources",
      links: ["Case Studies", "Webinars", "E-books", "FAQs", "Testimonials"]
    },
    {
      title: "Connect",
      links: ["Facebook", "Twitter", "Instagram", "LinkedIn", "YouTube"]
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Use", "Cookie Policy", "Accessibility", "Sitemap"]
    },
    {
      title: "Contact Us",
      links: ["Support Team", "Sales Inquiries", "Partnership Opportunities", "Media Requests", "General Inquiries"]
    }
  ];

  const socialIcons = [
    "https://api.builder.io/api/v1/image/assets/TEMP/f3219fc037fd336d68a67a4db9df1225060c0a92?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/TEMP/b2c0db7773f3eed610ed33e06471b36e3b16e5cc?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/TEMP/2f98c49dcf01518dc195ae2fef60f3acdbc46c69?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/TEMP/32b11aa3bcc95ade3062e274c91662a0fcd67fa2?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/TEMP/0df95e71944c114e9dd6f17709a762890dd09d08?placeholderIfAbsent=true"
  ];

  return (
    <footer className="items-center flex w-full flex-col overflow-hidden justify-center bg-white/90 px-16 py-20 max-md:max-w-full max-md:px-5 border-t border-gray-200 transition-all">
      <div className="max-w-screen-xl w-full max-md:max-w-full">
        <div className="flex w-full gap-[40px_100px] justify-between flex-wrap max-md:max-w-full">
          <div className="max-w-[560px] min-w-60 flex-1 shrink basis-[0%] max-md:max-w-full">
            <h3 className="text-lg font-bold text-blue-900 max-md:max-w-full transition-all">
              Subscribe to updates
            </h3>
            <p className="text-base font-normal max-md:max-w-full text-gray-700 transition-all">
              Stay informed about our latest features and offers.
            </p>
          </div>
          <div className="min-w-60 font-normal w-[400px]">
            <form onSubmit={handleSubscribe} className="flex w-full gap-4 text-base">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email here"
                className="items-center border flex min-w-60 gap-2 text-blue-900 flex-1 shrink basis-6 p-3 border-solid border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                required
              />
              <button
                type="submit"
                className="justify-center items-center border flex gap-2 text-white bg-blue-600 whitespace-nowrap px-6 py-3 border-solid border-blue-600 rounded-lg max-md:px-5 hover:bg-blue-700 transition-all font-semibold"
              >
                <div className="text-base self-stretch my-auto">Subscribe</div>
              </button>
            </form>
            <div className="flex w-full gap-1 text-xs text-gray-500 mt-3">
              <div className="text-xs">
                By subscribing you agree to our{' '}
                <a href="#" className="underline hover:no-underline">Privacy Policy.</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex w-full gap-10 flex-wrap mt-20 max-md:max-w-full max-md:mt-10">
          <div className="flex flex-col overflow-hidden flex-1 shrink basis-[0%]">
            <img
              src="/insta.jpg"
              alt="AutoGram Logo"
              className="aspect-[2.33] object-contain w-[84px] transition-transform duration-300"
            />
          </div>
          
          {footerSections.map((section, index) => (
            <div key={index} className="overflow-hidden flex-1 shrink basis-[0%]">
              <h4 className="text-base font-semibold text-blue-900">{section.title}</h4>
              <div className="w-full text-sm font-normal mt-4">
                {section.links.map((link, linkIndex) => (
                  <div key={linkIndex} className="flex w-full py-2">
                    <a
                      href="#"
                      className="text-gray-700 text-sm flex-1 shrink basis-[0%] hover:underline transition-all"
                    >
                      {link}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="w-full mt-20 max-md:max-w-full max-md:mt-10">
          <div className="border min-h-px w-full bg-gray-200 border-gray-200 border-solid max-md:max-w-full" />
          <div className="flex w-full gap-[40px_100px] justify-between flex-wrap mt-8 max-md:max-w-full">
            <div className="flex min-w-60 items-center gap-6 text-sm font-normal flex-wrap max-md:max-w-full">
              <div className="text-gray-700 text-sm self-stretch my-auto">
                © 2025 AutoGram. All rights reserved.
              </div>
              <a
                href="#"
                className="text-blue-700 text-sm underline decoration-solid decoration-auto underline-offset-auto underline self-stretch my-auto hover:no-underline"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-blue-700 text-sm underline decoration-solid decoration-auto underline-offset-auto underline self-stretch my-auto hover:no-underline"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-blue-700 text-sm underline decoration-solid decoration-auto underline-offset-auto underline self-stretch my-auto hover:no-underline"
              >
                Cookies Settings
              </a>
            </div>
            <div className="flex gap-3">
              {socialIcons.map((icon, index) => (
                <a key={index} href="#" className="hover:opacity-80 transition-opacity">
                  <img
                    src={icon}
                    alt={`Social media ${index + 1}`}
                    className="aspect-[1] object-contain w-6 shrink-0 transition-transform"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;