const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden mt-15">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-orange-900 to-orange-950" />

      {/* GLOW EFFECT */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-orange-500/20 rounded-full blur-[160px]" />
      <div className="absolute bottom-[-140px] right-[-140px] w-[400px] h-[400px] bg-orange-700/30 rounded-full blur-[180px]" />

      {/* CONTENT */}
      <div className="relative z-10 w-full px-6 md:px-10 lg:px-16 py-16">
        <div className="w-full max-w-none grid grid-cols-1 md:grid-cols-4 gap-10 text-left">
          {/* BRAND */}
          <div>
            <h1 className="text-white text-2xl font-extrabold">BlogSphere</h1>
            <p className="text-white/70 mt-4 text-sm leading-relaxed">
              Discover food stories, restaurant insights, and modern culinary
              trends. Stay inspired every day.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-white/70 text-sm">
              <li className="hover:text-orange-300 cursor-pointer">Home</li>
              <li className="hover:text-orange-300 cursor-pointer">Blogs</li>
              <li className="hover:text-orange-300 cursor-pointer">About</li>
              <li className="hover:text-orange-300 cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-white/70 text-sm">
              <li className="hover:text-orange-300 cursor-pointer">Food</li>
              <li className="hover:text-orange-300 cursor-pointer">
                Restaurants
              </li>
              <li className="hover:text-orange-300 cursor-pointer">Trends</li>
              <li className="hover:text-orange-300 cursor-pointer">Recipes</li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
            <p className="text-white/70 text-sm mb-4">
              Subscribe for the latest blog updates.
            </p>

            <div className="flex bg-white rounded-full p-1 overflow-hidden">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 text-sm outline-none"
              />
              <button className="bg-orange-600 hover:bg-orange-500 text-white text-sm px-5 py-2 rounded-full font-semibold">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-white/60 text-sm">
          <p>© {new Date().getFullYear()} BlogSphere. All rights reserved.</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-orange-300 cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-orange-300 cursor-pointer">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
