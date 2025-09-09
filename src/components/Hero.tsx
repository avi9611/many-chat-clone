import React from 'react';

const Hero = () => {
  return (
    <section className="flex flex-col justify-center items-center overflow-hidden relative min-h-[900px] w-full px-16 py-0 max-md:max-w-full max-md:px-5 bg-gradient-hero">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-screen-xl self-stretch flex min-w-60 w-full flex-col flex-1 shrink basis-[0%] my-auto max-md:max-w-full">
        <div className="max-w-[560px] items-stretch flex w-[560px] flex-col max-md:max-w-full">
          <div className="w-full text-white max-md:max-w-full">
            <h1 className="text-[56px] font-bold leading-[67px] max-md:max-w-full max-md:text-[40px] max-md:leading-[54px]">
              Transform Your Instagram Engagement with Automation
            </h1>
            <p className="text-lg font-normal leading-[27px] mt-6 max-md:max-w-full">
              Welcome to AutoGram, where we empower your business to
              effortlessly connect with your audience on Instagram. Our
              automation tools ensure that every interaction counts, turning
              casual conversations into meaningful opportunities.
            </p>
          </div>
          <div className="flex gap-4 text-base font-normal mt-8">
            <button className="justify-center items-center border bg-white flex gap-2 text-primary px-6 py-3 border-solid border-white max-md:px-5 hover:bg-gray-100 transition-colors">
              <div className="self-stretch my-auto">Learn More</div>
            </button>
            <button className="justify-center items-center border bg-secondary flex gap-2 text-secondary-foreground px-6 py-3 border-solid border-secondary max-md:px-5 hover:bg-secondary-light transition-colors">
              <div className="self-stretch my-auto">Sign Up</div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;