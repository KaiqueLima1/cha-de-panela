export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fbf6ef]">
      <div className="mx-auto flex min-h-[430px] max-w-6xl flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-4 flex items-center gap-4">
          <span className="h-px w-10 bg-[#c7643b]" />
          <p className="text-sm font-bold uppercase tracking-[0.45em] text-[#4a2f24]">
            Chá de Panela
          </p>
          <span className="h-px w-10 bg-[#c7643b]" />
        </div>

        <div className="mb-3 text-xl text-[#c7643b]">❤</div>

        <h1 className="text-5xl font-bold leading-none text-[#4a2f24] md:text-7xl">
          Luana e Vinícius
        </h1>

        <p className="mt-5 max-w-xl text-3xl italic leading-tight text-[#c7643b] md:text-4xl">
          Uma ajudinha para começar
          <br />
          essa nova fase! ♡
        </p>

        <a
          href="#presentes"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#c7643b] px-9 py-4 font-semibold text-white shadow-lg transition hover:bg-[#a84f2d]"
        >
          <span>🎁</span>
          Ver presentes
        </a>
      </div>
    </section>
  );
}