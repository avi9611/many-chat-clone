import React, { useState } from 'react';

const Header = () => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  const services = [
    {
      category: "Explore Our Services",
      items: [
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/b0b4a71eedea8f5cb0cba4e06cb54300a1634dd5?placeholderIfAbsent=true",
          title: "Service One",
          description: "Automate Your Engagement Today"
        },
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/340ffed36a5e6777d3338369aa533e8a5181670d?placeholderIfAbsent=true",
          title: "Service Two",
          description: "Boost Your Instagram Presence"
        },
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/a166c10b90ef69678ca6f746f14c2aaacc647cf8?placeholderIfAbsent=true",
          title: "Service Three",
          description: "Engage With Your Audience"
        },
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/9e4fce0853a6c689e7f3b4ee2e7df7cd797fc584?placeholderIfAbsent=true",
          title: "Service Four",
          description: "Streamline Your Responses"
        }
      ]
    },
    {
      category: "More Offerings",
      items: [
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/1dab5af4bb9417b292b651b0ca9e22c6c2b99a36?placeholderIfAbsent=true",
          title: "Service Five",
          description: "Enhance Customer Interaction"
        },
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/1c218e8e1978d328095231a7e7bf7f10e8fcb01f?placeholderIfAbsent=true",
          title: "Service Six",
          description: "Optimize Your Marketing Strategy"
        },
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/3113e0dce3d5818855e56254f8c1f24f561f8f6f?placeholderIfAbsent=true",
          title: "Service Seven",
          description: "Drive More Sales"
        },
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/ebe70d59106a3f849cf0f303bdfb2f6a97406254?placeholderIfAbsent=true",
          title: "Service Eight",
          description: "Increase Brand Awareness"
        }
      ]
    },
    {
      category: "Additional Services",
      items: [
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/7f6ccb1ff942d6550562e7b37cb52bd86d6996eb?placeholderIfAbsent=true",
          title: "Service Nine",
          description: "Tailored Solutions For You"
        },
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/56d6d66b2434cd174c0b9f4057cf77427d56c45a?placeholderIfAbsent=true",
          title: "Service Ten",
          description: "Expert Guidance Available"
        },
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/d8df40b35dd0f95ec7fcc190b6e9bff3863feab4?placeholderIfAbsent=true",
          title: "Service Eleven",
          description: "Join Our Community"
        },
        {
          icon: "https://api.builder.io/api/v1/image/assets/TEMP/861b97cc1b5d1a02a483e2a88f1e83245836d401?placeholderIfAbsent=true",
          title: "Service Twelve",
          description: "Stay Updated With Us"
        }
      ]
    }
  ];

  const quickLinks = ["Link A", "Link B", "Link C", "Link D", "Link E"];

  return (
    <header className="w-full overflow-hidden bg-white/80 shadow-md border-b border-gray-200">
      <nav className="justify-between items-center flex min-h-[72px] w-full overflow-hidden text-base font-normal px-16 py-0 max-md:max-w-full max-md:px-5 transition-all">
        <div className="self-stretch flex min-w-60 w-full items-center gap-[40px_100px] justify-between flex-wrap flex-1 shrink basis-[0%] my-auto max-md:max-w-full">
          <div className="self-stretch flex min-w-60 items-center gap-6 text-black flex-wrap my-auto max-md:max-w-full">
            <img
              src="/insta.jpg"
              alt="AutoGram Logo"
              className="aspect-[2.33] object-contain w-[84px] self-stretch shrink-0 my-auto transition-transform duration-300"
            />
            <div className="self-stretch flex min-w-60 items-center gap-8 overflow-hidden my-auto">
              <div className="self-stretch flex gap-2.5 my-auto">
                <div className="text-black text-base">Home Page</div>
              </div>
              <div className="self-stretch flex gap-2.5 whitespace-nowrap my-auto">
                <div className="text-black text-base">Features</div>
              </div>
              <div className="self-stretch flex gap-2.5 whitespace-nowrap my-auto">
                <div className="text-black text-base">Pricing</div>
              </div>
              <div className="self-stretch flex gap-2.5 whitespace-nowrap my-auto">
                <button
                  className="flex items-center gap-1 justify-center"
                  onMouseEnter={() => setIsMegaMenuOpen(true)}
                  onMouseLeave={() => setIsMegaMenuOpen(false)}
                >
                  <div className="text-black text-base self-stretch my-auto">Support</div>
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/28158ffe10c1d893ef48c26956ca51277d5ba54a?placeholderIfAbsent=true"
                    alt="Dropdown arrow"
                    className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
                  />
                </button>
              </div>
            </div>
          </div>
          <div className="self-stretch flex items-center gap-4 whitespace-nowrap justify-center my-auto">
            <button className="justify-center items-center border self-stretch flex gap-2 text-blue-700 bg-white my-auto px-5 py-2 border-solid border-blue-200 rounded-lg hover:bg-blue-50 transition-all">
              <div className="text-base self-stretch my-auto font-semibold">Go</div>
            </button>
            <button className="justify-center items-center border self-stretch flex gap-2 text-white bg-blue-600 my-auto px-5 py-2 border-solid border-blue-600 rounded-lg hover:bg-blue-700 transition-all">
              <div className="text-base self-stretch my-auto font-semibold">Join</div>
            </button>
          </div>
        </div>
      </nav>
      
      {isMegaMenuOpen && (
        <div
          className="justify-center items-stretch flex w-full overflow-hidden text-gray-800 flex-wrap border-b border-gray-200 max-md:max-w-full bg-white/90 backdrop-blur-lg animate-fade-in transition-all"
          onMouseEnter={() => setIsMegaMenuOpen(true)}
          onMouseLeave={() => setIsMegaMenuOpen(false)}
        >
          <div className="flex min-w-60 gap-8 flex-wrap flex-1 shrink basis-[0%] pl-16 pr-8 py-8 max-md:max-w-full max-md:px-5">
            {services.map((serviceGroup, groupIndex) => (
              <div key={groupIndex} className="min-w-60 flex-1 shrink basis-[0%]">
                <div className="text-black text-sm font-semibold">{serviceGroup.category}</div>
                <div className="w-full mt-4">
                  {serviceGroup.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex min-h-[61px] max-w-full w-80 gap-3 py-2 hover:bg-gray-100 transition-all cursor-pointer rounded-lg">
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="aspect-[1] object-contain w-6 shrink-0"
                      />
                      <div className="min-w-60 flex-1 shrink basis-[0%]">
                        <div className="text-base font-semibold text-blue-700">{item.title}</div>
                        <div className="text-sm font-normal text-gray-700">{item.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="items-stretch flex min-w-60 flex-col text-sm justify-center w-80 bg-white pl-8 pr-16 py-8 max-md:px-5">
            <div className="w-full">
              <div className="text-black text-sm font-semibold">Quick Links</div>
              <div className="w-full font-normal mt-4">
                {quickLinks.map((link, index) => (
                  <div key={index} className="text-black text-sm mt-4 hover:underline cursor-pointer">
                    {link}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;