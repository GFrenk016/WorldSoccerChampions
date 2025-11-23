import Field from "./Field";
import Scoreboard from "./Scoreboard";

export default function GameLayout() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-6">
            {/* Titolo / brand del gioco */}
            <header className="text-center">
                <p className="text-sm text-neutral-400 mt-2">
                    Prototype · Browser Football Match Simulator
                </p>
            </header>

            {/* Card centrale con campo + info */}
            <main className="w-full max-w-5xl md:flex-row gap-4 md:gap-6">
                {/* Scoreboard */}
                <section className="flex-1 justify-center items-center p-3 md:p-4 shadow-lg">
                    <Scoreboard />
                </section>

                {/* Campo da gioco */}
                <section className="flex-1 justify-center items-center p-3 md:p-4 shadow-lg">
                    <Field />
                </section>
            </main>
        </div>
    );
}