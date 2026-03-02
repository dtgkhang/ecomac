"use client";

import React, { useState } from "react";
import { useMockGameRoom } from "@/hooks/useMockGameRoom";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, PackagePlus, Wallet, Timer, ActivitySquare, Trophy } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts";
import Link from "next/link";

export default function PlayPage() {
    const { gameState, timeLeft, votes, playerRole, startGame, submitAction, resetGame } = useMockGameRoom();
    const [name, setName] = useState("");
    const [role, setRole] = useState<"producer" | "consumer">("producer");
    const [hasVoted, setHasVoted] = useState(false);

    // Result visualization dummy data
    const resultData = [
        { time: 'T0', price: 20 },
        { time: 'T1', price: 25 },
        { time: 'T2', price: 30 },
        { time: 'T3', price: gameState === 'result' ? (votes.supply_up > votes.demand_up ? 10 : 45) : 35 },
    ];

    const handleStart = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        startGame(role);
        setHasVoted(false);
    };

    const handleVote = (effect: "supply_up" | "supply_down" | "demand_up" | "demand_down") => {
        submitAction(effect, 50); // Give user's action high weight against random crowd
        setHasVoted(true);
    };

    if (gameState === "lobby") {
        return (
            <main className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
                <Link href="/" className="absolute top-8 left-8 text-slate-400 hover:text-white transition-colors">
                    &larr; Trở về Trạm Khám Phá
                </Link>
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-slate-800 p-8 rounded-3xl w-full max-w-md border border-slate-700 shadow-xl">
                    <div className="text-center mb-6">
                        <span className="text-pink-400 font-semibold tracking-wider text-xs uppercase mb-1 block">Mô Phỏng Offline</span>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-orange-400">
                            Đấu trường Cơn Sốt Vàng
                        </h1>
                        <p className="text-sm text-slate-400 mt-2">Đóng vai một bên trong thị trường và xem quyết định của bạn tác động thế nào so với hiệu ứng đám đông.</p>
                    </div>

                    <form onSubmit={handleStart} className="flex flex-col gap-5">
                        <div>
                            <label className="block text-slate-400 mb-2 text-sm">Tên của bạn</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                                placeholder="Ví dụ: Shark Bình"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-slate-400 mb-2 text-sm">Nhập vai</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => setRole("producer")}
                                    className={`py-3 rounded-xl border-2 font-bold transition-all ${role === "producer" ? "border-emerald-500 bg-emerald-500/20 text-emerald-400" : "border-slate-600 bg-slate-700 text-slate-400 hover:border-slate-500"}`}
                                >
                                    Phe Bán Vàng
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole("consumer")}
                                    className={`py-3 rounded-xl border-2 font-bold transition-all ${role === "consumer" ? "border-blue-500 bg-blue-500/20 text-blue-400" : "border-slate-600 bg-slate-700 text-slate-400 hover:border-slate-500"}`}
                                >
                                    Phe Mua Vàng
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-2 w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold text-lg hover:opacity-90 transition-opacity"
                        >
                            Bắt đầu Mô phỏng
                        </button>
                    </form>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-[100dvh] bg-slate-900 text-white flex flex-col items-center p-6 sm:p-4 md:p-12 pb-12 overflow-y-auto">
            {/* Header */}
            <div className="w-full max-w-4xl p-4 border-b border-slate-800 bg-slate-900/80 sticky top-0 backdrop-blur-md flex justify-between items-center z-10 rounded-2xl mb-8">
                <div className="flex flex-col">
                    <span className="font-bold">{name || "Người chơi"}</span>
                    <span className={`text-sm font-bold ${playerRole === "producer" ? "text-emerald-400" : "text-blue-400"}`}>
                        {playerRole === "producer" ? "Phe Bán Vàng (Nguồn cung)" : "Phe Mua Vàng (Nhu cầu)"}
                    </span>
                </div>
                <div className="bg-slate-800 px-4 py-2 rounded-full text-base font-bold flex gap-2 items-center">
                    <Timer className={timeLeft <= 5 ? "text-red-400 animate-bounce" : "text-amber-400"} size={20} />
                    {gameState === "playing" ? `${timeLeft}s` : "Hết giờ"}
                </div>
            </div>

            <div className="w-full max-w-4xl flex-1 flex flex-col items-center">

                {gameState === "playing" && !hasVoted && (
                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full flex flex-col items-center max-w-xl mx-auto">
                        <ActivitySquare className="text-pink-400 w-16 h-16 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-white mb-2 text-center">Tình huống: Cơn sốt Giá Vàng SJC!</h2>
                        <p className="text-lg text-slate-300 mb-8 text-center bg-slate-800 p-4 rounded-xl">Giá vàng thế giới tăng phi mã, tâm lý đám đông thổi giá lên cao. Nguồn cung thị trường đang rất hỗn loạn. Bạn sẽ ra quyết định gì?</p>

                        {playerRole === "producer" ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                <button
                                    onClick={() => handleVote("supply_up")}
                                    className="w-full min-h-[160px] bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex flex-col items-center justify-center p-6 shadow-xl hover:scale-105 active:scale-95 transition-transform"
                                >
                                    <PackagePlus size={48} className="mb-3 text-white" />
                                    <span className="text-xl font-bold text-white leading-tight">Xả hàng chốt lời ngay!</span>
                                    <span className="text-emerald-100 text-sm mt-2 opacity-80">(Tăng mạnh nguồn cung)</span>
                                </button>
                                <button
                                    onClick={() => handleVote("supply_down")}
                                    className="w-full min-h-[160px] bg-slate-800 border-2 border-slate-700 rounded-3xl flex flex-col items-center justify-center p-6 hover:border-slate-500 active:scale-95 transition-all"
                                >
                                    <span className="text-xl font-bold text-slate-300">Găm hàng, đợi giá lên</span>
                                    <span className="text-slate-500 text-sm mt-2">(Giữ nguyên tình trạng)</span>
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                <button
                                    onClick={() => handleVote("demand_up")}
                                    className="w-full min-h-[160px] bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex flex-col items-center justify-center p-6 shadow-xl hover:scale-105 active:scale-95 transition-transform"
                                >
                                    <Wallet size={48} className="mb-3 text-white" />
                                    <span className="text-xl font-bold text-white leading-tight">Múc mạnh! FOMO!</span>
                                    <span className="text-blue-100 text-sm mt-2 opacity-80">(Tăng mạnh lực cầu)</span>
                                </button>
                                <button
                                    onClick={() => handleVote("demand_down")}
                                    className="w-full min-h-[160px] bg-slate-800 border-2 border-slate-700 rounded-3xl flex flex-col items-center justify-center p-6 hover:border-slate-500 active:scale-95 transition-all"
                                >
                                    <span className="text-xl font-bold text-slate-300">Đứng ngoài quan sát</span>
                                    <span className="text-slate-500 text-sm mt-2">(Từ chối mua giá ảo)</span>
                                </button>
                            </div>
                        )}
                    </motion.div>
                )}

                {gameState === "playing" && hasVoted && (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center bg-slate-800 p-12 rounded-3xl border border-slate-700 flex-1 max-h-[400px] flex flex-col justify-center w-full max-w-xl mx-auto shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-emerald-500/5 animate-pulse"></div>
                        <div className="w-24 h-24 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 z-10">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <h2 className="text-3xl font-bold text-white z-10">Đã chốt quyết định!</h2>
                        <p className="text-slate-400 mt-4 text-lg z-10">Hệ thống đang mô phỏng phản ứng của thị trường (đám đông) với quyết định của bạn...</p>
                        <p className="text-amber-400 mt-6 font-bold text-xl z-10">Vui lòng đợi hết giờ ({timeLeft}s)</p>
                    </motion.div>
                )}

                {gameState === "result" && (
                    <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700 shadow-xl flex flex-col">
                            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2"><Trophy className="text-amber-400" /> Kết quả Biến động Giá</h3>

                            {votes.supply_up > votes.demand_up ? (
                                <div className="mb-4 p-5 rounded-2xl bg-red-500/20 border border-red-500/50 text-red-100 shadow-lg">
                                    <p className="font-bold text-xl mb-2">Cung dội chợ! Bong bóng vỡ!</p>
                                    <p className="text-sm">Bạn và phe bán ồ ạt xả hàng khiến lượng Cung đột ngột vượt xa Cầu. Giá vàng lao dốc không phanh về giá trị thực.</p>
                                </div>
                            ) : (
                                <div className="mb-4 p-5 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-100 shadow-lg">
                                    <p className="font-bold text-xl mb-2">Giá chạm đỉnh! Cầu vọt Cung!</p>
                                    <p className="text-sm">Hiệu ứng đám đông FOMO lao vào mua khiến Cầu quá lớn so với Cung. Giá vàng bị thổi bay lên mức không tưởng đỉnh lịch sử!</p>
                                </div>
                            )}

                            <div className="flex-1 min-h-[250px] mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={resultData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334" />
                                        <XAxis dataKey="time" stroke="#718096" />
                                        <YAxis stroke="#718096" domain={[0, 60]} />
                                        <ReferenceLine y={20} stroke="#334" strokeDasharray="3 3" />
                                        <Line type="monotone" dataKey="price" stroke={votes.supply_up > votes.demand_up ? "#f43f5e" : "#10b981"} strokeWidth={4} activeDot={{ r: 8 }} animationDuration={1500} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700 shadow-xl overflow-hidden flex flex-col justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-6">Phản ứng Đám đông</h3>
                                <div className="space-y-6">
                                    <div className="p-4 rounded-xl bg-slate-700/50">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-emerald-400 font-medium">Phe Bán: Lực xả hàng</span>
                                            <span className="text-white font-bold">{votes.supply_up} đơn vị</span>
                                        </div>
                                        <div className="w-full bg-slate-800 rounded-full h-3">
                                            <div className="bg-emerald-500 h-3 rounded-full transition-all duration-1000" style={{ width: `${Math.min(100, (votes.supply_up / (votes.supply_up + votes.demand_up || 1)) * 100)}%` }}></div>
                                        </div>
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-700/50">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-blue-400 font-medium">Phe Mua: Lực bắt đáy (FOMO)</span>
                                            <span className="text-white font-bold">{votes.demand_up} đơn vị</span>
                                        </div>
                                        <div className="w-full bg-slate-800 rounded-full h-3">
                                            <div className="bg-blue-500 h-3 rounded-full transition-all duration-1000" style={{ width: `${Math.min(100, (votes.demand_up / (votes.supply_up + votes.demand_up || 1)) * 100)}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-8 p-5 bg-amber-900/30 border border-amber-500/30 rounded-2xl">
                                    <h4 className="text-amber-400 font-bold mb-2">Bài học Kinh tế:</h4>
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        Trò chơi phản ánh <span className="font-bold text-white">Quy luật Cung - Cầu (Mục 2.2.2)</span>. Khi thị trường sốt nóng quá mức, bong bóng sẽ vỡ hoặc cần sự can thiệp của <span className="text-amber-400 font-bold">Nhà nước (NHNN đấu thầu vàng - Mục 2.2.3)</span> để bình ổn thị trường.
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={resetGame}
                                className="mt-8 py-4 px-6 rounded-xl bg-slate-700 text-slate-300 font-bold hover:bg-slate-600 hover:text-white transition-colors w-full border border-slate-600"
                            >
                                Mô phỏng lại từ đầu
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>
        </main>
    );
}
