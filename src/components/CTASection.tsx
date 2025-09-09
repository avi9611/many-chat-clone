import React from 'react';

const CTASection = () => {
  return (
    <section className="items-center flex w-full flex-col overflow-hidden justify-center bg-white/90 px-16 py-28 max-md:max-w-full max-md:px-5 max-md:py-[100px] border-b border-gray-100 transition-all">
      <div className="max-w-screen-xl items-center flex w-full flex-col max-md:max-w-full">
        <div className="max-w-screen-md items-stretch flex w-[768px] flex-col max-md:max-w-full animate-fade-in">
          <div className="w-full text-center max-md:max-w-full">
            <h2 className="text-4xl font-extrabold leading-[1.2] text-blue-900 max-md:max-w-full max-md:text-[32px] transition-all">
              Experience AutoGram Today
            </h2>
            <p className="text-lg font-normal mt-6 max-md:max-w-full text-gray-700 transition-all">
              Unlock the power of automated engagement on Instagram with a
              free trial or demo.
            </p>
          </div>
          <div className="self-center flex gap-4 text-base font-normal mt-8">
            <button
              className="justify-center items-center border flex gap-2 text-white bg-blue-600 px-6 py-3 border-solid border-blue-600 rounded-lg shadow-md max-md:px-5 hover:bg-blue-700 transition-all font-semibold"
              onClick={() => window.location.href = "/dashboard"}
            >
              <div className="text-base self-stretch my-auto">Sign Up</div>
            </button>
            <button className="justify-center items-center border flex gap-2 text-blue-700 px-6 py-3 border-solid border-blue-200 bg-white rounded-lg shadow-md max-md:px-5 hover:bg-blue-50 transition-all font-semibold">
              <div className="text-base self-stretch my-auto">Learn More</div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;