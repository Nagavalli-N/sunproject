
// File: src/components/Footer.jsx
import { Sun, Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react'

const Footer = ({ scrollToSection }) => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <Sun className="h-8 w-8 text-yellow-500" />
              <span className="ml-2 text-xl font-bold">Planet Sun</span>
            </div>
            <p className="text-gray-400 mb-4">
              Experience the ultimate solar adventure with breathtaking activities and cosmic wonders beyond imagination.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-gray-400 hover:text-yellow-500 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('features')}
                  className="text-gray-400 hover:text-yellow-500 transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('activities')}
                  className="text-gray-400 hover:text-yellow-500 transition-colors"
                >
                  Activities
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('register')}
                  className="text-gray-400 hover:text-yellow-500 transition-colors"
                >
                  Register
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('estimate')}
                  className="text-gray-400 hover:text-yellow-500 transition-colors"
                >
                  Cost Estimator
                </button>
              </li>
            </ul>
          </div>

          {/* Activities */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Activities</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">Solar Surface Walk</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">Corona Diving</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">Solar Flare Observation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">Zero Gravity Dining</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">Sunset on Mercury</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-yellow-500 mt-1 mr-3 flex-shrink-0" />
                <p className="text-gray-400">123 Solar Avenue, Sun City, SC 12345</p>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-yellow-500 mr-3" />
                <p className="text-gray-400">+1 (555) 123-SUN1</p>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-yellow-500 mr-3" />
                <p className="text-gray-400">info@planetsun.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-semibold mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-gray-400">Get the latest updates on new activities and special offers</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Your email address"
                className="px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 w-full md:w-64"
              />
              <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-4 py-2 rounded-r-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Planet Sun Adventures. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-yellow-500 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-yellow-500 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-yellow-500 text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;