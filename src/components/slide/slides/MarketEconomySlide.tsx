"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
    ReferenceDot,
} from "recharts";
import { Scale, TrendingDown, ArrowRightLeft, ShieldAlert } from "lucide-react";

// Mock data for Supply & Demand curve
const data = [
    { price: 10, supply: 20, demand: 80 },
    { price: 20, supply: 35, demand: 65 },
    { price: 30, supply: 50, demand: 50 }, // Equilibrium
    { price: 40, supply: 65, demand: 35 },
    { price: 50, supply: 80, demand: 20 },
];

export default function MarketEconomySlide() {
    const [activeLaw, setActiveLaw] = useState<"gia_tri" | "cung_cau" | "canh_tranh" | "luu_thong">("gia_tri");

    const laws = [
        { id: "gia_tri", title: "Quy luật giá trị", icon: <Scale />, desc: "Trục xương sống của kinh tế thị trường. Sản xuất và trao đổi hàng hóa phải dựa trên mức hao phí lao động xã hội cần thiết.", example: "Thực tiễn: Giá chung cư Hà Nội/TP.HCM bị 'ngáo giá' vượt xa giá trị thực (chi phí xây dựng) do đầu cơ." },
        { id: "cung_cau", title: "Quy luật cung - cầu", icon: <ArrowRightLeft />, desc: "Điều tiết quan hệ giữa người bán (cung) và người mua (cầu) trên thị trường thông qua sự biến động của giá cả.", example: "Thực tiễn: Cơn sốt giá vàng SJC khi dân đổ xô đi mua (Cầu tăng) nhưng nguồn cung vàng khan hiếm." },
        { id: "canh_tranh", title: "Quy luật cạnh tranh", icon: <TrendingDown />, desc: "Sự ganh đua giữa các chủ thể kinh tế nhằm giành lấy những điều kiện thuận lợi để thu được lợi ích tối đa.", example: "Thực tiễn: Cuộc chạy đua 'đốt tiền' khuyến mãi, trợ giá phí ship giữa Shopee và TikTok Shop." },
        { id: "luu_thong", title: "Quy luật lưu thông tiền tệ", icon: <ShieldAlert />, desc: "Khối lượng tiền tệ lưu thông phải phù hợp với nhu cầu của khâu lưu thông hàng hóa.", example: "Thực tiễn: Lạm phát khi Nhà nước bơm tiền hoặc nới lỏng tín dụng nhưng sản xuất đình trệ." },
    ] as const;

    return (
        <div className="w-full min-h-full flex flex-col items-center max-w-7xl mx-auto py-4 pb-32">
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-center mb-8"
            >
                <span className="text-emerald-400 font-semibold tracking-wider text-sm uppercase mb-2 block">Mục 2.2.2</span>
                <h1 className="text-4xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 leading-tight">
                    Nền kinh tế thị trường & Các quy luật
                </h1>
            </motion.div>

            <div className="w-full flex-1 flex flex-col md:flex-row gap-8 items-stretch relative z-10">

                {/* Left Side - Interactive Laws Menu */}
                <div className="md:w-1/3 flex flex-col gap-4">
                    <motion.h3
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xl text-slate-400 mb-2 font-medium"
                    >
                        4 Quy luật chủ yếu:
                    </motion.h3>
                    {laws.map((law, idx) => {
                        const isActive = activeLaw === law.id;
                        return (
                            <motion.button
                                key={law.id}
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + idx * 0.1 }}
                                onClick={() => setActiveLaw(law.id)}
                                whileHover={{ scale: 1.02, x: 5 }}
                                whileTap={{ scale: 0.98 }}
                                className={`flex items-start gap-4 p-6 rounded-3xl border-2 text-left transition-all duration-500 relative overflow-hidden group ${isActive
                                    ? "bg-gradient-to-br from-slate-800 to-slate-900 border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.3)] transform scale-[1.02]"
                                    : "bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/80 hover:border-slate-600 hover:shadow-xl hover:scale-[1.01]"
                                    }`}
                            >
                                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl transition-opacity duration-500 ${isActive ? "bg-cyan-500/20 opacity-100" : "opacity-0 group-hover:opacity-50"}`}></div>
                                <div className={`p-4 rounded-2xl relative z-10 transition-all duration-300 ${isActive ? "bg-cyan-400 text-slate-900 shadow-[0_0_20px_rgba(34,211,238,0.6)]" : "bg-slate-700 text-slate-400 group-hover:text-cyan-300 group-hover:bg-slate-600"}`}>
                                    {law.icon}
                                </div>
                                <div className="relative z-10">
                                    <h4 className={`text-xl font-bold mb-1 transition-colors ${isActive ? "text-cyan-400 drop-shadow-md" : "text-white group-hover:text-slate-200"}`}>{law.title}</h4>
                                    {isActive && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            className="mt-2 space-y-3"
                                        >
                                            <p className="text-sm text-slate-300 leading-relaxed font-medium">
                                                {law.desc}
                                            </p>
                                            <div className="p-3 bg-cyan-900/30 border border-cyan-500/20 rounded-xl">
                                                <p className="text-xs text-cyan-300"><span className="font-bold">Liên hệ:</span> {law.example}</p>
                                            </div>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.button>
                        )
                    })}
                </div>

                {/* Right Side - Visualization Area */}
                <div className="md:w-2/3 flex flex-col relative w-full h-full min-h-[400px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex-1 w-full bg-gradient-to-br from-slate-800/80 to-slate-900/90 backdrop-blur-2xl rounded-[2rem] border-2 border-slate-700/80 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col group hover:border-slate-600 transition-colors duration-500"
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-700/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        <h3 className="text-2xl font-bold text-center text-white mb-6 relative z-10 drop-shadow-md">Minh họa tương tác: Mô hình Cân bằng Cung Cầu</h3>

                        <div className="flex-1 w-full min-h-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart
                                    data={data}
                                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                    <XAxis
                                        dataKey="price"
                                        stroke="#94a3b8"
                                        label={{ value: 'Giá cả ($)', position: 'bottom', fill: '#94a3b8' }}
                                    />
                                    <YAxis
                                        stroke="#94a3b8"
                                        label={{ value: 'Số lượng', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc', borderRadius: '8px' }}
                                        itemStyle={{ color: '#e2e8f0' }}
                                    />

                                    {/* Equilibrium Point Highlight */}
                                    <ReferenceDot x={30} y={50} r={8} fill="#06b6d4" stroke="none">
                                        <svg><circle r="12" fill="#06b6d4" fillOpacity={0.4} className="animate-ping" /></svg>
                                    </ReferenceDot>
                                    <ReferenceLine x={30} stroke="#06b6d4" strokeDasharray="3 3" />
                                    <ReferenceLine y={50} stroke="#06b6d4" strokeDasharray="3 3" />

                                    {/* Curve Cung (Supply - Slopes up) */}
                                    <Line
                                        type="monotone"
                                        dataKey="supply"
                                        name="Cung (Supply)"
                                        stroke="#10b981"
                                        strokeWidth={4}
                                        dot={{ r: 6, fill: "#10b981", strokeWidth: 2 }}
                                        activeDot={{ r: 8 }}
                                        animationDuration={1500}
                                    />

                                    {/* Curve Cầu (Demand - Slopes down) */}
                                    <Line
                                        type="monotone"
                                        dataKey="demand"
                                        name="Cầu (Demand)"
                                        stroke="#f43f5e"
                                        strokeWidth={4}
                                        dot={{ r: 6, fill: "#f43f5e", strokeWidth: 2 }}
                                        activeDot={{ r: 8 }}
                                        animationDuration={1500}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-4 flex justify-center gap-8 text-sm">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div><span className="text-slate-300">Đường Cung</span></div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-500"></div><span className="text-slate-300">Đường Cầu</span></div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-cyan-500"></div><span className="text-slate-300">Điểm cân bằng</span></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
