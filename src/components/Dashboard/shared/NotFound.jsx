import React from 'react'
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
    const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 px-4">
      <div className="relative max-w-4xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12 text-white">
        
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* Left Content */}
          <div>
            <p className="text-sm uppercase tracking-widest text-indigo-300 mb-2">
              Error 404
            </p>

            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Lost in Space
            </h1>

            <p className="text-slate-300 mb-8 leading-relaxed">
              You've reached the edge of the universe.  
              The page you're looking for doesn't exist or was moved.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/")}
                className="px-6 py-3 rounded-full bg-indigo-500 hover:bg-indigo-600 transition font-semibold shadow-lg"
              >
                Go Home
              </button>

              <button
                onClick={() => navigate(-1)}
                className="px-6 py-3 rounded-full border border-white/30 hover:bg-white/10 transition font-semibold"
              >
                Go Back
              </button>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-1">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-6xl">
                🚀
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Digital Triumph — All rights reserved
        </div>
      </div>
    </div>
  );
};

export default NotFound;