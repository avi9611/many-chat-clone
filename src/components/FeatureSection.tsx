import React from 'react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeatureSectionProps {
  tagline?: string;
  title: string;
  description: string;
  features?: Feature[];
  image?: string;
  imagePosition?: 'left' | 'right';
  showActions?: boolean;
  benefits?: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({
  tagline,
  title,
  description,
  features,
  image,
  imagePosition = 'right',
  showActions = false,
  benefits
}) => {
  return (
    <section className="items-center flex w-full flex-col overflow-hidden justify-center bg-white/90 px-16 py-28 max-md:max-w-full max-md:px-5 max-md:py-[100px] border-b border-gray-100 transition-all">
      <div className="max-w-screen-xl w-full max-md:max-w-full">
        {features ? (
          <div className="max-w-screen-xl flex w-full flex-col max-md:max-w-full">
            <div className="max-w-screen-md items-stretch flex w-[768px] flex-col max-md:max-w-full">
              {tagline && (
                <div className="flex items-center text-base font-semibold whitespace-nowrap">
                  <div className="text-blue-700 self-stretch my-auto uppercase tracking-wider">{tagline}</div>
                </div>
              )}
              <div className="w-full mt-4 max-md:max-w-full">
                <h2 className="text-5xl font-extrabold leading-[58px] text-blue-900 max-md:max-w-full max-md:text-[40px] max-md:leading-[54px] transition-all">
                  {title}
                </h2>
                <p className="text-lg font-normal leading-[27px] mt-6 max-md:max-w-full text-gray-700 transition-all">
                  {description}
                </p>
              </div>
            </div>
            <div className="self-stretch w-full mt-20 max-md:max-w-full max-md:mt-10">
              <div className="flex w-full gap-[40px_48px] flex-wrap max-md:max-w-full">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="min-w-60 flex-1 shrink basis-[0%] p-6 rounded-xl bg-gray-50 border border-gray-100 transition-all duration-300"
                  >
                    <img
                      src={feature.icon}
                      alt={feature.title}
                      className="aspect-[1] object-contain w-12 mb-2"
                    />
                    <h3 className="text-[22px] font-semibold leading-[32px] mt-4 text-blue-800 transition-all">
                      {feature.title}
                    </h3>
                    <p className="text-base font-normal leading-6 mt-2 text-gray-700 transition-all">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            {showActions && (
              <div className="flex items-center gap-6 text-base font-normal mt-20 max-md:mt-10">
                <button className="justify-center items-center border self-stretch flex gap-2 overflow-hidden my-auto px-6 py-3 border-solid border-blue-600 text-white bg-blue-600 max-md:px-5 hover:bg-blue-700 transition-all rounded-lg">
                  <div className="text-base self-stretch my-auto font-semibold">Learn More</div>
                </button>
                <button className="self-stretch flex items-center gap-2 overflow-hidden justify-center my-auto hover:underline text-blue-700 transition-all">
                  <div className="text-base self-stretch my-auto font-semibold">Sign Up</div>
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/f5b3b53d63fcbbc177920efdeec658bccec9b68f?placeholderIfAbsent=true"
                    alt="Arrow"
                    className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
                  />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className={`flex w-full items-center gap-[40px_80px] flex-wrap max-md:max-w-full ${imagePosition === 'left' ? 'flex-row-reverse' : ''}`}>
            <div className="self-stretch min-w-60 flex-1 shrink basis-[0%] my-auto max-md:max-w-full">
              <div className="w-full max-md:max-w-full">
                <h2 className="text-[36px] font-extrabold leading-[44px] text-blue-900 max-md:max-w-full transition-all">
                  {title}
                </h2>
                <p className="text-lg font-normal leading-[27px] mt-6 max-md:max-w-full text-gray-700 transition-all">
                  {description}
                </p>
              </div>
              {benefits && (
                <div className="w-full mt-8 max-md:max-w-full">
                  <div className="flex w-full gap-6 flex-wrap py-2 max-md:max-w-full">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="min-w-60 flex-1 shrink basis-[0%]">
                        <img
                          src={benefit.icon}
                          alt={benefit.title}
                          className="aspect-[1] object-contain w-10 mb-2"
                        />
                        <h3 className="text-lg font-semibold leading-[1.4] mt-2 text-blue-800">
                          {benefit.title}
                        </h3>
                        <p className="text-base font-normal leading-6 mt-2 text-gray-700">
                          {benefit.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {image && (
              <img
                src={image}
                alt="Feature illustration"
                className="aspect-[15/16] object-contain w-full self-stretch min-w-60 flex-1 shrink basis-[0%] my-auto max-md:max-w-full rounded-2xl border-4 border-blue-200 animate-float shadow-lg transition-transform duration-500 hover:scale-105"
                style={{ animationDuration: '3s' }}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeatureSection;

// Add float animation for feature images
// Tailwind doesn't have animate-float by default, so add keyframes via global CSS if not present