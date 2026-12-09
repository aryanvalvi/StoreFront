// Settings.tsx - Mobile Responsive
import { FaChevronRight } from "react-icons/fa6";

const Settings = () => {
  return (
    <div className="space-y-4 md:space-y-6">
      <h2 className="text-xl md:text-2xl font-bold text-teal-800">Settings</h2>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
        <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-teal-800">
          Account
        </h3>
        <div className="space-y-2 md:space-y-3">
          <button className="w-full text-left px-3 md:px-4 py-2.5 md:py-3 rounded-lg hover:bg-teal-50 transition-colors flex items-center justify-between group">
            <span className="text-sm md:text-base text-gray-900">
              Download My Data
            </span>
            <FaChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-hover:text-teal-700 transition-colors" />
          </button>
          <button className="w-full text-left px-3 md:px-4 py-2.5 md:py-3 rounded-lg hover:bg-teal-50 transition-colors flex items-center justify-between group">
            <span className="text-sm md:text-base text-gray-900">
              Privacy Policy
            </span>
            <FaChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-hover:text-teal-700 transition-colors" />
          </button>
          <button className="w-full text-left px-3 md:px-4 py-2.5 md:py-3 rounded-lg hover:bg-teal-50 transition-colors flex items-center justify-between group">
            <span className="text-sm md:text-base text-gray-900">
              Terms of Service
            </span>
            <FaChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-hover:text-teal-700 transition-colors" />
          </button>
          <button className="w-full text-left px-3 md:px-4 py-2.5 md:py-3 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-between text-red-600 group">
            <span className="text-sm md:text-base">Delete Account</span>
            <FaChevronRight className="w-4 h-4 md:w-5 md:h-5 group-hover:text-red-700 transition-colors" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
