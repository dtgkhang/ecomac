"use client";

import React, { useMemo } from "react";
import { useLiveMarketSimulation } from "@/hooks/useMockGameRoom";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, TrendingUp, TrendingDown, PackagePlus, Wallet } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, ReferenceLine } from "recharts";
import Link from "next/link";

export default function PlayPage() {
    const { price, history, actAsSeller, actAsBuyer } = useLiveMarketSimulation();

    const priceColor = useMemo(() => {
        if (history.length < 2) return "text-emerald-400";
        const prev = history[history.length - 2].price;
        return price >= prev ? "text-emerald-400" : "text-rose-400";
    }, [price, history]);

    return (
        <main className="min-h-[100dvh] bg-slate-950 text-white flex flex-col items-center p-4 md:p-8 overflow-y-auto w-full relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black z-0 pointer-events-none"></div>

            {/* Header */}
            <div className="w-full max-w-7xl flex justify-between items-center z-10 mb-8 mt-4">
                <Link href="/" className="px-6 py-3 bg-slate-800/80 hover:bg-slate-700 backdrop-blur-md rounded-full border border-slate-700 font-bold transition-colors shadow-lg text-slate-300 hover:text-white flex items-center gap-2">
                    &larr; Trang Chủ
                </Link>
                <div className="text-right">
                    <h1 className="text-3xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500 uppercase tracking-wider drop-shadow-md">Đấu Trường Phố Wall</h1>
                    <p className="text-slate-400 font-medium">Mô phỏng Bong bóng Giá Vàng SJC</p>
                </div>
            </div>

            {/* Main Terminal */}
            <div className="w-full max-w-7xl flex-1 flex flex-col lg:flex-row gap-6 z-10">
                {/* Left: Chart */}
                <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="flex-[2] bg-slate-900/80 backdrop-blur-xl border-2 border-slate-800 rounded-[2rem] p-6 shadow-2xl flex flex-col relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

                    {/* Live Ticker */}
                    <div className="flex justify-between items-end mb-6 border-b border-slate-800 pb-4">
                        <div>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm mb-1">Thị giá Vàng SJC</p>
                            <div className={`text-6xl md:text-8xl font-black tabular-nums tracking-tighter flex items-center gap-4 ${priceColor} drop-shadow-lg transition-colors duration-300`}>
                                {price.toFixed(1)}
                                {priceColor === "text-emerald-400" ? <TrendingUp size={48} /> : <TrendingDown size={48} />}
                            </div>
                        </div>
                        <div className="text-right hidden sm:block">
                            <div className="flex items-center justify-end gap-2 text-slate-500 text-sm font-bold uppercase">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                Live Trading View
                            </div>
                        </div>
                    </div>

                    {/* Chart Area */}
                    <div className="flex-1 w-full min-h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={history} margin={{ top: 20, right: 30, left: 10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 12 }} minTickGap={30} />
                                <YAxis stroke="#475569" domain={[10, 160]} tick={{ fontSize: 12 }} orientation="right" />
                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                                <ReferenceLine y={80} stroke="#475569" strokeDasharray="5 5" label={{ value: "Giá trị thực", fill: "#94a3b8", position: "insideTopLeft" }} />
                                <Line
                                    type="monotone"
                                    dataKey="price"
                                    stroke={priceColor === "text-emerald-400" ? "#10b981" : "#f43f5e"}
                                    strokeWidth={6}
                                    dot={false}
                                    activeDot={{ r: 8, fill: priceColor === "text-emerald-400" ? "#10b981" : "#f43f5e", strokeWidth: 0 }}
                                    isAnimationActive={false} // Turn off recharts animation to show instant ticks
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Right: Actions */}
                <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="flex-1 flex flex-col gap-6">
                    {/* Sell Button */}
                    <button
                        onClick={actAsSeller}
                        className="flex-1 bg-gradient-to-br from-rose-600 to-red-800 rounded-[2rem] border-2 border-rose-500/50 p-8 flex flex-col items-center justify-center relative overflow-hidden group shadow-[0_0_40px_rgba(225,29,72,0.2)] hover:shadow-[0_0_60px_rgba(225,29,72,0.5)] transition-all active:scale-95"
                    >
                        <PackagePlus size={80} className="text-rose-200 mb-6 group-hover:scale-110 transition-transform duration-300" />
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-wide uppercase">Xả Hàng</h2>
                        <p className="text-xl md:text-2xl text-rose-200 font-bold bg-rose-950/50 px-6 py-2 rounded-full border border-rose-400/30">Phe Bán (Tăng Cung)</p>
                        <div className="absolute bottom-4 opacity-0 group-hover:opacity-100 transition-opacity text-rose-300 font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                            <ArrowDownRight /> Ép giá thị trường giảm
                        </div>
                    </button>

                    {/* Buy Button */}
                    <button
                        onClick={actAsBuyer}
                        className="flex-1 bg-gradient-to-br from-emerald-500 to-teal-700 rounded-[2rem] border-2 border-emerald-400/50 p-8 flex flex-col items-center justify-center relative overflow-hidden group shadow-[0_0_40px_rgba(16,185,129,0.2)] hover:shadow-[0_0_60px_rgba(16,185,129,0.5)] transition-all active:scale-95"
                    >
                        <Wallet size={80} className="text-emerald-100 mb-6 group-hover:scale-110 transition-transform duration-300" />
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-wide uppercase">Đu Đỉnh</h2>
                        <p className="text-xl md:text-2xl text-emerald-100 font-bold bg-emerald-950/50 px-6 py-2 rounded-full border border-emerald-400/30">Phe Mua (Tăng Cầu)</p>
                        <div className="absolute top-4 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-200 font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                            <ArrowUpRight /> Thổi giá thị trường lên <ArrowUpRight />
                        </div>
                    </button>

                    {/* Indicator panel */}
                    <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-[2rem] p-6 text-center">
                        <p className="text-slate-400 text-sm font-medium leading-relaxed">
                            Hãy click liên tục vào hai phe để tác động trực tiếp vào giá thị trường. Lưu ý: Đám đông (Crowd) cũng đang tự động giao dịch!
                        </p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
