import { Button, Input } from "antd";

const Subscribe = () => {
  return (
    <section className="relative w-full py-36 overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src="/hero2.jpeg"
          alt="Subscribe Background"
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      {/* OVERLAY (split effect: left light, right dark orange) */}
      {/* OVERLAY (strong dark orange right focus) */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-600/20 to-orange-900/95" />

      {/* EXTRA DARK ORANGE DEPTH */}
      <div className="absolute inset-0 bg-orange-900/5" />

      {/* GLOW */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-orange-400/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-orange-600/20 rounded-full blur-[160px]" />

      {/* CONTENT */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* LEFT SIDE */}
          <div />

          {/* RIGHT SIDE */}
          <div className="flex flex-col justify-center">
            <h2 className="text-white text-4xl sm:text-5xl font-extrabold mt-3 leading-tight">
              Stay inspired!
            </h2>

            <p className="mt-2 text-white/80 font-semibold text-base sm:text-lg leading-relaxed">
              subscribes to taste your address
            </p>

            {/* EMAIL */}
            <div className="w-full bg-white rounded-full p-2 flex items-center gap-2 shadow-xl mt-4">
              <Input
                placeholder="Enter your email"
                bordered={false}
                className="flex-1 !shadow-none !text-base"
              />
              <Button
                type="primary"
                className="!bg-orange-600 hover:!bg-orange-500 !border-none !rounded-full !px-7 !h-11 !font-semibold"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
