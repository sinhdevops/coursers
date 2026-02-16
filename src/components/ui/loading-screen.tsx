import React from 'react';
import { BookOpen } from "lucide-react";

 const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      {/* Background patterns - subtle mesh gradient */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-blue-400/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-indigo-500/20 blur-[120px]" />
      </div>

      <div className="relative flex flex-col items-center gap-8">
        {/* Main Loading Animation Container */}
        <div className="relative h-32 w-32 flex items-center justify-center">
          
          {/* Outer rotating ring */}
          <div className="absolute inset-0 rounded-full border-t-2 border-l-2 border-indigo-500 animate-spin duration-1500" />
          
          {/* Inner pulsating glow */}
          <div className="absolute inset-4 rounded-full bg-linear-to-tr from-indigo-500 to-blue-400 opacity-20 animate-pulse" />
          
          {/* Icon Container */}
          <div className="relative flex items-center justify-center bg-white dark:bg-slate-900 h-20 w-20 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 transition-transform hover:scale-105">
            <BookOpen 
              className="h-10 w-10 text-indigo-600 dark:text-indigo-400 animate-[bounce_2s_infinite]" 
              strokeWidth={1.5}
            />
          </div>

          {/* Orbiting particle */}
          <div className="absolute h-3 w-3 bg-indigo-500 rounded-full top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(79,70,229,0.8)] animate-[spin_3s_linear_infinite] origin-[0_64px]" />
        </div>
        
        {/* Text Section */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="relative">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 tracking-tight">
              Coursers
            </h3>
            {/* Underline animation */}
            <div className="absolute -bottom-1 left-0 h-0.5 w-full bg-linear-to-r from-transparent via-indigo-500 to-transparent scale-x-0 animate-[scale-x_2s_ease-in-out_infinite]" />
          </div>
          
          <div className="flex items-center gap-2">
             <p className="text-sm font-medium text-slate-500 dark:text-slate-400 tracking-wide uppercase">
              Đang tải dữ liệu
            </p>
            <span className="flex gap-1">
              <span className="h-1 w-1 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="h-1 w-1 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="h-1 w-1 bg-indigo-500 rounded-full animate-bounce"></span>
            </span>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scale-x {
          0%, 100% { transform: scaleX(0); opacity: 0; }
          50% { transform: scaleX(1); opacity: 1; }
        }
      `}} />
    </div>
  );
};

export default LoadingScreen;