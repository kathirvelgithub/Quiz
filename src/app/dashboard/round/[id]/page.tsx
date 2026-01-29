import AptitudeRound from "@/components/dashboard/aptitude-round";
import DebuggingRound from "@/components/dashboard/debugging-round";

export default function RoundPage({ params }: { params: { id: string } }) {
    const roundId = parseInt(params.id, 10);

    const renderRound = () => {
        switch (roundId) {
            case 1:
                return <AptitudeRound />;
            case 2:
                return <DebuggingRound roundId={2} />;
            case 3:
                return <DebuggingRound roundId={3} />;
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
