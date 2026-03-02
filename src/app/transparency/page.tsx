import React from "react";
import { CheckCircle2, Bot, Code, BookOpen, AlertTriangle, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function TransparencyPage() {
    return (
        <main className="min-h-screen bg-slate-900 text-white p-8 md:p-12 lg:p-16">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
                    <div>
                        <span className="text-emerald-400 font-semibold tracking-wider text-sm uppercase mb-2 block flex items-center gap-2">
                            <ShieldCheck size={16} /> Báo cáo minh bạch & Liêm chính (Cr. 4.1 - 4.4)
                        </span>
                        <h1 className="text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                            AI Usage & Integrity Panel
                        </h1>
                    </div>
                    <Link href="/" className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700 font-semibold text-slate-300 whitespace-nowrap">
                        ← Trở về Trạm Khám Phá
                    </Link>
                </div>

                {/* Cam kết liêm chính (Tiêu chí 4.4) */}
                <div className="bg-slate-800/60 backdrop-blur-sm p-8 rounded-3xl border border-emerald-500/50 shadow-xl shadow-emerald-500/10 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl" />
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-emerald-400">
                        <CheckCircle2 size={28} /> Cam Kết Bằng Văn Bản
                    </h2>
                    <ul className="text-lg leading-relaxed text-slate-300 space-y-3 list-disc list-inside">
                        <li>
                            <strong className="text-white">Không để AI làm thay hoàn toàn:</strong> Sản phẩm web-dashboard này là ý tưởng và được lắp ráp cấu trúc thủ công bởi sinh viên. AI (Gemini/v0) chỉ đóng vai trò hỗ trợ sinh mã giao diện từng phần và nảy ý tưởng.
                        </li>
                        <li>
                            <strong className="text-white">Kiểm chứng nguồn chính thống (Tiêu chí 4.2):</strong> Chịu trách nhiệm 100% về nội dung. Đã đối chiếu chéo các khái niệm sinh ra với <span className="text-amber-400 italic">"Giáo trình Kinh tế Chính trị Mác - Lênin" (Dành cho bậc đại học hệ không chuyên lý luận chính trị)</span> của Bộ GD&ĐT.
                        </li>
                        <li>
                            <strong className="text-white">Ứng dụng AI sáng tạo (Tiêu chí 4.3):</strong> AI được dùng để tạo Interactive Game (Đấu trường Cập nhật Giá Vàng) tạo tương tác chứ không chỉ sinh text đơn thuần.
                        </li>
                    </ul>
                </div>

                {/* Chi tiết Prompt (Tiêu chí 4.1 & Phân định 4.4) */}
                <div className="grid gap-8">
                    <h2 className="text-3xl font-bold border-b border-slate-700 pb-4 mb-2">Báo Cáo Sử Dụng Công Cụ</h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* 1. Code Web */}
                        <div className="bg-slate-800/80 p-6 md:p-8 rounded-2xl border border-slate-700 flex flex-col h-full hover:border-blue-500/50 transition-colors">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl"><Code size={32} /></div>
                                <div>
                                    <h3 className="font-bold text-xl">Lập trình Giao diện Web</h3>
                                    <span className="text-slate-400 text-sm">Công cụ: v0.dev / Cursor AI</span>
                                </div>
                            </div>
                            <div className="space-y-4 text-sm text-slate-300 flex-1">
                                <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                                    <span className="text-indigo-400 font-bold block mb-1">Prompt chính:</span>
                                    "Tạo cho tôi một component React bằng TailwindCSS minh họa biểu đồ cung cầu cắt nhau tại điểm cân bằng bằng thư viện Recharts."
                                </div>
                                <div>
                                    <span className="text-emerald-400 font-bold block mb-1">AI Output:</span>
                                    Sinh ra đoạn code thô với data mặc định dummy, thiếu hoạt ảnh.
                                </div>
                                <div className="p-4 bg-emerald-900/20 border border-emerald-500/20 rounded-xl">
                                    <span className="text-amber-400 font-bold block mb-1">SV Chỉnh sửa thực tế:</span>
                                    Tinh chỉnh thư viện framer-motion để làm component "FlipCard", chủ động ghép nối Next.js Router, và thiết kế lại kiến trúc "Trạm Khám Phá" thay vì slideshow tẻ nhạt.
                                </div>
                            </div>
                        </div>

                        {/* 2. Kịch bản Game */}
                        <div className="bg-slate-800/80 p-6 md:p-8 rounded-2xl border border-slate-700 flex flex-col h-full hover:border-pink-500/50 transition-colors">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-pink-500/20 text-pink-400 rounded-xl"><Bot size={32} /></div>
                                <div>
                                    <h3 className="font-bold text-xl">Kịch bản Tương tác (Game)</h3>
                                    <span className="text-slate-400 text-sm">Công cụ: Gemini Advanced</span>
                                </div>
                            </div>
                            <div className="space-y-4 text-sm text-slate-300 flex-1">
                                <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                                    <span className="text-indigo-400 font-bold block mb-1">Prompt chính:</span>
                                    "Tôi cần một kịch bản trò chơi tương tác liên quan đến Cung - Cầu và vai trò Nhà nước. Hãy gợi ý một vấn đề đang hot ở Việt Nam (VD: cơn sốt vàng, giá chung cư)."
                                </div>
                                <div>
                                    <span className="text-emerald-400 font-bold block mb-1">AI Output:</span>
                                    Đưa ra 3 ideas: Sốt đất, Sốt vàng SJC, và Cà phê muối. Cung cấp bối cảnh chung chung.
                                </div>
                                <div className="p-4 bg-emerald-900/20 border border-emerald-500/20 rounded-xl">
                                    <span className="text-amber-400 font-bold block mb-1">SV Chỉnh sửa thực tế:</span>
                                    Chọn "Cơn sốt giá Vàng SJC", tự viết lại nút bấm Call-to-action (VD: "Đua theo đám đông FOMO"), tự biên tập bài học rút ra gắn với Mục 2.2.3 (NHNN đấu thầu vàng).
                                </div>
                            </div>
                        </div>

                        {/* 3. Tóm tắt Nội dung */}
                        <div className="bg-slate-800/80 p-6 md:p-8 rounded-2xl border border-slate-700 flex flex-col h-full lg:col-span-2 hover:border-amber-500/50 transition-colors">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl"><BookOpen size={32} /></div>
                                <div>
                                    <h3 className="font-bold text-xl">Xử lý Ngôn ngữ & Tóm tắt</h3>
                                    <span className="text-slate-400 text-sm">Công cụ: ChatGPT (GPT-4o)</span>
                                </div>
                            </div>
                            <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-300">
                                <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                                    <span className="text-indigo-400 font-bold block mb-1">Prompt chính:</span>
                                    "Tóm tắt mục 2.2.3: Vai trò của một số chủ thể tham gia thị trường thành 4 gạch đầu dòng ngắn gọn dưới 20 chữ mỗi gạch để đưa lên thẻ card."
                                </div>
                                <div className="p-4">
                                    <span className="text-emerald-400 font-bold block mb-1">AI Output:</span>
                                    Cho ra 4 gạch đầu dòng dùng từ ngữ bình dân (VD: Nhà nước giúp dân...).
                                </div>
                                <div className="p-4 bg-emerald-900/20 border border-emerald-500/20 rounded-xl">
                                    <span className="text-amber-400 font-bold block mb-1">SV Kiểm chứng & Chỉnh sửa:</span>
                                    Loại bỏ từ ngữ bình dân, thay bằng thuật ngữ chính xác "Khắc phục khuyết tật kinh tế thị trường, điều tiết vĩ mô" dựa theo đúng <span className="font-bold text-white">trang 78, Giáo trình Kinh tế Chính trị</span>.
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}
