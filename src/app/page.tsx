'use client';
// Landing page migrated from pages/index.tsx to app/page.tsx for Next.js app directory routing

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeatureSection from '@/components/FeatureSection';
import TestimonialSection from '@/components/TestimonialSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import PricingSection from '@/components/PricingSection';

export default function Home() {
  const mainFeatures = [
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/6e897a51f4437e90c9c10a467e1a7ba01f77857d?placeholderIfAbsent=true",
      title: "Keyword-Triggered Responses for Instant Engagement",
      description: "Respond instantly to your audience with tailored messages."
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/5b04bd239b1920d75b3268115049d899c0793428?placeholderIfAbsent=true",
      title: "Seamless Comment Interactions for Enhanced Connection",
      description: "Like and reply to comments without missing a beat."
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/3ec1f8cbed7911cc8c48192da07c148a67a6a4cf?placeholderIfAbsent=true",
      title: "Engagement Analytics to Measure Your Success",
      description: "Track your performance and optimize your strategy."
    }
  ];

  const benefits = [
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/650916bce438e5310be0a9ca4a7db282341dc4c4?placeholderIfAbsent=true",
      title: "Time Savings",
      description: "Focus on strategy while AutoGram handles your audience interactions seamlessly."
    },
    {
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/c28bfd1a9222c17697e7c876e278344ae395a8a6?placeholderIfAbsent=true",
      title: "Increased Engagement",
      description: "Engage your followers instantly with automated responses and personalized interactions."
    }
  ];

  return (
    <div className="overflow-hidden animate-fade-in transition-all duration-700">
      <Header />

      <main className="transition-all duration-700 bg-white/70 rounded-3xl shadow-xl mx-auto max-w-7xl mt-6 mb-10 p-2 md:p-8 animate-fade-in">
        <Hero />

        <FeatureSection
          title="Unlock Seamless Engagement with AI-Driven Messaging and Comment Automation"
          description="AutoGram's AI-driven messaging ensures prompt and personalized responses to your audience, enhancing customer satisfaction. Additionally, our comment automation feature allows you to effortlessly engage with users, turning every interaction into a valuable opportunity."
          image="https://api.builder.io/api/v1/image/assets/TEMP/a0a31c5c07dbabcfc04bfb9db7220475119ecfb3?placeholderIfAbsent=true"
          imagePosition="right"
        />

        <FeatureSection
          tagline="Features"
          title="Unlock the Power of Instagram Engagement"
          description="AutoGram offers a suite of features designed to enhance your Instagram marketing strategy. From automated responses to insightful analytics, we help you engage your audience effortlessly."
          features={mainFeatures}
          showActions={true}
        />

        <FeatureSection
          title="Unlock the Power of Instagram Engagement with AutoGram's Automation Solutions"
          description="With AutoGram, save valuable time by automating your Instagram interactions. Experience a boost in engagement and conversion rates as you connect with your audience effortlessly."
          image="https://api.builder.io/api/v1/image/assets/TEMP/a0a31c5c07dbabcfc04bfb9db7220475119ecfb3?placeholderIfAbsent=true"
          imagePosition="right"
          benefits={benefits}
        />

        <TestimonialSection />

        <PricingSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
