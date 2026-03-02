"use client";

import { useState, useCallback, useEffect } from "react";

export interface PriceDataPoint {
    time: string;
    price: number;
}

export function useLiveMarketSimulation() {
    const [price, setPrice] = useState(80); // Vàng đang sốt giá
    const [history, setHistory] = useState<PriceDataPoint[]>([]);
    const [crowdTrend, setCrowdTrend] = useState<"up" | "down">("up");

    // Initialize history on mount to avoid hydration mismatch
    useEffect(() => {
        setHistory([{ time: new Date().toLocaleTimeString('vi-VN', { hour12: false }), price: 80 }]);
    }, []);

    // Crowd simulation interval - acts independently of user
    useEffect(() => {
        const interval = setInterval(() => {
            setPrice(prev => {
                const shift = Math.floor(Math.random() * 4); // Nhích giá nhẹ nhàng
                const direction = crowdTrend === "up" ? 1 : -1;
                let newPrice = prev + (shift * direction);

                // Keep price within bounds
                if (newPrice > 120) newPrice = 120;
                if (newPrice < 30) newPrice = 30;

                // Randomly flip crowd trend
                if (Math.random() > 0.85) {
                    setCrowdTrend(t => t === "up" ? "down" : "up");
                }

                setHistory(h => {
                    const t = new Date().toLocaleTimeString('vi-VN', { hour12: false });
                    const newHistory = [...h, { time: t, price: newPrice }];
                    if (newHistory.length > 25) newHistory.shift(); // keep last 25 points
                    return newHistory;
                });
                return newPrice;
            });
        }, 1500); // Cứ 1.5s đám đông lại giao dịch

        return () => clearInterval(interval);
    }, [crowdTrend]);

    const actAsSeller = useCallback(() => {
        // Tăng cung ồ ạt -> Giá giảm tức thì
        setPrice(prev => {
            let newPrice = prev - Math.floor(Math.random() * 5 + 4); // Rớt giá mạnh
            if (newPrice < 20) newPrice = 20;
            setHistory(h => {
                const t = new Date().toLocaleTimeString('vi-VN', { hour12: false });
                const newHistory = [...h, { time: t, price: newPrice }];
                if (newHistory.length > 25) newHistory.shift();
                return newHistory;
            });
            return newPrice;
        });
    }, []);

    const actAsBuyer = useCallback(() => {
        // Đu FOMO -> Tăng cầu -> Giá đẩy lên tức thì
        setPrice(prev => {
            let newPrice = prev + Math.floor(Math.random() * 5 + 4); // Tăng giá mạnh
            if (newPrice > 150) newPrice = 150;
            setHistory(h => {
                const t = new Date().toLocaleTimeString('vi-VN', { hour12: false });
                const newHistory = [...h, { time: t, price: newPrice }];
                if (newHistory.length > 25) newHistory.shift();
                return newHistory;
            });
            return newPrice;
        });
    }, []);

    return { price, history, actAsSeller, actAsBuyer };
}
