import { FolderOpen } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-gray-300 dark:border-gray-700 header-footer">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
              <FolderOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">FinTrack</span>
          </div>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              © 2024 FinTrack. All rights reserved.
            </span>

          <div className="flex items-center">
            <div className="flex space-x-4 text-gray-400">
              <a href="#" className="text-sm hover:text-black dark:hover:text-gray-200 transition-all duration-200">
                Privacy
              </a>
              <a href="#" className="text-sm hover:text-black dark:hover:text-gray-200 transition-all duration-200">
                Terms
              </a>
              <a href="#" className="text-sm hover:text-black dark:hover:text-gray-200 transition-all duration-200">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;