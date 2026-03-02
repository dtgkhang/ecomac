"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Network, Search, Lightbulb, TrendingUp } from "lucide-react";

export default function MarketDefinitionSlide() {
    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };
    return (
        <div className="w-full min-h-full flex flex-col items-center max-w-7xl mx-auto pb-32">
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-center mb-12"
            >
                <span className="text-blue-400 font-semibold tracking-wider text-sm uppercase mb-2 block">Mục 2.2.1</span>
                <h1 className="text-5xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 leading-tight">
                    Thị trường là gì?
                </h1>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto relative z-10 px-4">
                {/* Lệnh 1: Khái niệm (Bento Large) */}
                <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate="show"
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2 bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl hover:shadow-blue-500/20 hover:border-blue-500/50 transition-all group relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-center gap-4 mb-6 relative">
                        <div className="p-4 bg-blue-500/20 text-blue-400 rounded-2xl"><Search size={32} /></div>
                        <h3 className="text-3xl font-bold text-white">Khái niệm cốt lõi</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700">
                            <h4 className="text-blue-400 font-bold mb-2">Nghĩa hẹp (Truyền thống)</h4>
                            <p className="text-slate-300 mb-4">Nơi diễn ra hành vi trao đổi, mua bán trực tiếp.</p>
                            <p className="text-sm text-slate-400 italic">VD: Chợ Bến Thành, Co.opmart.</p>
                        </div>
                        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700">
                            <h4 className="text-emerald-400 font-bold mb-2">Nghĩa rộng (Hiện đại)</h4>
                            <p className="text-slate-300 mb-4">Cơ chế quan hệ Cung - Cầu - Giá cả phi không gian.</p>
                            <p className="text-sm text-slate-400 italic">VD: TikTok Shop, Sàn Crypto.</p>
                        </div>
                    </div>
                </motion.div>

                {/* Lệnh 2: Phân loại (Bento Tall) */}
                <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate="show"
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-1 lg:row-span-2 bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl hover:shadow-emerald-500/20 hover:border-emerald-500/50 transition-all group relative overflow-hidden"
                >
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-center gap-4 mb-8 relative">
                        <div className="p-4 bg-emerald-500/20 text-emerald-400 rounded-2xl"><Network size={32} /></div>
                        <h3 className="text-3xl font-bold text-white">Phân loại</h3>
                    </div>
                    <div className="space-y-4 relative">
                        {[
                            { title: "Theo đối tượng", desc: "Hàng hóa, dịch vụ, vốn..." },
                            { title: "Theo tính chất", desc: "Hoàn hảo, độc quyền..." },
                            { title: "Theo không gian", desc: "Trong nước, Quốc tế..." },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-slate-900/50 p-4 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors">
                                <h4 className="text-emerald-300 font-bold text-lg">{item.title}</h4>
                                <p className="text-slate-400 text-sm mt-1">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Lệnh 3: Vai trò (Bento Wide) */}
                <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate="show"
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2 bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl hover:shadow-amber-500/20 hover:border-amber-500/50 transition-all group relative overflow-hidden"
                >
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative">
                        <div className="flex items-center gap-4">
                            <div className="p-4 bg-amber-500/20 text-amber-400 rounded-2xl"><Lightbulb size={32} /></div>
                            <h3 className="text-3xl font-bold text-white">Vai trò cốt lõi</h3>
                        </div>
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                { title: "Thừa nhận giá trị", icon: <Network size={20} className="text-indigo-400" /> },
                                { title: "Dẫn dắt thông tin", icon: <Search size={20} className="text-amber-400" /> },
                                { title: "Kích thích đổi mới", icon: <TrendingUp size={20} className="text-pink-400" /> },
                            ].map((item, idx) => (
                                <div key={idx} className="bg-slate-900/50 p-4 rounded-xl border border-slate-700 flex flex-col items-center text-center gap-2 hover:bg-slate-800 transition-colors">
                                    {item.icon}
                                    <span className="text-sm font-medium text-slate-300">{item.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
