const categories = [
  "Todos",
  "Cozinha",
  "Copos e Taças",
  "Eletrodomésticos",
  "Limpeza",
  "Outros",
];

export default function CategoryFilter() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-8">
      <div className="flex gap-3 overflow-x-auto pb-2">
        {categories.map((category, index) => (
          <button
            key={category}
            className={`whitespace-nowrap rounded-full border px-5 py-3 text-sm font-semibold transition ${
              index === 0
                ? "border-[#c7643b] bg-[#c7643b] text-white"
                : "border-[#d8b8a4] bg-white text-[#6b4a3a] hover:bg-[#fff7ef]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}