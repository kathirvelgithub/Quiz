"use client";

import { use } from "react";
import AptitudeRound from "@/components/dashboard/aptitude-round";
import DebuggingRound from "@/components/dashboard/debugging-round";
import LeetcodeRound from "@/components/dashboard/leetcode-round";

export default function RoundPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const roundId = parseInt(id, 10);

    const renderRound = () => {
        switch (roundId) {
            case 1:
                return <AptitudeRound />;
            case 2:
                return <DebuggingRound roundId={2} />;
            case 3:
                return <LeetcodeRound />;
            default:
                return <div>Round not found.</div>;
        }
    };

    return (
        <div>
            {renderRound()}
        </div>
    );
}
