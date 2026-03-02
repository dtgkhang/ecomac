"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, Gamepad2, BrainCircuit, ShieldCheck } from "lucide-react";

export default function Home() {
  const menuItems = [
    {
      title: "Trạm Khám Phá",
      desc: "Học lý thuyết qua ví dụ thực tiễn sinh động.",
      icon: <BookOpen size={64} className="mb-4 text-emerald-400 group-hover:scale-110 transition-transform" />,
      href: "/explore",
      bgClass: "from-emerald-900/50 to-teal-900/50 border-emerald-500/50 hover:border-emerald-400 focus:ring-emerald-500",
      textColor: "text-emerald-400"
    },
    {
      title: "Đấu Trường",
      desc: "Nhập vai thị trường ảo, mô phỏng giá vàng.",
      icon: <Gamepad2 size={64} className="mb-4 text-pink-400 group-hover:scale-110 transition-transform" />,
      href: "/play",
      bgClass: "from-pink-900/50 to-rose-900/50 border-pink-500/50 hover:border-pink-400 focus:ring-pink-500",
      textColor: "text-pink-400"
    },
    {
      title: "Thử Thách Tri Thức",
      desc: "Mini Quiz củng cố kiến thức nhanh.",
      icon: <BrainCircuit size={64} className="mb-4 text-amber-400 group-hover:scale-110 transition-transform" />,
      href: "/quiz",
      bgClass: "from-amber-900/50 to-orange-900/50 border-amber-500/50 hover:border-amber-400 focus:ring-amber-500",
      textColor: "text-amber-400"
    },
    {
      title: "Minh bạch AI",
      desc: "Cam kết liêm chính học thuật & Quá trình tạo tác.",
      icon: <ShieldCheck size={64} className="mb-4 text-blue-400 group-hover:scale-110 transition-transform" />,
      href: "/transparency",
      bgClass: "from-blue-900/50 to-indigo-900/50 border-blue-500/50 hover:border-blue-400 focus:ring-blue-500",
      textColor: "text-blue-400"
    }
  ];

  return (
    <main className="min-h-[100dvh] bg-slate-950 flex flex-col items-center justify-center p-8 overflow-y-auto w-full">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black z-0 pointer-events-none"></div>

      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 w-full mb-16"
      >
        <div className="inline-block mb-4 px-6 py-2 rounded-full border border-slate-800 bg-slate-900/60 backdrop-blur-md">
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-orange-400 tracking-wider">
            ECO MAC - KHÁM PHÁ KINH TẾ
          </span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight drop-shadow-2xl">
          THỊ TRƯỜNG & <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-500">
            NỀN KINH TẾ
          </span>
        </h1>
        <p className="mt-8 text-2xl md:text-3xl text-slate-400 max-w-4xl mx-auto font-medium">
          Dự án tương tác hiện đại giúp thấu hiểu sâu sắc quy luật Kinh tế Chính trị. Dành cho thế hệ học tập thông minh!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 z-10 w-full max-w-[1400px]">
        {menuItems.map((item, idx) => (
          <Link href={item.href} key={idx} className="w-full flex">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group flex-1 flex flex-col items-center text-center p-10 lg:p-12 rounded-[2rem] bg-gradient-to-b ${item.bgClass} border-2 backdrop-blur-md shadow-2xl hover:shadow-${item.textColor.split('-')[1]}-500/20 transition-all cursor-pointer`}
            >
              {item.icon}
              <h2 className={`text-4xl lg:text-5xl font-bold text-white mb-4 ${item.textColor} group-hover:text-white transition-colors`}>
                {item.title}
              </h2>
              <p className="text-xl lg:text-2xl text-slate-300 font-medium">
                {item.desc}
              </p>
            </motion.div>
          </Link>
        ))}
      </div>

      <div className="z-10 mt-16 text-slate-500 text-lg font-medium">
        (Bấm nút thu phóng ở góc dưới phải để trình chiếu Fullscreen)
      </div>
    </main>
  );
}
