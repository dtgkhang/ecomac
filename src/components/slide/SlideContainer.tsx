"use client";

import React, { useState, useEffect, useCallback, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Map, Zap, Users, Play, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface Station {
  id: string;
  title: string;
  component: ReactNode;
}

interface SlideContainerProps {
  stations: Station[];
}

export default function SlideContainer({ stations }: SlideContainerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToIndex = useCallback((newIndex: number) => {
    if (newIndex === currentIndex) return;
    setDirection(newIndex > currentIndex ? 1 : -1);
    setCurrentIndex(newIndex);
  }, [currentIndex]);

  const goToNextSlide = useCallback(() => {
    if (currentIndex < stations.length - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, stations.length]);

  const goToPrevSlide = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown") {
        goToNextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        goToPrevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNextSlide, goToPrevSlide]);

  const variants = {
    enter: (direction: number) => ({
      y: direction > 0 ? 50 : -50,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      y: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      y: direction < 0 ? 50 : -50,
      opacity: 0,
      scale: 0.95
    }),
  };

  const getIcon = (id: string, active: boolean) => {
    const props = { size: 24, className: active ? "text-cyan-400" : "text-slate-400" };
    switch (id) {
      case "def": return <Map {...props} />;
      case "eco": return <Zap {...props} />;
      case "sub": return <Users {...props} />;
      case "game": return <Play {...props} />;
      default: return <Map {...props} />;
    }
  };

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-slate-900 text-white font-sans flex flex-col">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      {/* Top Navigation Bar */}
      <div className="absolute top-0 w-full p-6 z-30 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 px-6 py-3 bg-slate-800/80 hover:bg-slate-700 backdrop-blur-md rounded-full border border-slate-700 text-lg font-bold transition-colors shadow-lg text-slate-300 hover:text-white">
          &larr; Về Trang Chủ
        </Link>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative z-10 w-full max-w-[1400px] mx-auto h-[calc(100%-100px)] mt-12">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              type: "spring", stiffness: 300, damping: 30, opacity: { duration: 0.2 },
            }}
            className="absolute inset-0 flex flex-col items-center justify-start p-4 md:p-8 pt-24 md:pt-32 pb-48 overflow-y-auto scrollbar-hide"
          >
            {stations[currentIndex].component}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Dock Navigation */}
      <div className="absolute bottom-4 lg:bottom-10 left-1/2 -translate-x-1/2 z-30">
        <div className="flex items-center gap-4 p-3 bg-slate-800/80 backdrop-blur-xl border border-slate-700/60 rounded-full shadow-2xl">
          {stations.map((station, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={station.id}
                onClick={() => goToIndex(idx)}
                className={`relative group flex items-center gap-3 px-6 py-4 rounded-full transition-all duration-300 ${isActive ? "bg-slate-700/80 shadow-md" : "hover:bg-slate-700/50"
                  }`}
              >
                <div className={`relative z-10 p-2 rounded-full transition-colors ${isActive ? "bg-cyan-500/20" : ""}`}>
                  {getIcon(station.id, isActive)}
                </div>
                <span className={`relative z-10 text-xl font-bold whitespace-nowrap overflow-hidden transition-all duration-300 ${isActive ? "w-32 opacity-100 mr-2 text-cyan-400" : "w-0 opacity-0 hidden md:block group-hover:w-32 group-hover:opacity-100 group-hover:mr-2"
                  }`}>
                  {station.title}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-slate-700/80 rounded-full border border-slate-600/50"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
