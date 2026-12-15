import { useEffect, useState } from "react";
import Link from "next/link";
import { linkedinLink } from "@/config/constants";

const headerItems = [
  { label: "Projects", href: "#projects" },
  { label: "Awards", href: "#awards" },
  { label: "Experience", href: "#experience" },
];

const CustomNavBar = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let previousScrollPosition = window.scrollY;

    const handleScroll = () => {
      const currentScrollPosition = window.scrollY;
      setIsHidden(
        currentScrollPosition > previousScrollPosition &&
          currentScrollPosition > 100,
      );
      previousScrollPosition = currentScrollPosition;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className={`sticky top-0 z-10 bg-black py-4 transition-transform ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-12">
        <p className="font-bold text-2xl text-white">Portfolio</p>
        <div className="hidden sm:flex gap-4">
          {headerItems.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
              className="relative"
            >
              {item.label}
              {hoveredItem === index && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-0.5 w-full bg-white"
                />
              )}
            </Link>
          ))}
        </div>
        <Link
          target="_blank"
          rel="noopener noreferrer"
          href={linkedinLink}
          className="hidden lg:block bg-blue-500 rounded-full py-2 px-4 text-white"
        >
          Hit Me Up
        </Link>
      </div>
    </nav>
  );
};

export default CustomNavBar;
