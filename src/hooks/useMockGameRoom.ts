"use client";

import { useState, useCallback } from "react";

export type GameState = "lobby" | "playing" | "result";

export interface GameAction {
    id: string;
    label: string;
    effect: "supply_up" | "supply_down" | "demand_up" | "demand_down";
}

// Single mock hook for single-player simulation
export function useMockGameRoom() {
    const [gameState, setGameState] = useState<GameState>("lobby");
    const [timeLeft, setTimeLeft] = useState(15);
    // In single-player, we just store the user's vote and generate random AI votes to simulate market
    const [votes, setVotes] = useState({ supply_up: 0, supply_down: 0, demand_up: 0, demand_down: 0 });
    const [playerRole, setPlayerRole] = useState<"producer" | "consumer" | null>(null);

    // Presenter / Single Player actions
    const startGame = useCallback((role: "producer" | "consumer") => {
        setPlayerRole(role);
        setGameState("playing");
        setVotes({ supply_up: 0, supply_down: 0, demand_up: 0, demand_down: 0 });

        // Start countdown
        let time = 15;
        setTimeLeft(time);

        const timer = setInterval(() => {
            time -= 1;
            setTimeLeft(time);

            if (time <= 0) {
                clearInterval(timer);
                setGameState("result");

                // When time is up, simulate the rest of the market (crowd behavior)
                // If user is producer, we simulate consumer demand, and vice versa.
                // We add some randomness to make it feel alive.
                setVotes(prev => {
                    const simSupplyUp = role === "producer" ? prev.supply_up : Math.floor(Math.random() * 50) + 10;
                    const simSupplyDown = role === "producer" ? prev.supply_down : Math.floor(Math.random() * 20);
                    const simDemandUp = role === "consumer" ? prev.demand_up : Math.floor(Math.random() * 80) + 30; // High FOMO naturally
                    const simDemandDown = role === "consumer" ? prev.demand_down : Math.floor(Math.random() * 10);

                    return {
                        supply_up: simSupplyUp,
                        supply_down: simSupplyDown,
                        demand_up: simDemandUp,
                        demand_down: simDemandDown,
                    };
                });
            }
        }, 1000);
    }, []);

    const submitAction = useCallback((effect: "supply_up" | "supply_down" | "demand_up" | "demand_down", multiplier: number = 10) => {
        // Multiplier gives the player's vote more "weight" against the simulated crowd
        setVotes((prev) => ({ ...prev, [effect]: prev[effect] + multiplier }));
    }, []);

    const resetGame = useCallback(() => {
        setGameState("lobby");
        setPlayerRole(null);
        setTimeLeft(15);
        setVotes({ supply_up: 0, supply_down: 0, demand_up: 0, demand_down: 0 });
    }, []);

    return {
        gameState,
        playerRole,
        timeLeft,
        votes,
        startGame,
        submitAction,
        resetGame
    };
}
