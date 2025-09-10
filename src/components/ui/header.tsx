// src/components/Header1.tsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, MoveRight, X } from "lucide-react";

function Header1() {
  const navigationItems = [
    {
      title: "Home",
      href: "/",
      description: "",
    },
  ];

  const [isOpen, setOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger visibility after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000); // 2-second delay

    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  return (
    <header
      className={`w-full z-40 fixed top-0 left-0 bg-transparent text-white transition-all duration-1000 ease-in-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
      }`}
    >
      <div className="container relative mx-auto min-h-20 flex items-center justify-between gap-4 px-4">
        {/* Left Section: Karate Club Logo */}
        <div className="flex items-center">
          <p className="font-semibold text-white text-xl">Karate Club</p>
        </div>

        {/* Right Section: Buttons and Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden md:inline text-zinc-400 hover:text-white">
            Contact Us
          </Button>
          <div className="border-r border-zinc-700 hidden md:inline h-6"></div>
          <Button variant="ghost" className="text-zinc-400 hover:text-white hover:bg-zinc-700">
            Sign In
          </Button>
          <Button className="bg-blue-500 hover:bg-blue-600">Get Started</Button>
          <div className="lg:hidden">
            <Button variant="ghost" onClick={() => setOpen(!isOpen)} className="text-zinc-400 hover:text-white">
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="absolute top-20 left-0 w-full border-t border-zinc-700 flex flex-col bg-gray-800 shadow-lg py-4 px-4 lg:hidden">
            {navigationItems.map((item) => (
              <div key={item.title} className="flex flex-col gap-2">
                <a href={item.href} className="flex justify-between items-center py-2">
                  <span className="text-lg text-white">{item.title}</span>
                  <MoveRight className="w-4 h-4 text-zinc-400" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

export { Header1 };