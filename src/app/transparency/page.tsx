import React from "react";
import { CheckCircle2, Bot, Code, BookOpen } from "lucide-react";
import Link from "next/link";

export default function TransparencyPage() {
    return (
        <main className="min-h-screen bg-slate-900 text-white p-8 md:p-16">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <span className="text-emerald-400 font-semibold tracking-wider text-sm uppercase mb-2 block">Minh bạch & Liêm chính</span>
                        <h1 className="text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                            AI Integrity Panel
                        </h1>
                    </div>
                    <Link href="/" className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700 font-semibold text-slate-300">
                        ← Trở về Bài giảng
                    </Link>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700/50 shadow-xl mb-12">
                    <p className="text-xl leading-relaxed text-slate-300 mb-6">
                        Dự án <span className="text-emerald-400 font-semibold text-2xl px-1">EcoMac</span> được phát triển với sự tuân thủ nghiêm ngặt các tiêu chuẩn về liêm chính học thuật (đáp ứng tiêu chí 4.1 và 4.4 theo barem). Việc ứng dụng Trí tuệ Nhân tạo (AI) được ghi nhận và phân định rõ ràng vai trò nhằm hỗ trợ quá trình nghiên cứu, phát triển thay vì thay thế hoàn toàn năng lực tư duy của sinh viên.
                    </p>
                    <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full font-medium">
                        <CheckCircle2 size={20} />
                        <span>Khai báo hoàn tất & trung thực</span>
                    </div>
                </div>

                <div className="grid gap-6">
                    <h2 className="text-2xl font-bold border-b border-slate-700 pb-4 mb-4">Chi tiết ứng dụng AI</h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 flex flex-col h-full hover:border-blue-500/50 transition-colors">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
                                    <Code size={28} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-tight">Code Giao diện (Web-Slide)</h3>
                                    <span className="text-slate-400 text-sm">v0 / Gemini</span>
                                </div>
                            </div>
                            <div className="space-y-4 flex-1">
                                <div>
                                    <h4 className="text-slate-500 text-sm font-semibold uppercase mb-1">Vai trò của AI</h4>
                                    <p className="text-slate-300">Generate mã boilerplate React, CSS cho UI và setup animation Framer Motion.</p>
                                </div>
                                <div>
                                    <h4 className="text-slate-500 text-sm font-semibold uppercase mb-1">SV Chỉnh sửa & Kiểm chứng</h4>
                                    <p className="text-slate-300">Tối ưu hóa code, ghép nối luồng định tuyến (Next.js App Router), thiết kế lại bố cục tổng thể cho phù hợp với sư phạm.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 flex flex-col h-full hover:border-emerald-500/50 transition-colors">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
                                    <BookOpen size={28} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-tight">Trích xuất Lý thuyết</h3>
                                    <span className="text-slate-400 text-sm">ChatGPT / Claude</span>
                                </div>
                            </div>
                            <div className="space-y-4 flex-1">
                                <div>
                                    <h4 className="text-slate-500 text-sm font-semibold uppercase mb-1">Vai trò của AI</h4>
                                    <p className="text-slate-300">Tóm tắt các ý chính trong Chương 2 thành dạng Bullet points súc tích.</p>
                                </div>
                                <div>
                                    <h4 className="text-slate-500 text-sm font-semibold uppercase mb-1">SV Chỉnh sửa & Kiểm chứng</h4>
                                    <p className="text-slate-300">Biên tập lại từ ngữ, đối chiếu để đảm bảo giữ nguyên thuật ngữ kinh điển từ <span className="italic text-emerald-400 hover:underline cursor-help" title="Giáo trình Kinh tế Chính trị Mác - Lênin (Trang X - Y)">Giáo trình gốc</span>.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 flex flex-col h-full hover:border-amber-500/50 transition-colors">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl">
                                    <Bot size={28} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-tight">Lên kịch bản Game</h3>
                                    <span className="text-slate-400 text-sm">Gemini Advanced</span>
                                </div>
                            </div>
                            <div className="space-y-4 flex-1">
                                <div>
                                    <h4 className="text-slate-500 text-sm font-semibold uppercase mb-1">Vai trò của AI</h4>
                                    <p className="text-slate-300">Gợi ý các tình huống (Case study) kinh tế thực tiễn hiện nay.</p>
                                </div>
                                <div>
                                    <h4 className="text-slate-500 text-sm font-semibold uppercase mb-1">SV Chỉnh sửa & Kiểm chứng</h4>
                                    <p className="text-slate-300">Lựa chọn tình huống phù hợp với Việt Nam (ví dụ: Trà chanh giã tay), lồng ghép luật chơi và liên hệ thực tiễn xã hội bài giảng.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
