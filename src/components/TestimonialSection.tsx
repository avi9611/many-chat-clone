import React from 'react';

const TestimonialSection = () => {
  const stars = Array(5).fill(0);

  return (
    <section className="items-center flex w-full flex-col overflow-hidden justify-center animated-bg px-16 py-28 max-md:max-w-full max-md:px-5 max-md:py-[100px] transition-all">
      <div className="max-w-screen-xl items-center flex w-full flex-col max-md:max-w-full">
        <div className="max-w-screen-md items-center flex w-[768px] flex-col overflow-hidden max-md:max-w-full animate-fade-in">
          <div className="flex gap-1 overflow-hidden">
            {stars.map((_, index) => (
              <img
                key={index}
                src="https://api.builder.io/api/v1/image/assets/TEMP/29a7eede0e1d33260809b44db760f0314dfebbeb?placeholderIfAbsent=true"
                alt="Star rating"
                className="aspect-[1.05] object-contain w-5 fill-yellow-400 shrink-0 drop-shadow-md"
              />
            ))}
          </div>
          <blockquote className="self-stretch text-center text-2xl font-extrabold leading-[34px] mt-8 max-md:max-w-full bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg transition-all">
            "AutoGram transformed our Instagram strategy. The automated
            responses have significantly increased our engagement rates!"
          </blockquote>
          <div className="flex items-center gap-5 text-base text-gray-900 mt-8 max-md:max-w-full">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/aca0d2ba905d96428f4f9561484a9a52b1c1408f?placeholderIfAbsent=true"
              alt="Jane Doe"
              className="aspect-[1] object-contain w-14 self-stretch shrink-0 my-auto rounded-full shadow-lg"
            />
            <div className="self-stretch my-auto">
              <div className="text-base font-bold text-pink-600">Jane Doe</div>
              <div className="text-base font-medium text-cyan-700">Marketing Director, ABC Corp</div>
            </div>
            <div className="border self-stretch w-0 shrink-0 h-[61px] bg-cyan-400 my-auto border-cyan-400 border-solid" />
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/249f7a998a9bffd8ffa2ccb78658500fcd52d730?placeholderIfAbsent=true"
              alt="Company logo"
              className="aspect-[2.5] object-contain w-[120px] self-stretch shrink-0 my-auto drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;