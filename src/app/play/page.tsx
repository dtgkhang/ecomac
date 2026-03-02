"use client";

import React, { useState } from "react";
import { useMockGameRoom, Player } from "@/hooks/useMockGameRoom";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, PackagePlus, Wallet } from "lucide-react";

export default function PlayPage() {
    const { gameState, timeLeft, joinGame, submitAction } = useMockGameRoom(false);
    const [player, setPlayer] = useState<Player | null>(null);
    const [name, setName] = useState("");
    const [role, setRole] = useState<"producer" | "consumer">("producer");
    const [hasVoted, setHasVoted] = useState(false);

    const handleJoin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        const p = joinGame(name, role);
        if (p) {
            setPlayer(p);
        }
    };

    const handleVote = (effect: "supply_up" | "supply_down" | "demand_up" | "demand_down") => {
        if (!player) return;
        submitAction(player.id, { id: "action", label: "Quyết định", effect });
        setHasVoted(true);
    };

    if (!player) {
        return (
            <main className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-slate-800 p-8 rounded-3xl w-full max-w-sm border border-slate-700 shadow-xl">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-orange-400 mb-6 text-center">
                        Đấu trường Cung Cầu
                    </h1>
                    <form onSubmit={handleJoin} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-slate-400 mb-2 text-sm">Tên của bạn</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                                placeholder="Ví dụ: Nguyễn Văn A"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-slate-400 mb-2 text-sm">Chọn phe</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => setRole("producer")}
                                    className={`py-3 rounded-xl border-2 font-bold transition-all ${role === "producer" ? "border-emerald-500 bg-emerald-500/20 text-emerald-400" : "border-slate-600 bg-slate-700 text-slate-400 hover:border-slate-500"}`}
                                >
                                    Phe Bán
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole("consumer")}
                                    className={`py-3 rounded-xl border-2 font-bold transition-all ${role === "consumer" ? "border-blue-500 bg-blue-500/20 text-blue-400" : "border-slate-600 bg-slate-700 text-slate-400 hover:border-slate-500"}`}
                                >
                                    Phe Mua
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-4 w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold text-lg hover:opacity-90 transition-opacity"
                        >
                            Vào Game
                        </button>
                    </form>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-[100dvh] bg-slate-900 text-white flex flex-col items-center justify-center p-6 sm:p-4 pb-12">
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 p-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md flex justify-between items-center z-10">
                <div className="flex flex-col">
                    <span className="font-bold">{player.name}</span>
                    <span className={`text-xs font-bold ${player.role === "producer" ? "text-emerald-400" : "text-blue-400"}`}>
                        {player.role === "producer" ? "Phe Bán Vàng" : "Phe Mua Vàng"}
                    </span>
                </div>
                <div className="bg-slate-800 px-3 py-1 rounded-full text-sm font-medium">
                    {gameState === "lobby" ? "Đang chờ..." : `${timeLeft}s`}
                </div>
            </div>

            <div className="w-full max-w-sm mt-16 flex-1 flex items-center justify-center">
                {gameState === "lobby" && (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
                        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                            <div className="absolute inset-0 border-2 border-pink-500 rounded-full border-t-transparent animate-spin"></div>
                        </div>
                        <h2 className="text-xl font-bold text-slate-200">Bạn đã vào phòng chời!</h2>
                        <p className="text-slate-400 mt-2">Hãy nhìn lên màn hình chiếu, chờ Giảng viên bắt đầu.</p>
                    </motion.div>
                )}

                {gameState === "playing" && !hasVoted && (
                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full flex justify-center h-full items-center">
                        {player.role === "producer" ? (
                            <div className="grid grid-cols-1 gap-4 w-full mt-auto mb-auto">
                                <button
                                    onClick={() => handleVote("supply_up")}
                                    className="w-full min-h-[120px] bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex flex-col items-center justify-center p-6 shadow-xl active:scale-95 transition-transform"
                                >
                                    <PackagePlus size={40} className="mb-2 text-white" />
                                    <span className="text-xl font-bold text-white leading-tight">Xả hàng chốt lời ngay!</span>
                                </button>
                                <button
                                    onClick={() => handleVote("supply_down")}
                                    className="w-full min-h-[120px] bg-slate-800 border-2 border-slate-700 rounded-3xl flex flex-col items-center justify-center p-6 active:scale-95 transition-transform"
                                >
                                    <span className="text-lg font-bold text-slate-400">Găm hàng, đợi giá lên</span>
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-4 w-full mt-auto mb-auto">
                                <button
                                    onClick={() => handleVote("demand_up")}
                                    className="w-full min-h-[120px] bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex flex-col items-center justify-center p-6 shadow-xl active:scale-95 transition-transform"
                                >
                                    <Wallet size={40} className="mb-2 text-white" />
                                    <span className="text-xl font-bold text-white leading-tight">Đua theo đám đông (FOMO)!</span>
                                </button>
                                <button
                                    onClick={() => handleVote("demand_down")}
                                    className="w-full min-h-[120px] bg-slate-800 border-2 border-slate-700 rounded-3xl flex flex-col items-center justify-center p-6 active:scale-95 transition-transform"
                                >
                                    <span className="text-lg font-bold text-slate-400">Đứng ngoài quan sát</span>
                                </button>
                            </div>
                        )}
                    </motion.div>
                )}

                {gameState === "playing" && hasVoted && (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
                        <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold text-white">Đã ghi nhận!</h2>
                        <p className="text-slate-400 mt-2">Chờ hết giờ để xem kết quả thị trường trên màn hình chiếu.</p>
                    </motion.div>
                )}

                {gameState === "result" && (
                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl w-full">
                        <h2 className="text-2xl font-bold text-white mb-4">Hết giờ!</h2>
                        <p className="text-slate-400 mb-6">Hãy nhìn lên màn hình chiếu để xem Quyết định của phe bạn đã tác động đến thị trường như thế nào nhé.</p>
                        <button
                            onClick={() => {
                                // For demo purposes, allow voting again if game restarts somehow, but normally we wait for game to reset
                                // Here we just keep them on result screen.
                                window.location.reload();
                            }}
                            className="py-3 px-6 rounded-xl bg-slate-700 text-slate-300 font-bold hover:bg-slate-600 transition-colors"
                        >
                            Chơi lại
                        </button>
                    </motion.div>
                )}
            </div>
        </main>
    );
}
