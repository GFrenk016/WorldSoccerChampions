export default function Scoreboard() {
    return (
        <div className="bg-neutral-800/80 rounded-lg p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm font-semibold">
                <span>Home FC</span>
                <span className="text-lg absolute left-1/2 -translate-x-1/2">
                0 <span className="text-neutral-500">-</span> 0
                </span>
                <span>Away United</span>
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-400 mt-1">
                <span>Kick-off</span>
                <span>00&apos; : 00&quot;</span>
            </div>
            <button >Start</button>
        </div>
    );
}