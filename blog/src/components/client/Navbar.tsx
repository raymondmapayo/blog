import { Button, Drawer } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Blogs", path: "/blogs" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <header className="z-50 fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-md border-b border-gray-100">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-3">
        {/* LOGO */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm">
            <img
              src="/bloglogo.jpeg"
              alt="Blog Logo"
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="text-lg sm:text-xl md:text-2xl font-extrabold text-orange-600 whitespace-nowrap">
            BlogSphere
          </h1>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-10 text-gray-600 font-medium">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="relative hover:text-orange-500 transition group"
            >
              {item.label}

              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-orange-500 transition-all group-hover:w-full rounded-full" />
            </Link>
          ))}

          <Button
            type="primary"
            className="!bg-orange-500 hover:!bg-orange-400 !border-none !rounded-full !px-6 !font-semibold"
          >
            Get Started
          </Button>
        </nav>

        {/* MOBILE BUTTON */}
        <div className="md:hidden">
          <Button
            type="text"
            icon={<MenuOutlined className="text-2xl text-gray-700" />}
            onClick={() => setIsMenuOpen(true)}
          />
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <Drawer
        placement="right"
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        width={260}
        closable={false}
      >
        <div className="flex flex-col gap-6 mt-10">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-medium text-gray-700 hover:text-orange-500 transition"
            >
              {item.label}
            </Link>
          ))}

          <Button
            type="primary"
            className="!bg-orange-500 hover:!bg-orange-400 !border-none !rounded-full mt-4"
          >
            Get Started
          </Button>
        </div>
      </Drawer>
    </header>
  );
};

export default Navbar;
