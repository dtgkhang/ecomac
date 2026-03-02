"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, ShoppingBag, ArrowRightLeft, Landmark } from "lucide-react";

interface FlipCardProps {
    title: string;
    icon: React.ReactNode;
    content: string;
    example?: string;
    delay: number;
}

const FlipCard = ({ title, icon, content, example, delay }: FlipCardProps) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="relative w-full h-[280px] perspective-1000 group cursor-pointer"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-all duration-500"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay, duration: 0.5, type: "spring" }}
                style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
            >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border-2 border-slate-700/80 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center shadow-2xl hover:shadow-[0_0_40px_rgba(6,182,212,0.2)] hover:border-cyan-500/50 transition-all duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="mb-6 p-6 rounded-2xl bg-slate-700/50 group-hover:bg-cyan-500 group-hover:text-slate-900 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] group-hover:scale-110 transition-all duration-300 text-slate-300 relative z-10">
                        {icon}
                    </div>
                    <h3 className="text-3xl font-bold text-white tracking-wide group-hover:text-cyan-300 transition-colors relative z-10">{title}</h3>
                    <p className="text-slate-400 mt-4 text-sm font-medium tracking-widest uppercase opacity-60 group-hover:opacity-100 transition-opacity">Trỏ chuột để lật</p>
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 backface-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-500/50 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-xl shadow-cyan-500/10"
                    style={{ transform: "rotateY(180deg)" }}
                >
                    <h3 className="text-xl font-bold text-cyan-400 mb-3">{title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                        {content}
                    </p>
                    {example && (
                        <div className="p-3 w-full bg-cyan-900/30 border border-cyan-500/20 rounded-xl text-left">
                            <p className="text-xs text-cyan-300"><span className="font-bold">Thực tiễn:</span> {example}</p>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default function MarketSubjectsSlide() {
    const subjects = [
        {
            title: "Người sản xuất",
            icon: <Users size={40} />,
            content: "Sử dụng yếu tố sản xuất để kinh doanh, cung cấp hàng hóa/dịch vụ. Mục tiêu chính là tối đa hóa lợi nhuận.",
            example: "Doanh nghiệp (Vingroup, Vinamilk), tiểu thương bán hàng ở chợ."
        },
        {
            title: "Người tiêu dùng",
            icon: <ShoppingBag size={40} />,
            content: "Mua hàng hóa, dịch vụ để thỏa mãn nhu cầu tiêu dùng. Mục tiêu cốt lõi là tối đa hóa lợi ích.",
            example: "Chính chúng ta khi mua sắm tại siêu thị, xem phim, ăn uống."
        },
        {
            title: "Chủ thể trung gian",
            icon: <ArrowRightLeft size={40} />,
            content: "Đóng vai trò cầu nối, làm cho quá trình mua bán diễn ra nhanh chóng, kết nối cung & cầu.",
            example: "Sàn thương mại điện tử (Shopee, Tiki), sàn môi giới bất động sản."
        },
        {
            title: "Nhà nước",
            icon: <Landmark size={40} />,
            content: "Điều tiết vĩ mô, cung cấp hàng hóa công cộng và khắc phục những khuyết tật của nền kinh tế thị trường.",
            example: "NHNN đấu thầu vàng miếng SJC để bình ổn giá vàng trong cơn sốt giá."
        },
    ];

    return (
        <div className="w-full min-h-full flex flex-col items-center max-w-7xl mx-auto py-8 pb-32">
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-center mb-16"
            >
                <span className="text-indigo-400 font-semibold tracking-wider text-sm uppercase mb-2 block">Mục 2.2.3</span>
                <h1 className="text-4xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-fuchsia-400 leading-tight">
                    Vai trò của các chủ thể
                </h1>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full px-4 relative z-10">
                {subjects.map((subj, idx) => (
                    <FlipCard
                        key={idx}
                        title={subj.title}
                        icon={subj.icon}
                        content={subj.content}
                        example={subj.example}
                        delay={0.2 + idx * 0.1}
                    />
                ))}
            </div>

            {/* Required custom CSS for perspective and backface visibility because standard Tailwind classes for 3D are somewhat limited out of the box without plugins */}
            <style dangerouslySetInnerHTML={{
                __html: `
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
      `}} />
        </div>
    );
}
