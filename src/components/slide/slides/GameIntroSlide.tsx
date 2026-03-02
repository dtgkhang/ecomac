"use client";

import React from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { useMockGameRoom } from "@/hooks/useMockGameRoom";
import { Users, Timer, ActivitySquare, Trophy } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts";

export default function GameIntroSlide() {
    const { gameState, players, timeLeft, votes, startGame } = useMockGameRoom(true);

    // Game scenario details
    const scenario = {
        title: "Cơn sốt Giá Vàng SJC!",
        desc: "Giá vàng thế giới tăng phi mã, tâm lý đám đông trong nước đổ xô đi mua vàng tích trữ. Phe Bán (Sản xuất/Trữ lượng) và Phe Mua (Tiêu dùng) sẽ ra quyết định gì?",
    };

    // Generate URL for QR code (mocking localhost or current window location)
    const joinUrl = typeof window !== "undefined" ? `${window.location.protocol}//${window.location.host}/play` : "http://localhost:3000/play";

    // Result visualization dummy data
    const resultData = [
        { time: 'T0', price: 20 },
        { time: 'T1', price: 25 },
        { time: 'T2', price: 30 },
        { time: 'T3', price: gameState === 'result' ? (votes.supply_up > votes.demand_up ? 10 : 45) : 35 },
    ];

    return (
        <div className="w-full h-full flex flex-col items-center max-w-6xl mx-auto py-4">
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center mb-8"
            >
                <span className="text-pink-400 font-semibold tracking-wider text-sm uppercase mb-2 block">Interactive Game</span>
                <h1 className="text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-orange-400">
                    Đấu trường Cung - Cầu
                </h1>
            </motion.div>

            {gameState === "lobby" && (
                <div className="flex-1 w-full flex flex-col md:flex-row gap-8 items-center justify-center">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white p-8 rounded-3xl shadow-2xl shadow-pink-500/20 flex flex-col items-center"
                    >
                        <QRCodeSVG value={joinUrl} size={250} level={"H"} className="mb-6" />
                        <p className="text-slate-800 text-lg font-bold">Quét mã để tham gia!</p>
                        <p className="text-slate-500 text-sm mt-1">{joinUrl}</p>
                    </motion.div>

                    <div className="flex flex-col gap-6 md:w-1/2">
                        <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700">
                            <div className="flex items-center gap-4 mb-4">
                                <Users className="text-pink-400" size={32} />
                                <h2 className="text-2xl font-bold text-white">Sĩ số chờ: {players.length}</h2>
                            </div>
                            <div className="flex flex-wrap gap-2 max-h-[150px] overflow-y-auto">
                                {players.length === 0 ? (
                                    <p className="text-slate-400 italic">Đang chờ sinh viên tham gia...</p>
                                ) : (
                                    players.map((p, i) => (
                                        <span key={i} className={`px-3 py-1 rounded-full text-xs font-bold ${p.role === "producer" ? "bg-emerald-500/20 text-emerald-400" : "bg-blue-500/20 text-blue-400"}`}>
                                            {p.name}
                                        </span>
                                    ))
                                )}
                            </div>
                        </div>

                        <button
                            onClick={startGame}
                            disabled={players.length === 0}
                            className="w-full py-4 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold text-xl shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:grayscale"
                        >
                            Bắt đầu Trò chơi
                        </button>
                    </div>
                </div>
            )}

            {gameState === "playing" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 w-full flex flex-col items-center justify-center text-center">
                    <div className="bg-slate-800/80 p-12 rounded-3xl border border-pink-500/30 w-full max-w-4xl relative overflow-hidden shadow-2xl shadow-pink-500/10">
                        {/* Pulsing background effect */}
                        <div className={`absolute inset-0 bg-red-500/5 animate-pulse transition-opacity ${timeLeft <= 5 ? "opacity-100" : "opacity-0"}`}></div>

                        <ActivitySquare className="text-pink-400 w-16 h-16 mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-4">Tình huống: {scenario.title}</h2>
                        <p className="text-xl text-slate-300 mb-12">{scenario.desc}</p>

                        <div className="flex items-center justify-center gap-4">
                            <Timer className={timeLeft <= 5 ? "text-red-400 animate-bounce" : "text-amber-400"} size={48} />
                            <span className={`text-6xl font-black ${timeLeft <= 5 ? "text-red-400" : "text-amber-400"}`}>
                                {timeLeft}s
                            </span>
                        </div>
                        <p className="mt-8 text-slate-400">Sinh viên hãy đưa ra quyết định trên điện thoại!</p>
                    </div>
                </motion.div>
            )}

            {gameState === "result" && (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700 shadow-xl flex flex-col">
                        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2"><Trophy className="text-amber-400" /> Kết quả Thị trường</h3>

                        {votes.supply_up > votes.demand_up ? (
                            <div className="mb-4 p-4 rounded-xl bg-red-500/20 border border-red-500/50 text-red-100">
                                <p className="font-bold text-lg mb-1">Cung vượt quá Cầu! (Xả hàng)</p>
                                <p className="text-sm">Phe bán ồ ạt xả vàng chốt lời trong khi lực mua yếu. Bong bóng vỡ, quy luật Cung &gt; Cầu khiến giá vàng lao dốc không phanh!</p>
                            </div>
                        ) : (
                            <div className="mb-4 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-100">
                                <p className="font-bold text-lg mb-1">Thị trường khan hiếm (Cầu &gt; Cung)!</p>
                                <p className="text-sm">Người dân bất chấp giá cao đổ xô đi mua (FOMO), trong khi nguồn cung khan hiếm. Giá vàng bị thổi lên không tưởng!</p>
                            </div>
                        )}

                        <div className="flex-1 min-h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={resultData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334" />
                                    <XAxis dataKey="time" stroke="#718096" />
                                    <YAxis stroke="#718096" domain={[0, 60]} />
                                    <ReferenceLine y={20} stroke="#334" strokeDasharray="3 3" />
                                    <Line type="monotone" dataKey="price" stroke={votes.supply_up > votes.demand_up ? "#f43f5e" : "#10b981"} strokeWidth={4} activeDot={{ r: 8 }} animationDuration={2000} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700 shadow-xl overflow-hidden flex flex-col">
                        <h3 className="text-2xl font-bold text-white mb-4">Thống kê Quyết định</h3>
                        <div className="flex-1 space-y-4">
                            <div className="p-4 rounded-xl bg-slate-700/50">
                                <div className="flex justify-between mb-2">
                                    <span className="text-emerald-400 font-medium">Phe Bán: Xả vàng chốt lời</span>
                                    <span className="text-white font-bold">{votes.supply_up} votes</span>
                                </div>
                                <div className="w-full bg-slate-800 rounded-full h-3">
                                    <div className="bg-emerald-500 h-3 rounded-full" style={{ width: `${(votes.supply_up / Math.max(players.length, 1)) * 100}%` }}></div>
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-slate-700/50">
                                <div className="flex justify-between mb-2">
                                    <span className="text-blue-400 font-medium">Phe Mua: Đua nhau xếp hàng (FOMO)</span>
                                    <span className="text-white font-bold">{votes.demand_up} votes</span>
                                </div>
                                <div className="w-full bg-slate-800 rounded-full h-3">
                                    <div className="bg-blue-500 h-3 rounded-full" style={{ width: `${(votes.demand_up / Math.max(players.length, 1)) * 100}%` }}></div>
                                </div>
                            </div>
                            <p className="mt-8 text-slate-400 text-center text-sm">
                                Bài học: Theo Mục 2.2.2 (Quy luật cung - cầu), giá thị trường bị đẩy lên cao trào do tâm lý FOMO. Theo Mục 2.2.3, đây là lúc <span className="text-yellow-400 font-bold">Nhà nước (NHNN)</span> phải can thiệp (đấu thầu vàng, bán vàng bình ổn) để hạ nhiệt thị trường.
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
