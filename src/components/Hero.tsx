import React from 'react';

const Hero = () => {
  return (
    <section
      className="flex flex-col lg:flex-row justify-center items-center overflow-hidden relative min-h-[900px] w-full px-16 py-0 max-md:max-w-full max-md:px-5 transition-all"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/60 pointer-events-none"></div>
      <div className="relative max-w-screen-xl self-stretch flex min-w-60 w-full flex-1 shrink basis-[0%] my-auto max-md:max-w-full animate-fade-in flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
        {/* Image Section */}
        <div className="flex-shrink-0 flex justify-center items-center lg:items-start w-full lg:w-[420px] mb-10 lg:mb-0">
          <img
            src="/insta.jpg"
            alt="Instagram Automation"
            className="rounded-2xl border-4 border-white/80 shadow-xl object-cover w-[340px] h-[340px] lg:w-[420px] lg:h-[420px] transition-all"
            style={{ background: "rgba(255,255,255,0.08)", padding: "12px" }}
          />
        </div>
        {/* Text Section */}
        <div className="max-w-[560px] flex flex-col justify-center items-start bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-10 lg:p-12 shadow-lg transition-all">
          <div className="w-full text-white">
            <h1
              className="text-[56px] font-extrabold leading-[67px] max-md:max-w-full max-md:text-[40px] max-md:leading-[54px] transition-all"
              style={{
                textShadow: "0 4px 24px rgba(0,0,0,0.45), 0 1.5px 8px rgba(0,0,0,0.25)",
              }}
            >
              Transform Your Instagram Engagement with Automation
            </h1>
            <p
              className="text-lg font-medium leading-[27px] mt-6 max-md:max-w-full text-white/90 transition-all"
              style={{
                textShadow: "0 2px 8px rgba(0,0,0,0.25)",
              }}
            >
              Welcome to AutoGram, where we empower your business to
              effortlessly connect with your audience on Instagram. Our
              automation tools ensure that every interaction counts, turning
              casual conversations into meaningful opportunities.
            </p>
          </div>
          <div className="flex gap-4 text-base font-normal mt-8">
            <button className="justify-center items-center border bg-blue-600 flex gap-2 text-white px-6 py-3 border-solid border-blue-600 rounded-lg shadow-md max-md:px-5 hover:bg-blue-700 transition-all">
              <div className="self-stretch my-auto font-semibold">Learn More</div>
            </button>
            <button
              className="justify-center items-center border bg-white/80 flex gap-2 text-blue-700 px-6 py-3 border-solid border-blue-200 rounded-lg shadow-md max-md:px-5 hover:bg-blue-50 transition-all"
              onClick={() => window.location.href = "/dashboard"}
            >
              <div className="self-stretch my-auto font-semibold">Sign Up</div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;