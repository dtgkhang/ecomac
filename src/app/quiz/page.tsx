"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, CheckCircle2, XCircle, ArrowRight, RotateCcw } from "lucide-react";
import Link from "next/link";

interface Question {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
}

const quizData: Question[] = [
    {
        question: "Đâu là ví dụ điển hình của Thị trường theo nghĩa hẹp?",
        options: [
            "Mạng xã hội Facebook.",
            "Chợ Bến Thành, siêu thị Co.opmart.",
            "Nền kinh tế tri thức.",
            "Tất cả các đáp án trên."
        ],
        correctAnswer: 1,
        explanation: "Thị trường theo nghĩa hẹp là nơi diễn ra hành vi trao đổi, mua bán hàng hóa hữu hình tại một địa điểm vật lý cụ thể."
    },
    {
        question: "Trong nền kinh tế thị trường, khi Cung lớn hơn Cầu thì giá cả sẽ như thế nào?",
        options: [
            "Giá cả tăng vọt (lớn hơn giá trị).",
            "Giá cả không thay đổi.",
            "Giá cả có xu hướng giảm (nhỏ hơn giá trị).",
            "Chính phủ sẽ quy định giá."
        ],
        correctAnswer: 2,
        explanation: "Theo quy luật Cung - Cầu, khi lượng cung hàng hóa vượt quá nhu cầu của người tiêu dùng, người bán phải giảm giá để xả hàng, dẫn đến giá cả giảm xuống dưới giá trị."
    },
    {
        question: "Quy luật nào là quy luật kinh tế cơ bản nhất của sản xuất và trao đổi hàng hóa?",
        options: [
            "Quy luật cung - cầu.",
            "Quy luật cạnh tranh.",
            "Quy luật giá trị.",
            "Quy luật lưu thông tiền tệ."
        ],
        correctAnswer: 2,
        explanation: "Quy luật giá trị là quy luật kinh tế cơ bản nhất, chi phối sự sản xuất và trao đổi hàng hóa dựa trên hao phí sức lao động xã hội cần thiết."
    },
    {
        question: "Khi thị trường xuất hiện khủng hoảng hay 'bong bóng' (vd: bong bóng bất động sản), chủ thể nào đóng vai trò quan trọng nhất trong việc can thiệp và bình ổn?",
        options: [
            "Người sản xuất (doanh nghiệp).",
            "Người tiêu dùng.",
            "Nhà nước.",
            "Các tổ chức phi chính phủ."
        ],
        correctAnswer: 2,
        explanation: "Nhà nước đóng vai trò quản lý vĩ mô, khắc phục những khuyết tật của kinh tế thị trường (như khủng hoảng, bong bóng) thông qua các chính sách kinh tế và pháp luật."
    },
    {
        question: "Việc các sàn thương mại điện tử (Shopee, TikTok Shop) liên tục tung ra các chương trình khuyến mãi, giảm giá sốc là biểu hiện rõ nhất của quy luật nào?",
        options: [
            "Quy luật giá trị.",
            "Quy luật cạnh tranh.",
            "Quy luật cung - cầu.",
            "Quy luật lưu thông tiền tệ."
        ],
        correctAnswer: 1,
        explanation: "Đây là biểu hiện của sự cạnh tranh gay gắt giữa các doanh nghiệp nhằm giành giật khách hàng và thị phần thông qua lợi thế về giá."
    }
];

export default function QuizPage() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const handleAnswer = (index: number) => {
        if (isAnswered) return;
        setSelectedAnswer(index);
        setIsAnswered(true);

        if (index === quizData[currentQuestion].correctAnswer) {
            setScore(score + 1);
        }
    };

    const nextQuestion = () => {
        if (currentQuestion < quizData.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer(null);
            setIsAnswered(false);
        } else {
            setShowResult(true);
        }
    };

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setScore(0);
        setShowResult(false);
    };

    return (
        <main className="min-h-[100dvh] bg-slate-900 text-white flex flex-col items-center p-6 md:p-12 overflow-y-auto">
            <Link href="/" className="absolute top-8 left-8 text-slate-400 hover:text-white transition-colors text-xl font-medium">
                &larr; Trở về Trang chủ
            </Link>

            <div className="text-center mb-8 mt-12">
                <BrainCircuit className="w-20 h-20 text-amber-400 mx-auto mb-4" />
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Thử Thách Tri Thức</h1>
                <p className="text-xl text-slate-400">Kiểm tra kiến thức Chương 2: Nền kinh tế thị trường</p>
            </div>

            <div className="w-full max-w-4xl bg-slate-800 rounded-3xl p-8 md:p-12 border border-slate-700 shadow-2xl relative">
                <AnimatePresence mode="wait">
                    {!showResult ? (
                        <motion.div
                            key={currentQuestion}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="flex flex-col h-full"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-amber-400 font-bold text-xl">Câu hỏi {currentQuestion + 1}/{quizData.length}</span>
                                <span className="text-slate-400 font-medium text-lg">Điểm: {score}</span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
                                {quizData[currentQuestion].question}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                                {quizData[currentQuestion].options.map((option, index) => {
                                    let buttonClass = "bg-slate-700 hover:bg-slate-600 border-slate-600";
                                    if (isAnswered) {
                                        if (index === quizData[currentQuestion].correctAnswer) {
                                            buttonClass = "bg-emerald-500/20 border-emerald-500 text-emerald-100";
                                        } else if (index === selectedAnswer) {
                                            buttonClass = "bg-red-500/20 border-red-500 text-red-100";
                                        } else {
                                            buttonClass = "bg-slate-800 border-slate-700 opacity-50";
                                        }
                                    }

                                    return (
                                        <button
                                            key={index}
                                            disabled={isAnswered}
                                            onClick={() => handleAnswer(index)}
                                            className={`p-6 text-left text-xl font-medium rounded-2xl border-2 transition-all ${buttonClass}`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span>{option}</span>
                                                {isAnswered && index === quizData[currentQuestion].correctAnswer && <CheckCircle2 className="text-emerald-500" />}
                                                {isAnswered && index === selectedAnswer && index !== quizData[currentQuestion].correctAnswer && <XCircle className="text-red-500" />}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {isAnswered && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-amber-900/30 border border-amber-500/30 p-6 rounded-2xl mt-auto"
                                >
                                    <h3 className="text-amber-400 font-bold mb-2 text-xl">Giải thích:</h3>
                                    <p className="text-lg text-amber-100/90 leading-relaxed">
                                        {quizData[currentQuestion].explanation}
                                    </p>
                                    <div className="mt-8 flex justify-end">
                                        <button
                                            onClick={nextQuestion}
                                            className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-xl text-xl flex items-center gap-2 transition-colors"
                                        >
                                            {currentQuestion === quizData.length - 1 ? "Xem kết quả" : "Câu tiếp theo"} <ArrowRight />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-12"
                        >
                            <div className="w-32 h-32 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                                <span className="text-5xl font-black text-amber-500">{score}/{quizData.length}</span>
                            </div>
                            <h2 className="text-4xl font-bold text-white mb-4">Hoàn thành Thử Thách!</h2>
                            <p className="text-2xl text-slate-400 mb-12">
                                {score === quizData.length ? "Xuất sắc! Bạn đã nắm vững kiến thức trọng tâm."
                                    : score >= 3 ? "Rất khá! Tuy nhiên hãy xem lại một vài chi tiết nhé."
                                        : "Cần cố gắng hơn! Hãy ghé thăm Trạm Khám Phá để học lại lý thuyết."}
                            </p>

                            <div className="flex justify-center gap-6">
                                <button
                                    onClick={restartQuiz}
                                    className="px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl text-xl flex items-center gap-2 transition-colors"
                                >
                                    <RotateCcw /> Chơi lại
                                </button>
                                <Link href="/explore">
                                    <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white font-bold rounded-xl text-xl transition-opacity">
                                        Ôn tập tại Trạm Khám Phá
                                    </button>
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
}
