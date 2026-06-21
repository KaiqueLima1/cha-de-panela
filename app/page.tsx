import Hero from "../components/Hero";
import CategoryFilter from "../components/CategoryFilter";
import GiftCard from "../components/GiftCard";
import Footer from "../components/Footer";

const gifts = [
  {
    name: "Air Fryer",
    description: "Pra fazer janta sem saber cozinhar.",
    price: "R$ 349,90",
    category: "Eletrodomésticos",
    status: "Disponível",
    image: "/images/AIR FRYER.jpeg",
  },
  {
    name: "Jogo de Copos",
    description: "Para receber visita fingindo costume.",
    price: "R$ 69,90",
    category: "Copos e Taças",
    status: "Reservado",
    image: "/images/JOGO DE COPOS.webp",
  },
  {
    name: "Miojo",
    description: "O primeiro jantar romântico do casal.",
    price: "R$ 4,99",
    category: "Cozinha",
    status: "Disponível",
    image: "/images/MIOJO.png",
  },
  {
    name: "Pano de Prato",
    description: "Porque pia seca também é sinal de maturidade.",
    price: "R$ 19,90",
    category: "Cozinha",
    status: "Disponível",
    image: "/images/PANO DE PRATO.webp",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8efe6] text-[#4a2f24]">
      <Hero />
      <CategoryFilter />

      <section id="presentes" className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-10 text-center">
          <div className="mb-3 text-4xl">🎁</div>
          <h2 className="text-3xl font-bold md:text-4xl">
            Lista de presentes
          </h2>
          <p className="mt-2 text-[#7a5848]">
            Escolha com carinho. Ou com dó da cozinha vazia. 😅
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gifts.map((gift) => (
            <GiftCard key={gift.name} gift={gift} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}