import React from "react";
import { AlertTriangle } from "lucide-react";

const Maintenance = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 px-4">
      <div className="max-w-md w-full text-center bg-white dark:bg-slate-900 shadow-2xl rounded-2xl p-8">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-3">
          We're Under Maintenance
        </h1>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Our website is currently undergoing scheduled maintenance.
          We'll be back shortly. Thank you for your patience.
        </p>

        {/* Status */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm font-semibold">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          Maintenance Mode Active
        </div>

      </div>
    </div>
  );
};

export default Maintenance;
