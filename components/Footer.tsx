import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                M
              </div>
              <div>
                <h3 className="text-2xl font-bold">MARC</h3>
                <p className="text-sm text-gray-400">Glocal</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Leading Management Consulting firm specializing in Growth Strategy, Market Research, and M&A Advisory.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-gray-400 hover:text-primary-400 transition">About Us</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-primary-400 transition">Services</Link></li>
              <li><Link href="/industries" className="text-gray-400 hover:text-primary-400 transition">Industries</Link></li>
              <li><Link href="/insights" className="text-gray-400 hover:text-primary-400 transition">Insights</Link></li>
              <li><Link href="/careers" className="text-gray-400 hover:text-primary-400 transition">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-3">
              <li><Link href="/services/strategy" className="text-gray-400 hover:text-primary-400 transition">Growth Strategy</Link></li>
              <li><Link href="/services/research" className="text-gray-400 hover:text-primary-400 transition">Market Research</Link></li>
              <li><Link href="/services/ma" className="text-gray-400 hover:text-primary-400 transition">M&A Advisory</Link></li>
              <li><Link href="/services/international" className="text-gray-400 hover:text-primary-400 transition">Internationalization</Link></li>
              <li><Link href="/services/analytics" className="text-gray-400 hover:text-primary-400 transition">Financial Analytics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-400">2nd Floor, CMM Building, Above Sarvaa Restaurant Rua de Ourém, Panaji, Goa 403001</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-primary-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-400">+91 93596 28675</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-primary-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-400">contact@marcglocal.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; 2025 MARC Glocal. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-primary-400 transition">Privacy Policy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-primary-400 transition">Terms of Service</Link>
              <Link href="/cookies" className="text-gray-400 hover:text-primary-400 transition">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
