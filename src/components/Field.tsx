export default function Field() {
        return (
        <div className="flex items-center justify-center relative w-180 aspect-[16/9] bg-emerald-800 rounded-xl border-4 border-emerald-600 overflow-hidden">
            {/* Linee del campo */}
            <div className="absolute inset-4 border-2 border-emerald-200/80 rounded-lg" />

            {/* Linea di metà campo */}
            <div className="absolute inset-y-4 left-1/2 w-[2px] -translate-x-1/2 bg-emerald-200/80" />

            {/* Cerchio di centrocampo */}
            <div className="absolute top-1/2 left-1/2 w-24 h-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-emerald-200/80" />

            {/* Area di rigore sinistra */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-24 h-40 border-2 border-emerald-200/80" />

            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-15 border-4 border-white border-l-0" />

            {/* Area di rigore destra */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-24 h-40 border-2 border-emerald-200/80" />

            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-15 border-4 border-white border-r-0" />
        </div>
    );
}