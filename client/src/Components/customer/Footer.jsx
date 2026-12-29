import React from "react";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLocation } from "react-router-dom";
import ContactSupport from "./contactSupport";
import { useState } from "react";

function Footer() {

  const [supportModelVisible, setSupportModelVisible] = useState(false)

  const currentYear = new Date().getFullYear();


  return (
    <footer className="bg-gray-100 dark:bg-[#0f172a]  text-gray-700 dark:text-gray-300 pt-16">

      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-blue-600 dark:text-purple-400">
              Quick<span className="text-gray-900 dark:text-white">Hire</span>
            </h3>

            <p className="mt-3 text-sm">
              Your trusted platform for skilled home service professionals.
            </p>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <p className="text-red-600"><FontAwesomeIcon icon={faMapMarkerAlt} /></p> Sri Lanka
              </div>
              <div className="flex items-center gap-2">
                <p className="text-green-500"><FontAwesomeIcon icon={faPhone} /></p> +94 000 000 000
              </div>
              <div className="flex items-center gap-2">
                <p className="text-yellow-500"><FontAwesomeIcon icon={faEnvelope} /> </p>quickhiresupport@gmail.com
              </div>
              <div >
                <button onClick={()=>setSupportModelVisible(true)} className="inline-flex items-center gap-2 cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold shadow-md hover:shadow-lg hover:from-blue-700 hover:to-purple-700 active:scale-95 transition-all duration-300 text-sm sm:text-base">
                  Contact Support
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["Home", "About", "Services", "Contact"].map((item) => (
                <li key={item} className="flex items-center gap-2 hover:text-blue-500 dark:hover:text-purple-400 cursor-pointer">
                  <FontAwesomeIcon icon={faChevronRight} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              {["FAQ", "Privacy", "Terms", "Help"].map((item) => (
                <li key={item} className="flex items-center gap-2 hover:text-blue-500 dark:hover:text-purple-400 cursor-pointer">
                  <FontAwesomeIcon icon={faChevronRight} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Services</h4>
            <ul className="space-y-2 text-sm">
              {["Plumber", "Electrician", "Carpenter", "Painter"].map((item) => (
                <li key={item} className="flex items-center gap-2 hover:text-blue-500 dark:hover:text-purple-400 cursor-pointer">
                  <FontAwesomeIcon icon={faChevronRight} />
                  {item}
                </li>
              ))}
            </ul>
          </div>



        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-300 dark:border-gray-700 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center text-sm">
          <p>© {currentYear} QuickHire. All rights reserved.</p>


        </div>
      </div>
      {supportModelVisible && (
        <ContactSupport setSupportModelVisible={setSupportModelVisible} />
      )

      }
    </footer>
  );
}

export default Footer;