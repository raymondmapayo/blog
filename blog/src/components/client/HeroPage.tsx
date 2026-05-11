import React from "react";

const HeroPage = () => {
  return (
    <section className="relative w-full h-[80vh] flex items-center bg-black overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero.jpeg"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-70"
        />
      </div>

      {/* Overlay (lighter) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      {/* Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-orange-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-yellow-400/10 rounded-full blur-[140px]" />

      {/* HERO CONTENT (NOW ALIGNED WITH NAVBAR) */}
      <div className="relative z-10 w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="max-w-2xl text-left">
          <h1 className="text-white font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
            The Culinary Edge: <br />
            <span className="text-orange-400">
              Restaurants Insights & Trends
            </span>
          </h1>

          <p className="mt-6 text-gray-200 font-medium text-sm sm:text-base md:text-lg leading-relaxed">
            Expert advice on managing operations, enhancing guest experience,
            and driving growth in the modern food industry.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-start gap-4">
            <button className="px-7 py-3 rounded-full bg-orange-500 hover:bg-orange-400 text-white font-semibold shadow-lg transition transform hover:scale-105">
              Explore Blogs
            </button>

            <button className="px-7 py-3 rounded-full border border-white/30 text-white hover:bg-white/10 transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroPage;
