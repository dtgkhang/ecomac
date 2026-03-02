"use client";

import { useEffect, useState, useCallback } from "react";

export type GameState = "lobby" | "playing" | "result" | "leaderboard";

export interface GameAction {
    id: string;
    label: string;
    effect: "supply_up" | "supply_down" | "demand_up" | "demand_down";
}

export interface Player {
    id: string;
    name: string;
    role: "producer" | "consumer";
    score: number;
    lastAction?: string;
}

export interface GameEvent {
    type: "JOIN" | "START_GAME" | "SUBMIT_ACTION" | "TIME_UP" | "STATE_SYNC";
    payload?: any;
}

// Single mock hook using BroadcastChannel to sync states across tabs
export function useMockGameRoom(isPresenter: boolean = false) {
    const [gameState, setGameState] = useState<GameState>("lobby");
    const [players, setPlayers] = useState<Player[]>([]);
    const [timeLeft, setTimeLeft] = useState(15);
    const [votes, setVotes] = useState({ supply_up: 0, supply_down: 0, demand_up: 0, demand_down: 0 });
    const [channel, setChannel] = useState<BroadcastChannel | null>(null);

    useEffect(() => {
        // Needs window context
        if (typeof window === "undefined") return;

        const bc = new BroadcastChannel("ecomac_game");
        setChannel(bc);

        bc.onmessage = (event: MessageEvent<GameEvent>) => {
            const { type, payload } = event.data;

            if (type === "STATE_SYNC") {
                if (!isPresenter) {
                    setGameState(payload.gameState);
                    setTimeLeft(payload.timeLeft);
                }
            }

            if (isPresenter) {
                if (type === "JOIN") {
                    setPlayers((prev) => [...prev, payload]);
                    // Sync back to new player
                    bc.postMessage({ type: "STATE_SYNC", payload: { gameState, timeLeft } });
                } else if (type === "SUBMIT_ACTION") {
                    const { effect, playerId } = payload;
                    setVotes((prev: any) => ({ ...prev, [effect]: prev[effect] + 1 }));
                    setPlayers((prev) => prev.map(p => p.id === playerId ? { ...p, lastAction: effect } : p));
                }
            } else {
                if (type === "START_GAME") {
                    setGameState("playing");
                    setTimeLeft(15);
                } else if (type === "TIME_UP") {
                    setGameState("result");
                }
            }
        };

        return () => bc.close();
    }, [isPresenter, gameState, timeLeft]);

    // Presenter actions
    const startGame = useCallback(() => {
        setGameState("playing");
        setVotes({ supply_up: 0, supply_down: 0, demand_up: 0, demand_down: 0 });
        channel?.postMessage({ type: "START_GAME" });

        // Start countdown
        let time = 15;
        setTimeLeft(time);
        const timer = setInterval(() => {
            time -= 1;
            setTimeLeft(time);
            channel?.postMessage({ type: "STATE_SYNC", payload: { gameState: "playing", timeLeft: time } });

            if (time <= 0) {
                clearInterval(timer);
                setGameState("result");
                channel?.postMessage({ type: "TIME_UP" });
                channel?.postMessage({ type: "STATE_SYNC", payload: { gameState: "result", timeLeft: 0 } });
            }
        }, 1000);
    }, [channel]);

    // Player actions
    const joinGame = useCallback((name: string, role: "producer" | "consumer") => {
        const newPlayer = { id: Math.random().toString(36).substr(2, 9), name, role, score: 0 };
        channel?.postMessage({ type: "JOIN", payload: newPlayer });
        return newPlayer;
    }, [channel]);

    const submitAction = useCallback((playerId: string, action: GameAction) => {
        channel?.postMessage({ type: "SUBMIT_ACTION", payload: { playerId, effect: action.effect } });
    }, [channel]);

    return {
        gameState,
        players,
        timeLeft,
        votes,
        startGame,
        joinGame,
        submitAction,
    };
}
