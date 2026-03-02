"use client";

import React from "react";
import { motion } from "framer-motion";
import { ActivitySquare, PlayCircle } from "lucide-react";
import Link from "next/link";

export default function GameIntroSlide() {
    // Game scenario details
    const scenario = {
        title: "Cơn sốt Giá Vàng SJC!",
        desc: "Giá vàng thế giới tăng phi mã, tâm lý đám đông trong nước đổ xô đi mua vàng tích trữ. Phe Bán (Sản xuất/Trữ lượng) và Phe Mua (Tiêu dùng) sẽ ra quyết định gì?",
    };

    return (
        <div className="w-full min-h-full flex flex-col items-center max-w-6xl mx-auto py-8 pb-32">
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center mb-12"
            >
                <span className="text-pink-400 font-semibold tracking-wider text-sm uppercase mb-2 block">Interactive Game Simulator</span>
                <h1 className="text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-orange-400">
                    Đấu trường Cung - Cầu
                </h1>
            </motion.div>

            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex-1 w-full flex flex-col items-center justify-center text-center"
            >
                <div className="bg-slate-800/80 p-12 rounded-3xl border border-pink-500/30 w-full max-w-3xl relative overflow-hidden shadow-2xl shadow-pink-500/10">
                    <ActivitySquare className="text-pink-400 w-16 h-16 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold text-white mb-4 flex justify-center items-center gap-3">
                        Tình huống: {scenario.title}
                    </h2>
                    <p className="text-xl text-slate-300 mb-12 leading-relaxed">
                        {scenario.desc}
                    </p>

                    <div className="bg-slate-900/50 p-6 rounded-2xl mb-10 text-left border border-slate-700">
                        <h3 className="text-emerald-400 font-bold mb-3 text-lg">Luật chơi Mô phỏng:</h3>
                        <ul className="text-slate-300 space-y-2 list-disc list-inside">
                            <li>Bạn sẽ đóng vai <strong className="text-white">Phe Bán</strong> hoặc <strong className="text-white">Phe Mua</strong>.</li>
                            <li>Hệ thống sẽ giả lập các quyết định mua/bán từ đám đông ngẫu nhiên.</li>
                            <li>Quan sát biểu đồ để xem quyết định của bạn có đủ sức tác động vào biến động cung cầu của thị trường!</li>
                        </ul>
                    </div>

                    <Link href="/play" className="inline-flex">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="py-4 px-10 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold text-xl shadow-lg shadow-pink-500/30 flex items-center gap-3"
                        >
                            <PlayCircle size={24} />
                            Vào Tham Gia Mô Phỏng
                        </motion.button>
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
