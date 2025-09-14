import { FC } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaDumbbell,
} from "react-icons/fa";

const Footer: FC = () => {
  return (
    <footer className="bg-[#0D1B2A] text-gray-300 py-10 px-6 md:px-16 rounded-t-3xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
          <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
            BodyGearHub
          </h3>
          <p className="text-sm leading-relaxed">
            BodyGearHub is your one-stop shop for premium gym accessories,
            supplements, mobility gear, and equipment – helping you train
            smarter, recover better, and perform stronger.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Shop</h3>
          <ul className="space-y-2">
            <li><a href="/shop/accessories" className="hover:text-yellow-400">Gym Accessories</a></li>
            <li><a href="/shop/supplements" className="hover:text-yellow-400">Supplements</a></li>
            <li><a href="/shop/mobility" className="hover:text-yellow-400">Mobility Gear</a></li>
            <li><a href="/shop/equipment" className="hover:text-yellow-400">Equipment</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Customer Support</h3>
          <ul className="space-y-2">
            <li><a href="/faq" className="hover:text-yellow-400">FAQ</a></li>
            <li><a href="/shipping" className="hover:text-yellow-400">Shipping & Delivery</a></li>
            <li><a href="/return-policy" className="hover:text-yellow-400">Return Policy</a></li>
            <li><a href="/contact" className="hover:text-yellow-400">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Stay Connected</h3>
          <p className="text-sm mb-4">
            Follow BodyGearHub for training tips, gear updates,
            and exclusive offers.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-full bg-gray-700 hover:bg-yellow-500 transition" aria-label="Facebook">
              <FaFacebookF className="text-xl" />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-700 hover:bg-yellow-500 transition" aria-label="Twitter">
              <FaTwitter className="text-xl" />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-700 hover:bg-yellow-500 transition" aria-label="LinkedIn">
              <FaLinkedinIn className="text-xl" />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-700 hover:bg-yellow-500 transition" aria-label="Instagram">
              <FaInstagram className="text-xl" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
        <p>© {new Date().getFullYear()} BodyGearHub. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="/terms" className="hover:text-yellow-400">Terms of Service</a>
          <a href="/privacy" className="hover:text-yellow-400">Privacy Policy</a>
          <a href="/newsletter" className="hover:text-yellow-400">Newsletter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
