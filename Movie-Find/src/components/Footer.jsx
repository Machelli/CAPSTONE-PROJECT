import React from "react";

 function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 text-sm py-4 bottom-0 fixed w-full border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between">
        <p>© 2025 MovieFind. All rights reserved.</p>
        <div className="flex space-x-4 mt-2 sm:mt-0">
          <a href="#" className="hover:text-white transition-colors duration-300">
            Privacy
          </a>
          <a href="#" className="hover:text-white transition-colors duration-300">
            Terms
          </a>
          <a href="#" className="hover:text-white transition-colors duration-300">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer; 