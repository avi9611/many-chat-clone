import React from 'react';

const CTASection = () => {
  return (
    <section className="items-center flex w-full flex-col overflow-hidden justify-center bg-white px-16 py-28 max-md:max-w-full max-md:px-5 max-md:py-[100px]">
      <div className="max-w-screen-xl items-center flex w-full flex-col max-md:max-w-full">
        <div className="max-w-screen-md items-stretch flex w-[768px] flex-col max-md:max-w-full">
          <div className="w-full text-black text-center max-md:max-w-full">
            <h2 className="text-black text-5xl font-bold leading-[1.2] max-md:max-w-full max-md:text-[40px]">
              Experience AutoGram Today
            </h2>
            <p className="text-black text-lg font-normal mt-6 max-md:max-w-full">
              Unlock the power of automated engagement on Instagram with a
              free trial or demo.
            </p>
          </div>
          <div className="self-center flex gap-4 text-base font-normal mt-8">
            <button className="justify-center items-center border flex gap-2 text-primary-foreground bg-gradient-primary px-6 py-3 border-solid border-primary max-md:px-5 hover:opacity-90 transition-opacity">
              <div className="text-primary-foreground text-base self-stretch my-auto">Sign Up</div>
            </button>
            <button className="justify-center items-center border flex gap-2 text-primary px-6 py-3 border-solid border-primary bg-primary/10 max-md:px-5 hover:bg-primary/20 transition-colors">
              <div className="text-primary text-base self-stretch my-auto">Learn More</div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;