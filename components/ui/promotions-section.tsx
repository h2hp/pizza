export function PromotionsSection() {
  return (
    <section className="mb-12">
      <h2 className="mb-6 text-center text-3xl font-bold">
        Наши <span className="text-amber-500">акции</span>
      </h2>

      <div className="grid gap-5 md:grid-cols-[1.55fr_1fr]">
        <div className="relative aspect-[541/406] overflow-hidden rounded-[32px] shadow-sm">
          <img
            src="/promos/bolshoi.png"
            alt="Большая акция"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {[1, 2, 3, 4].map((num) => (
            <div
              key={num}
              className="relative aspect-[256/189] overflow-hidden rounded-[28px] shadow-sm"
            >
              <img
                src="/promos/malenki.png"
                alt={`Маленькая акция ${num}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 text-center">
        <button className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-900 hover:bg-amber-500">
          Все акции
        </button>
      </div>
    </section>
  );
}
