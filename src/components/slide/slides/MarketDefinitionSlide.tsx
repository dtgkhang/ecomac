"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Network, Search, Lightbulb, TrendingUp } from "lucide-react";

interface NodeProps {
    label: string;
    icon?: React.ReactNode;
    delay?: number;
    color?: string;
    onClick?: () => void;
    isActive?: boolean;
}

const MindmapNode = ({ label, icon, delay = 0, color = "bg-slate-800", onClick, isActive }: NodeProps) => {
    return (
        <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={`relative flex flex-col items-center justify-center p-6 rounded-2xl border ${isActive ? "border-blue-400 ring-2 ring-blue-500/50 shadow-blue-500/20 shadow-xl" : "border-slate-700 hover:border-slate-500 shadow-lg"
                } ${color} transition-colors duration-300 text-center w-full min-h-[120px]`}
        >
            {icon && <div className="mb-3 text-white/80">{icon}</div>}
            <h3 className="font-semibold text-lg max-w-[160px] leading-tight text-white">{label}</h3>
        </motion.button>
    );
};

export default function MarketDefinitionSlide() {
    const [activeTab, setActiveTab] = useState<"khai_niem" | "phan_loai" | "vai_tro">("khai_niem");

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    return (
        <div className="w-full h-full flex flex-col items-center max-w-7xl mx-auto">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-12 relative z-10">
                <MindmapNode
                    label="Khái niệm"
                    icon={<Search size={32} className="text-blue-400" />}
                    delay={0.2}
                    color={activeTab === "khai_niem" ? "bg-slate-800" : "bg-slate-800/60"}
                    isActive={activeTab === "khai_niem"}
                    onClick={() => setActiveTab("khai_niem")}
                />
                <MindmapNode
                    label="Phân loại"
                    icon={<Network size={32} className="text-emerald-400" />}
                    delay={0.3}
                    color={activeTab === "phan_loai" ? "bg-slate-800" : "bg-slate-800/60"}
                    isActive={activeTab === "phan_loai"}
                    onClick={() => setActiveTab("phan_loai")}
                />
                <MindmapNode
                    label="Vai trò cốt lõi"
                    icon={<Lightbulb size={32} className="text-amber-400" />}
                    delay={0.4}
                    color={activeTab === "vai_tro" ? "bg-slate-800" : "bg-slate-800/60"}
                    isActive={activeTab === "vai_tro"}
                    onClick={() => setActiveTab("vai_tro")}
                />
            </div>

            <div className="flex-1 w-full flex items-center justify-center relative bg-slate-800/30 rounded-3xl border border-slate-700/50 p-8 backdrop-blur-sm overflow-hidden min-h-[300px]">
                <AnimatePresence mode="wait">
                    {activeTab === "khai_niem" && (
                        <motion.div key="khai_niem" variants={containerVariants} initial="hidden" animate="show" exit="hidden" className="max-w-3xl text-center space-y-6">
                            <motion.div variants={itemVariants} className="bg-slate-800/80 border border-slate-700 p-6 rounded-2xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <h4 className="text-blue-400 font-bold mb-2">Nghĩa hẹp (Truyền thống)</h4>
                                <p className="text-xl text-slate-300">Nơi diễn ra hành vi trao đổi, mua bán trực tiếp.</p>
                                <div className="mt-4 p-3 bg-slate-900/50 rounded-xl text-sm text-slate-400 italic">
                                    Ví dụ: Chợ Bến Thành, Siêu thị Co.opmart, Sở giao dịch chứng khoán HOSE.
                                </div>
                            </motion.div>
                            <motion.div variants={itemVariants} className="bg-slate-800/80 border border-slate-700 p-6 rounded-2xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <h4 className="text-emerald-400 font-bold mb-2">Nghĩa rộng (Hiện đại)</h4>
                                <p className="text-xl text-slate-300">Tổng thể các quan hệ kinh tế gồm cung, cầu, giá cả... vượt khỏi không gian vật lý.</p>
                                <div className="mt-4 p-3 bg-slate-900/50 rounded-xl text-sm text-slate-400 italic">
                                    Ví dụ: Nền tảng TikTok Shop, Livestream bán hàng siêu sales Shopee 11.11, Thị trường tiền số (Crypto).
                                </div>
                            </motion.div>
                        </motion.div>
                    )}

                    {activeTab === "phan_loai" && (
                        <motion.div key="phan_loai" variants={containerVariants} initial="hidden" animate="show" exit="hidden" className="flex justify-center gap-6 w-full flex-wrap">
                            {[
                                { title: "Theo đối tượng", desc: "Hàng hóa, dịch vụ, sức lao động, vốn..." },
                                { title: "Theo tính chất", desc: "Cạnh tranh hoàn hảo, độc quyền..." },
                                { title: "Theo không gian", desc: "Thị trường trong nước, quốc tế, địa phương..." },
                            ].map((item, idx) => (
                                <motion.div key={idx} variants={itemVariants} className="w-full sm:w-[30%] bg-slate-800/80 border border-slate-700 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                                    <h4 className="text-emerald-400 font-bold mb-3 text-lg">{item.title}</h4>
                                    <p className="text-slate-400">{item.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === "vai_tro" && (
                        <motion.div key="vai_tro" variants={containerVariants} initial="hidden" animate="show" exit="hidden" className="flex flex-col gap-4 w-full max-w-4xl">
                            {[
                                { title: "Thừa nhận công dụng / giá trị", icon: <Network className="text-indigo-400" /> },
                                { title: "Cung cấp thông tin", icon: <Search className="text-amber-400" /> },
                                { title: "Kích thích đổi mới công nghệ", icon: <TrendingUp className="text-pink-400" /> },
                            ].map((item, idx) => (
                                <motion.div key={idx} variants={itemVariants} className="flex items-center gap-6 bg-slate-800/80 border border-slate-700 px-8 py-5 rounded-2xl">
                                    <div className="p-3 bg-slate-700/50 rounded-full">{item.icon}</div>
                                    <span className="text-2xl font-medium text-slate-200">{item.title}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
