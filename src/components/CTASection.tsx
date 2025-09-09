import React from 'react';

const CTASection = () => {
  return (
    <section className="items-center flex w-full flex-col overflow-hidden justify-center animated-bg px-16 py-28 max-md:max-w-full max-md:px-5 max-md:py-[100px] transition-all">
      <div className="max-w-screen-xl items-center flex w-full flex-col max-md:max-w-full">
        <div className="max-w-screen-md items-stretch flex w-[768px] flex-col max-md:max-w-full animate-fade-in">
          <div className="w-full text-center max-md:max-w-full">
            <h2 className="bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-400 bg-clip-text text-transparent text-5xl font-extrabold leading-[1.2] max-md:max-w-full max-md:text-[40px] drop-shadow-lg transition-all">
              Experience AutoGram Today
            </h2>
            <p className="text-lg font-medium mt-6 max-md:max-w-full text-gray-800 transition-all">
              Unlock the power of automated engagement on Instagram with a
              free trial or demo.
            </p>
          </div>
          <div className="self-center flex gap-4 text-base font-normal mt-8">
            <button className="justify-center items-center border flex gap-2 text-white bg-gradient-to-r from-cyan-400 via-yellow-400 to-pink-500 px-6 py-3 border-solid border-cyan-400 rounded-xl shadow-lg max-md:px-5 hover:from-pink-500 hover:to-cyan-400 hover:scale-105 transition-all font-semibold">
              <div className="text-base self-stretch my-auto">Sign Up</div>
            </button>
            <button className="justify-center items-center border flex gap-2 text-pink-600 px-6 py-3 border-solid border-pink-400 bg-white/80 rounded-xl shadow-lg max-md:px-5 hover:bg-pink-50 hover:scale-105 transition-all font-semibold">
              <div className="text-base self-stretch my-auto">Learn More</div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;