"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
    }`}>
    <div className="container-custom">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
        <div className="w-32 h-auto">
          <Image
            src="/images/MARClogo.png"
            alt="MARC Glocal Logo"
      width={160}   // adjust width
      height={60}   // adjust height
      className="object-contain"
      priority
    />
  </div>
</Link>

<nav className="hidden lg:flex items-center gap-8">
  <Link href="/" className="text-gray-700 hover:text-primary-600 transition font-medium">
  Home
</Link>
<Link href="/about" className="text-gray-700 hover:text-primary-600 transition font-medium">
About Us
</Link>
<div className="relative group">
  <button className="text-gray-700 hover:text-primary-600 transition font-medium flex items-center gap-1">
    Services
    <ChevronDown size={16} />
  </button>
  <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
    <Link href="/services/strategy" className="block px-6 py-3 hover:bg-gray-50 text-gray-700 hover:text-primary-600">
    Growth Strategy
  </Link>
  <Link href="/services/market-research" className="block px-6 py-3 hover:bg-gray-50 text-gray-700 hover:text-primary-600">
  Market Research
</Link>
<Link href="/services/ma" className="block px-6 py-3 hover:bg-gray-50 text-gray-700 hover:text-primary-600">
M&A Advisory
</Link>
<Link href="/services/internationalization" className="block px-6 py-3 hover:bg-gray-50 text-gray-700 hover:text-primary-600">
Internationalization
</Link>
</div>
</div>
<Link href="/industries" className="text-gray-700 hover:text-primary-600 transition font-medium">
Industries
</Link>
<Link href="/insights" className="text-gray-700 hover:text-primary-600 transition font-medium">
Insights
</Link>
<Link href="/contact" className="btn-primary">
Contact Us
</Link>
</nav>

<button 
  className="lg:hidden text-gray-700"
  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
>
  {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
  </button>
</div>

{mobileMenuOpen && (
  <nav className="lg:hidden mt-6 pb-6 space-y-4">
    <Link href="/" className="block py-2 text-gray-700 hover:text-primary-600">Home</Link>
    <Link href="/about" className="block py-2 text-gray-700 hover:text-primary-600">About Us</Link>
    <Link href="/services" className="block py-2 text-gray-700 hover:text-primary-600">Services</Link>
    <Link href="/industries" className="block py-2 text-gray-700 hover:text-primary-600">Industries</Link>
    <Link href="/insights" className="block py-2 text-gray-700 hover:text-primary-600">Insights</Link>
    <Link href="/contact" className="block btn-primary text-center">Contact Us</Link>
  </nav>
  )}
</div>
</header>
);
}
